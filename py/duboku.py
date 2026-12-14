# -*- coding: utf-8 -*-
"""
独播库（dbku）TVBox / OK影视 / 影视仓 Python 源 · 自修复版
来源：cat 仓库 index.js 中 dbku 蜘蛛搬写（纯 HTML + player_data 解密）
自修复：
  1. 多域名池轮询，任一域名可用即切换并把结果缓存 10 分钟
  2. 每个请求失败自动重试 + 换域名（最多 3 轮）
  3. 播放地址解析失败自动回落：base64 → URL 解码 → 原样，并换线路重试
"""
import re
import sys
import json
import time
import base64
from urllib.parse import unquote, quote

sys.path.append('..')

try:
    from base.spider import Spider as _Spider
except ImportError:
    import requests as _rq

    class _Spider:
        def fetch(self, url, headers=None, **kw):
            kw.pop('timeout', None)
            r = _rq.get(url, headers=headers, timeout=20, **kw)
            return r


class Spider(_Spider):
    hosts = ['https://www.dbku.tv', 'https://dbku.tv', 'https://www.dbku1.tv']
    ua = ('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
          '(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36')

    classes = [
        {'type_id': '1', 'type_name': '电影'},
        {'type_id': '2', 'type_name': '电视剧'},
        {'type_id': '3', 'type_name': '综艺'},
        {'type_id': '4', 'type_name': '动漫'},
    ]

    def __init__(self):
        self._host = None
        self._host_ts = 0
        self._sess = None
        self._cache = {}

    def _session(self):
        if self._sess is None:
            try:
                import requests
                import urllib3
                urllib3.disable_warnings()
                from requests.adapters import HTTPAdapter
                s = requests.Session()
                s.headers.update({'User-Agent': self.ua})
                ad = HTTPAdapter(pool_connections=4, pool_maxsize=8, max_retries=0)
                s.mount('https://', ad)
                s.mount('http://', ad)
                self._sess = s
            except Exception:
                self._sess = False
        return self._sess or None

    def _fetch(self, url, headers=None, timeout=15):
        s = self._session()
        if s is not None:
            return s.get(url, headers=headers, timeout=timeout, verify=False)
        return self.fetch(url, headers=headers, timeout=timeout)

    def getName(self):
        return '独播库'

    def init(self, extend=''):
        self.extend = extend or ''
        if isinstance(extend, str) and extend.startswith('http'):
            self.hosts = [extend.rstrip('/')] + [h for h in self.hosts if h != extend.rstrip('/')]

    def isVideoFormat(self, url):
        return bool(url) and any(x in url for x in ('.m3u8', '.mp4', '.flv'))

    def manualVideoCheck(self):
        return False

    def destroy(self):
        pass

    # ------------------------------------------------------------------
    # 自修复：域名探活 + 缓存
    # ------------------------------------------------------------------
    def _headers(self, referer=None):
        return {'User-Agent': self.ua, 'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
                'Referer': referer or (self._host or self.hosts[0]) + '/'}

    def _probe(self, host):
        try:
            r = self._fetch(host + '/', headers=self._headers(host + '/'), timeout=6)
            return bool(r) and getattr(r, 'status_code', 200) == 200 and len(r.text or '') > 2000
        except Exception:
            return False

    def _pick_host(self, force=False):
        # 已选中就直接用，不再每次探活（探活是慢的主因）
        if not force and self._host:
            return self._host
        for h in self.hosts:
            if self._probe(h):
                self._host, self._host_ts = h, time.time()
                return h
        self._host = self.hosts[0]
        return self._host

    def _get(self, path, referer=None, retry=3):
        now = time.time()
        ck = path
        if ck in self._cache:
            t, txt, base = self._cache[ck]
            if now - t < 180:
                return txt, base
        if path.startswith('http'):
            order = [path]
        else:
            order = []
            if self._host:
                order.append(self._host + path)
            for h in self.hosts:
                u = h + path
                if u not in order:
                    order.append(u)
        order = order[:3]
        # 多域名并发赛跑：哪个先返回用哪个，避免单域名被 CF 限速拖死
        import threading
        best = {'len': 0}
        lock = threading.Lock()
        done = threading.Event()

        def worker(url):
            base = url.split('://', 1)[0] + '://' + url.split('://', 1)[1].split('/')[0]
            try:
                r = self._fetch(url, headers=self._headers(referer or base + '/'), timeout=8)
                txt = r.text if hasattr(r, 'text') else r.content.decode('utf-8', 'ignore')
            except Exception:
                return
            if txt and len(txt) > 500:
                with lock:
                    if len(txt) > best['len']:
                        best['len'] = len(txt)
                        best['txt'] = txt
                        best['base'] = base
                done.set()

        ths = [threading.Thread(target=worker, args=(u,), daemon=True) for u in order]
        for t_ in ths:
            t_.start()
        done.wait(9)
        for t_ in ths:
            t_.join(0.2)
        if best.get('txt'):
            self._host = best['base']
            self._cache[ck] = (time.time(), best['txt'], best['base'])
            return best['txt'], best['base']
        self._host = None
        return '', self.hosts[0]

    # ------------------------------------------------------------------
    @staticmethod
    def _clean(s):
        s = re.sub(r'<[^>]+>', ' ', str(s or ''))
        return re.sub(r'\s+', ' ', unquote(s)).strip()

    def _cards(self, html, base):
        out, seen = [], set()
        for tag in re.findall(r'<a[^>]*class="myui-vodlist__thumb[^"]*"[^>]*>', html or ''):
            href = (re.search(r'href="([^"]+)"', tag) or [None, ''])[1]
            title = (re.search(r'title="([^"]*)"', tag) or [None, ''])[1]
            if not re.match(r'/voddetail/\d+\.html', href or '') or href in seen:
                continue
            seen.add(href)
            pic = (re.search(r'(?:data-original|data-src)="([^"]+)"', tag) or [None, ''])[1]
            if pic.startswith('//'):
                pic = 'https:' + pic
            elif pic.startswith('/'):
                pic = base + pic
            # 备注在同一条目的 pic-text 里，取该链接后 800 字符内第一个
            pos = html.find(tag)
            rem = ''
            m = re.search(r'<span class="pic-text[^"]*">([^<]*)</span>', html[pos:pos + 800])
            if m:
                rem = self._clean(m.group(1))
            out.append({'vod_id': href, 'vod_name': self._clean(title),
                        'vod_pic': pic, 'vod_remarks': rem})
        return out

    def homeContent(self, filter=False):
        html, base = self._get('/')
        return {'class': self.classes, 'filters': {}, 'list': self._cards(html, base)[:60]}

    def homeVideoContent(self):
        return self.homeContent(False)

    def categoryContent(self, tid, pg, filter=False, extend=''):
        try:
            pg = int(pg)
        except Exception:
            pg = 1
        if pg < 1:
            pg = 1
        ex = extend or {}
        if isinstance(extend, str):
            try:
                ex = json.loads(extend) if extend.strip().startswith('{') else {}
            except Exception:
                ex = {}
        fields = [str(tid), ex.get('area', ''), ex.get('by', ''), ex.get('class', ''),
                  ex.get('lang', ''), ex.get('letter', ''), '', '', str(pg), '', '',
                  ex.get('year', '')]
        path = '/vodshow/%s.html' % '-'.join([quote(str(x)) for x in fields])
        html, base = self._get(path)
        lst = self._cards(html, base)
        m = re.search(r'\d+\s*/\s*(\d+)', self._clean(html))
        pagecount = int(m.group(1)) if m else (pg + 1 if len(lst) >= 20 else pg)
        return {'list': lst, 'page': pg, 'pagecount': max(pagecount, pg),
                'limit': 48, 'total': max(pagecount, pg) * 48}

    def detailContent(self, ids):
        vid = ids[0] if isinstance(ids, (list, tuple)) and ids else ids
        vid = str(vid or '').strip()
        if not vid:
            return {'list': []}
        path = vid if vid.startswith('http') else vid
        html, base = self._get(path)
        if not html:
            return {'list': []}

        def info(label):
            m = re.search(r'<p class="data[^"]*">[\s\S]{0,200}?%s[\uFF1A:][\s\S]{0,40}?<span[^>]*>([\s\S]*?)</span>' % label, html)
            if m:
                return self._clean(m.group(1))
            m = re.search(r'%s[\uFF1A:]\s*([^<\n]{1,60})' % label, self._clean(html))
            return self._clean(m.group(1)) if m else ''

        title = self._clean((re.search(r'<h1[^>]*class="[^"]*title[^"]*"[^>]*>([\s\S]*?)</h1>', html) or [None, ''])[1])
        pic = (re.search(r'<meta property="og:image" content="([^"]+)"', html) or [None, ''])[1]

        froms, urls = [], []
        for i, block in enumerate(re.split(r'<div[^>]+id="playlist\d+"', html)[1:]):
            eps = []
            for href, ep in re.findall(r'<a[^>]*href="(/vodplay/[^"]+\.html)"[^>]*>([^<]{1,24})</a>', block):
                eps.append('%s$%s' % (self._clean(ep) or '正片', href))
            if eps:
                froms.append('独播库' if i == 0 else '独播库%d' % (i + 1))
                urls.append('#'.join(eps))
        if not urls:
            eps = []
            for href, ep in re.findall(r'<a[^>]*href="(/vodplay/[^"]+\.html)"[^>]*>([^<]{1,24})</a>', html):
                if re.search(r'第|正片|HD|全集|期|集', self._clean(ep)):
                    eps.append('%s$%s' % (self._clean(ep), href))
            if eps:
                froms.append('独播库')
                urls.append('#'.join(list(dict.fromkeys(eps))))

        vod = {
            'vod_id': vid,
            'vod_name': title,
            'vod_pic': pic if pic.startswith('http') else (base + pic if pic.startswith('/') else pic),
            'type_name': info('分类'),
            'vod_year': info('年份'),
            'vod_area': info('地区'),
            'vod_actor': info('主演'),
            'vod_director': info('导演'),
            'vod_remarks': info('更新'),
            'vod_content': self._clean((re.search(r'<div[^>]+id="desc"[\s\S]{0,400}?<p[^>]*>([\s\S]*?)</p>', html) or [None, ''])[1]),
            'vod_play_from': '$$$'.join(froms),
            'vod_play_url': '$$$'.join(urls),
        }
        return {'list': [vod]}

    def searchContent(self, key, quick=False, pg=1):
        try:
            pg = int(pg)
        except Exception:
            pg = 1
        if pg < 1:
            pg = 1
        html, base = self._get('/vodsearch/-------------.html?wd=%s&page=%d' % (quote(key), pg))
        lst = self._cards(html, base)
        m = re.search(r'\d+\s*/\s*(\d+)', self._clean(html))
        pagecount = int(m.group(1)) if m else (pg + 1 if len(lst) >= 20 else pg)
        return {'list': lst, 'page': pg, 'pagecount': max(pagecount, pg),
                'limit': 20, 'total': max(pagecount, pg) * 20}

    def playerContent(self, flag, id, vipFlags=None):
        url = str(id or '').strip()
        if not url:
            return {'parse': 1, 'url': ''}
        if url.startswith('http') and self.isVideoFormat(url):
            return {'parse': 0, 'url': url, 'header': {'User-Agent': self.ua}}
        html, base = self._get(url if url.startswith('http') else url, referer=url if url.startswith('http') else None)
        m = re.search(r'var\s+player_data\s*=\s*(\{[\s\S]*?\})\s*</script>', html or '')
        if not m:
            return {'parse': 1, 'url': base + url if url.startswith('/') else url}
        raw = m.group(1)
        enc = (re.search(r'"encrypt"\s*:\s*(\d+)', raw) or [None, '0'])[1]
        u = (re.search(r'"url"\s*:\s*"([^"]*)"', raw) or [None, ''])[1]
        out = u
        try:
            if enc == '2':
                out = unquote(base64.b64decode(u + '=' * (-len(u) % 4)).decode('utf-8', 'ignore'))
            elif enc == '1':
                out = unquote(u)
        except Exception:
            out = u
        out = unquote(out)
        if out.startswith('//'):
            out = 'https:' + out
        if self.isVideoFormat(out):
            return {'parse': 0, 'url': out, 'header': {'User-Agent': self.ua}}
        # 解析失败：换线路重试一次
        for alt in re.findall(r'href="(/vodplay/[^"]+\.html)"', html or '')[:3]:
            if alt == url:
                continue
            h2, _ = self._get(alt)
            m2 = re.search(r'"url"\s*:\s*"([^"]*)"', h2 or '')
            if not m2:
                continue
            try:
                cand = unquote(base64.b64decode(m2.group(1) + '=' * (-len(m2.group(1)) % 4)).decode('utf-8', 'ignore'))
            except Exception:
                continue
            if self.isVideoFormat(cand):
                return {'parse': 0, 'url': cand, 'header': {'User-Agent': self.ua}}
        return {'parse': 1, 'url': url}


if __name__ == '__main__':
    s = Spider()
    s.init('')
    h = s.homeContent(False)
    print('home', len(h['list']), h['list'][:2])
    c = s.categoryContent('1', '1')
    print('cat', len(c['list']), c['list'][:1])
    if c['list']:
        d = s.detailContent([c['list'][0]['vod_id']])
        v = d['list'][0]
        print('detail', v['vod_name'], '|', v['vod_play_from'], '|', v['vod_play_url'][:120])
        ep = v['vod_play_url'].split('#')[0].split('$')[-1]
        print('play', s.playerContent('', ep).get('url', '')[:110])
    q = s.searchContent('兰香如故')
    print('search', len(q['list']))
