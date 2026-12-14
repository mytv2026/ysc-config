# -*- coding: utf-8 -*-
"""极影（hhzyapi CMS）TVBox / 影视仓 Python 源"""
import sys, json, re
from urllib.parse import urlencode, unquote
from urllib.request import Request, urlopen

sys.path.append('..')
try:
    from base.spider import Spider as _Spider
except Exception:
    _Spider = object


class Spider(_Spider):
    base = 'https://hhzyapi.com/api.php/provide/vod/'
    ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    classes = [
        {'type_id': '20', 'type_name': '电视剧'},
        {'type_id': '2', 'type_name': '电影'},
        {'type_id': '3', 'type_name': '欧美剧'},
        {'type_id': '4', 'type_name': '香港剧'},
        {'type_id': '5', 'type_name': '韩剧'},
        {'type_id': '6', 'type_name': '日剧'},
        {'type_id': '41', 'type_name': '足球'},
        {'type_id': '42', 'type_name': '篮球'},
        {'type_id': '45', 'type_name': '古装仙侠'},
        {'type_id': '46', 'type_name': '现代都市'},
        {'type_id': '47', 'type_name': '穿越年代'},
        {'type_id': '48', 'type_name': '言情总裁'},
    ]

    def getName(self):
        return '极影'

    def init(self, extend=''):
        self.extend = extend or ''

    def isVideoFormat(self, url):
        return bool(url) and any(x in url for x in ('.m3u8', '.mp4', '.flv'))

    def manualVideoCheck(self):
        return False

    def destroy(self):
        pass

    def _fetch(self, url):
        headers = {'User-Agent': self.ua, 'Accept': 'application/json,text/plain,*/*'}
        try:
            r = self.fetch(url, headers=headers)
            txt = getattr(r, 'text', None)
            if txt is None:
                txt = getattr(r, 'content', b'').decode('utf-8', 'ignore')
            return txt or ''
        except Exception:
            try:
                with urlopen(Request(url, headers=headers), timeout=20) as r:
                    return r.read().decode('utf-8', 'ignore')
            except Exception:
                return ''

    def _json(self, params):
        url = self.base + '?' + urlencode(params)
        txt = self._fetch(url)
        try:
            d = json.loads(txt)
            if isinstance(d, dict) and isinstance(d.get('list'), list):
                return d
        except Exception:
            pass
        return {}

    @staticmethod
    def _clean(s):
        s = re.sub(r'<[^>]+>', ' ', str(s or ''))
        return re.sub(r'\s+', ' ', unquote(s)).strip()

    def _map_item(self, x):
        return {
            'vod_id': str(x.get('vod_id') or ''),
            'vod_name': self._clean(x.get('vod_name')),
            'vod_pic': str(x.get('vod_pic') or ''),
            'vod_remarks': self._clean(x.get('vod_remarks') or x.get('vod_time') or ''),
        }

    def _map_list(self, data):
        return [self._map_item(x) for x in (data.get('list') or []) if x.get('vod_id')]

    def homeContent(self, filter=False):
        d1 = self._json({'ac': 'detail', 'pg': 1})
        items = self._map_list(d1)
        if len(items) < 30:
            d2 = self._json({'ac': 'detail', 'pg': 2})
            for x in self._map_list(d2):
                if x['vod_id'] not in {i['vod_id'] for i in items}:
                    items.append(x)
        return {'class': self.classes, 'filters': {}, 'list': items[:40]}

    def homeVideoContent(self):
        return self.homeContent(False)

    def categoryContent(self, tid, pg, filter=False, extend=''):
        try:
            pg = max(1, int(pg))
        except Exception:
            pg = 1
        d = self._json({'ac': 'detail', 't': str(tid), 'pg': pg})
        items = self._map_list(d)
        return {'list': items, 'page': int(d.get('page') or pg), 'pagecount': int(d.get('pagecount') or 1),
                'limit': int(d.get('limit') or 20), 'total': int(d.get('total') or len(items))}

    def searchContent(self, key, quick=False, pg=1):
        try:
            pg = max(1, int(pg))
        except Exception:
            pg = 1
        d = self._json({'ac': 'detail', 'wd': str(key), 'pg': pg})
        items = self._map_list(d)
        return {'list': items, 'page': int(d.get('page') or pg), 'pagecount': int(d.get('pagecount') or 1),
                'limit': int(d.get('limit') or 20), 'total': int(d.get('total') or len(items))}

    def detailContent(self, ids):
        vid = str(ids[0] if isinstance(ids, (list, tuple)) else ids)
        d = self._json({'ac': 'detail', 'ids': vid})
        if not (d.get('list') or []):
            return {'list': []}
        x = d['list'][0]
        play_from = str(x.get('vod_play_from') or '')
        play_url = str(x.get('vod_play_url') or '')
        if play_from and play_url:
            # CMS 原生分隔符，TVBox 可直接识别
            item = self._map_item(x)
            item.update({
                'vod_id': str(x.get('vod_id')),
                'vod_name': self._clean(x.get('vod_name')),
                'vod_pic': str(x.get('vod_pic') or ''),
                'vod_year': str(x.get('vod_year') or ''),
                'vod_area': str(x.get('vod_area') or ''),
                'vod_remarks': self._clean(x.get('vod_remarks') or ''),
                'vod_actor': self._clean(x.get('vod_actor') or ''),
                'vod_director': self._clean(x.get('vod_director') or ''),
                'vod_content': self._clean(x.get('vod_content') or ''),
                'vod_play_from': play_from,
                'vod_play_url': play_url,
            })
            return {'list': [item]}
        return {'list': [self._map_item(x)]}

    def playerContent(self, flag, id, vipFlags=None):
        u = str(id or '')
        if '$' in u:
            u = u.split('$')[-1]
        return {'parse': 0, 'url': u, 'header': {'User-Agent': self.ua}}
