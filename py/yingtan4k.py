# -*- coding: utf-8 -*-
# 影探4K：由 影探4k.js 移植到鱼壳 webhtv 站点注入使用的 Python Spider。
# 用法：把本文件放到手机 /sdcard/py/影探4K.py，站点配置 api 填 file:///sdcard/py/影探4K.py
#
# 【主站换域不用改代码】源会自动逐个试下面的 CMS_HOSTS，谁通用谁；也可以在站点配置的
# extend（扩展参数）里直接指定，用竖线 | 分隔多个域，谁通用谁，例如：
#   cms=http://cms-ytmh.lyyytv.cn|http://cms_vip.lyyytv.cn|http://cmsyttv.lyyytv.cn
#   解析口/活口 pid 也能改：&parse=http://4kzj.lyyytv.cn/api/index?appid=10001&videoUrl=&pid4k=10&pidweb=9
#   （注意 extend 是 & 分隔的键值，parse 值里若含 & 需整段 URL Encode）
import base64
import json
import os
import re
import threading
import time
import urllib.parse
import urllib.request

import requests
from Crypto.Cipher import AES
from Crypto.Util.Padding import unpad

try:
    from base.spider import Spider
except ImportError:
    import sys
    sys.path.append('..')
    from base.spider import Spider

KEY = 'yingtan4k'
# 主站会换域/被墙：不再写死单一域名。按优先级逐个探测，谁返回有效 JSON 就用谁。
# cmsyttv 是官方影探订阅配置(vbskycn/MY探探.txt)里「影探4K」当前用的主域(ext)，为第一优先。
# 其余为历史/备用域：ytcms 是旧 cat.json 主域；cms 是最早写死的旧域；后两个是官方 js 备用 CMS。
CMS_HOSTS = [
    'http://cmsyt114.lyyytv.cn',
    # cms-ytmh 是官方影探V2脚本(gxhchhkd/tvyg js/yt.js)当前生效的 host，最新最权威
    'http://cms-ytmh.lyyytv.cn',
    'http://cms_vip.lyyytv.cn',
    'http://cmsyttv.lyyytv.cn',
    'http://ytcms.lyyytv.cn',
    'http://cms.lyyytv.cn',
    'http://www.dijiayxia.com',
    'http://www.1010dy.cc',
]
HOST = CMS_HOSTS[0]          # 兼容旧代码引用；实际请求走 _cms_host()
_CMS_HOST_STATE = {'host': '', 'at': 0.0}
CMS_KEY = 'wP5bvxoc3yv7FoBQENFZuAF0EUYr4LTy'

# 解析接口（fys.lyyytv.cn 放映室）
# 2026-11 实测：老的 parsesId=3 记录已删除，接口直接 500
# （ErrorException in Parses.php line 63: Trying to get property 'url' of non-object）。
# 2026-11-26 复测：5/6 两条也死了（一律 {"code":0,"msg":"解析失败"}），
# 全量扫描 pid1~12 后确认新的活口：
#   7 = 网页线路（腾讯/爱奇艺/芒果/优酷/B站 等页面地址 → m3u8）
#   8 = 4K 直链（ym4kjx.lyyytv.cn 下的 mp4/mkv，源站本体已 404，
#       靠它换成联通云盘 tjdownload.pan.wo.cn / 天翼云 cloudcube.telecomjs.com 直链）
# 4K 兄弟子域（hd4kjx/sd4kjx/mm4kjx/mv4kjx/vk4kjx）全部 403，直连无门。
# 服务商隔段时间就换 pid（3→5/6→7/8），备援级联按序降级试。
PARSE_API = 'http://4kzj.lyyytv.cn/api/index?appid=10001&videoUrl='
PARSE_ID_WEB = 9
PARSE_ID_4K = 10
# 级联备援：主 pid 失败后依次降级（失败响应很快，代价小）
PARSE_FALLBACK_WEB = (9, 8, 7, 5)
PARSE_FALLBACK_4K = (10, 9, 8, 7, 6, 5)
HEADERS = {'User-Agent': 'okhttp/4.1.0'}  # 对齐官方V2脚本(rule.headers)，避免UA差异导致空响应
# 解析请求/回源头：对齐 JS 的 PH，避免 gzip 花屏
PARSE_HEADERS = {'User-Agent': 'okhttp/4.12.0', 'Accept-Encoding': 'identity'}
# 交给 TVBox 播放器请求直链用的头：必须是正常浏览器 UA，且不带 Accept-Encoding。
# 之前直接把 PARSE_HEADERS（identity + okhttp）交给播放器，云盘/CDN 收到异常头
# 会返回错误内容或被限速 —— 表现正是"有速度但播不出来"。
PLAYER_HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Linux; Android 13; SM-S918B) AppleWebKit/537.36 '
                  '(KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
    'Accept': '*/*',
}

# baidu.con 前缀加密常量（对齐 yt4k.js）
DEC_PREFIX = 'https://baidu.con/'
# 解析重试轮数与退避基数（秒）
PARSE_ROUNDS = 3
PARSE_BACKOFF = 0.35
# 同一原始地址解析结果缓存窗口（秒）
PLAY_CACHE_TTL = 120

PAGE_LIMIT = 20
FILTER_NAMES = {
    'class': '类型', 'area': '地区', 'lang': '语言', 'year': '年份',
    'letter': '字母', 'by': '排序', 'sort': '顺序',
}
HOME_CACHE_TTL = 6 * 3600

_BASE64_RE = re.compile(r'(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?')
_LDMAX_RE = re.compile(r'^https?://ldmax\.cooom/', re.I)
_MEDIA_RE = re.compile(r'\.(?:mp4|m3u8?|flv|avi|mkv|ts|mov|wmv|webm|m4v|mpd)$', re.I)
# HLS/DASH 直链：本身就能播，不需要走解析
_STREAM_RE = re.compile(r'\.(?:m3u8?|mpd)$', re.I)
# 4K 片源主机（ym4kjx 是主站，其余子域为历史/备用）
# 站方在 lyyytv.cn / lyyytw.cn 两个主域间迁移，两者都认
_4K_HOST_RE = re.compile(r'(?:^|\.)(?:ym4kjx|hd4kjx|sd4kjx|mm4kjx|mv4kjx|vk4kjx)\.lyyyt(?:v|w)\.cn$', re.I)

_home_cache = {}
_play_cache = {}


def text(value):
    return '' if value is None else str(value).strip()


def page_of(value):
    m = re.match(r'\s*[+-]?\d+', '' if value is None else str(value))
    n = int(m.group(0)) if m else 0
    return max(1, n) if n else 1


def list_of(value):
    return value if isinstance(value, list) else []


def object_of(value):
    if isinstance(value, dict):
        return value
    if isinstance(value, str):
        try:
            parsed = json.loads(value)
        except Exception:
            return {}
        return parsed if isinstance(parsed, dict) else {}
    return {}


def _pick(d, *keys):
    """按优先级取第一个非空字段值（对齐官方 AppYsV2 的字段 fallback）。"""
    for k in keys:
        v = d.get(k)
        if v is not None and v != '' and v != []:
            return v
    return ''


def extract_items(data):
    """从 CMS 响应里健壮提取视频列表，兼容多种结构 + 字段名 fallback。
    结构：json.list / json.data.list / json.data(数组) / json.list(字符串JSON)。
    字段：vod_id←nextlink/id, vod_name←title/name, vod_pic←pic, vod_remarks←state。
    这是官方 AppYsV2.java 的解析规则，老 py 只认标准字段导致「分类有字、列表空」。"""
    if not isinstance(data, dict):
        return []
    raw = None
    # 结构 fallback
    if isinstance(data.get('list'), list):
        raw = data.get('list')
    elif isinstance(data.get('data'), list):
        raw = data.get('data')
    elif isinstance(data.get('data'), dict):
        sub = object_of(data.get('data'))
        if isinstance(sub.get('list'), list):
            raw = sub.get('list')
    if raw is None:
        # list 可能是字符串化 JSON
        for key in ('list', 'data'):
            v = data.get(key)
            if isinstance(v, str) and v.strip().startswith('['):
                try:
                    p = json.loads(v)
                    if isinstance(p, list):
                        raw = p
                        break
                except Exception:
                    pass
    if raw is None:
        return []
    out = []
    for it in raw:
        if not isinstance(it, dict):
            continue
        item = dict(it)
        # 字段 fallback（只在标准字段缺失时补）
        if not item.get('vod_id') and _pick(item, 'nextlink', 'id', 'vod_id'):
            item['vod_id'] = text(_pick(item, 'nextlink', 'id', 'vod_id'))
        if not item.get('vod_name'):
            item['vod_name'] = text(_pick(item, 'vod_name', 'title', 'name'))
        if not item.get('vod_pic'):
            item['vod_pic'] = text(_pick(item, 'vod_pic', 'pic', 'img'))
        if not item.get('vod_remarks'):
            item['vod_remarks'] = text(_pick(item, 'vod_remarks', 'state', 'remark'))
        out.append(item)
    return out


def get_json(url, headers=None, timeout=15):
    headers = HEADERS if headers is None else headers
    rsp = requests.get(url, headers=headers, timeout=timeout, allow_redirects=True)
    try:
        data = object_of(rsp.json())
    except Exception:
        data = {}
    if not data:
        raise Exception('影探4K：接口未返回有效 JSON')
    return data


def _cms_hosts():
    """主域优先级：上次成功的域在最前，其余按 CMS_HOSTS 顺序。"""
    hosts = list(CMS_HOSTS)
    good = _CMS_HOST_STATE.get('host')
    if good and good in hosts:
        hosts.remove(good)
        hosts.insert(0, good)
    return hosts


def cms(path, params=None, want_items=False):
    """逐个主域尝试，谁返回【有内容】的合法结构就用谁并记住。
    关键修复：不能只看 code=1 就当成功——空的 {"code":1,"list":[]} 也要换下一个域，
    否则第一个域返回空就会锁死，导致「分类有字、列表空」而后面的活域永远不被试。"""
    params = params or {}
    query = urllib.parse.urlencode(params)
    last_err = ''
    first_valid = None   # 记下第一个 code 合法但空数据的响应，全空时兜底返回
    for host in _cms_hosts():
        url = '%s/api.php/app/%s?%s' % (host.rstrip('/'), path, query)
        try:
            data = get_json(url, timeout=12)
        except Exception as e:
            last_err = str(e)
            continue
        code = data.get('code')
        if code is not None:
            try:
                ok = int(code) in (1, 200)
            except (TypeError, ValueError):
                ok = False
            if not ok:
                last_err = 'CMS code=%s' % code
                continue
        # 要求有内容时：list 空就换下一个域，不锁死
        if want_items and not extract_items(data):
            first_valid = first_valid or data
            last_err = 'CMS list空(%s)' % host
            continue
        # 成功：记住这个主域（30 分钟内优先用它，避免每次都从头试）
        _CMS_HOST_STATE['host'] = host
        _CMS_HOST_STATE['at'] = time.time()
        return data
    if first_valid is not None:
        return first_valid   # 所有域都空，返回第一个合法响应（让上层显示空而非报错）
    raise Exception('影探4K：所有主域均不可用（%s）' % (last_err or '无响应'))


def decode_base64(value):
    clean = re.sub(r'\s+', '', text(value))
    if not clean or not _BASE64_RE.fullmatch(clean):
        return None
    try:
        return base64.b64decode(clean)
    except Exception:
        return None


def decrypt_lvdou(value):
    """对齐 JS decUrlOne：lvdou+ → 前16 key/后16 iv AES/CBC/PKCS7"""
    original = text(value)
    if not original.startswith('lvdou+'):
        return original
    if not CMS_KEY:
        return original
    try:
        encrypted = decode_base64(original[6:])
        if not encrypted:
            return original
        key = CMS_KEY[:16].encode('utf-8')
        iv = CMS_KEY[16:32].encode('utf-8') if len(CMS_KEY) >= 32 else key
        cipher = AES.new(key, AES.MODE_CBC, iv)
        plain = unpad(cipher.decrypt(encrypted), AES.block_size)
        result = plain.decode('utf-8', errors='replace').strip()
        if result.startswith('http'):
            return result
    except Exception:
        pass
    return original


def is_http_url(value):
    try:
        parsed = urllib.parse.urlparse(text(value))
        return parsed.scheme in ('http', 'https') and bool(parsed.netloc)
    except Exception:
        return False


def is_site_url(value):
    if not is_http_url(value):
        return False
    host = (urllib.parse.urlparse(text(value)).hostname or '').lower()
    return host == 'lyyytv.cn' or host.endswith('.lyyytv.cn')


def is_ldmax_url(value):
    return bool(_LDMAX_RE.match(text(value)))


def decrypt_ldmax(value, depth=0):
    """兼容老加密：ldmax.cooom 前缀"""
    if depth > 5:
        return ''
    url = text(value)
    decoded = decode_base64(url)
    if decoded:
        url = re.sub(r'\s+', '', decoded.decode('utf-8', errors='replace'))
    if not is_ldmax_url(url):
        return url
    path = _LDMAX_RE.sub('', url)
    if len(path) <= 16:
        return ''
    try:
        key = path[:16][::-1].encode('utf-8')
        encrypted = decode_base64(path[16:])
        if not encrypted or len(encrypted) % 16:
            return ''
        cipher = AES.new(key, AES.MODE_CBC, key)
        plain = bytearray(cipher.decrypt(encrypted))
        pad = plain[-1]
        if 0 < pad <= 16:
            del plain[-pad:]
        result = bytes(plain).decode('utf-8', errors='replace').strip()
        return decrypt_ldmax(result, depth + 1) if is_ldmax_url(result) else result
    except Exception:
        return ''


def find_url(value):
    """对齐 JS findUrl：从解析响应 JSON 中挑出 url/playUrl/link/data.url"""
    if not isinstance(value, dict):
        return ''
    for key in ('url', 'playUrl', 'link'):
        v = value.get(key)
        if v:
            return text(v)
    return find_url(value.get('data'))


def resolve_parse(body):
    """
    对齐 JS resolveParse：
      1) JSON 包裹 → 取出 url
      2) https://baidu.con/ 前缀 → 前16位 key=iv，余下 base64 密文 AES/CBC/PKCS7
      3) 明文 URL
    """
    body = text(body)
    if not body:
        return ''

    candidate = body
    if body.startswith('{'):
        try:
            parsed = json.loads(body)
            found = find_url(parsed)
            if found:
                candidate = found
        except Exception:
            pass

    if candidate.startswith(DEC_PREFIX):
        rest = candidate[len(DEC_PREFIX):]
        if len(rest) <= 16:
            return ''
        key = rest[:16].encode('utf-8')
        cipher_b64 = rest[16:]
        # 优先按 base64 密文解密
        try:
            encrypted = base64.b64decode(cipher_b64, validate=False)
            cipher = AES.new(key, AES.MODE_CBC, key)
            plain = unpad(cipher.decrypt(encrypted), AES.block_size)
            result = plain.decode('utf-8', errors='replace').strip()
            if result.startswith('http'):
                return result
        except Exception:
            pass
        # 兜底：密文本身是 raw bytes
        try:
            raw = cipher_b64.encode('latin-1', errors='ignore')
            if raw and len(raw) % 16 == 0:
                cipher = AES.new(key, AES.MODE_CBC, key)
                plain = unpad(cipher.decrypt(raw), AES.block_size)
                result = plain.decode('utf-8', errors='replace').strip()
                if result.startswith('http'):
                    return result
        except Exception:
            pass
        return ''

    return candidate


def parse_url(raw, parse_id=PARSE_ID_WEB):
    """把原始地址拼到解析基址后请求，解出真实 URL；parse_id 选解析器（5 网页 / 6 4K 直链）。"""
    if not raw:
        return ''
    # 影探CMS把 /d/file/ 后哈希加到33/34位，解析口只认32位，需裁回。
    # 2026-12-07 实测：解析口(4kzj)对任意 *.lyyytv.cn 子域的 /d/file/<32位hex>/ 都返回
    # code200 密文，不再只认裸域；故这里放宽到任意子域（原正则漏掉 video. / v. 等子域）。
    raw = re.sub(r'(lyyyt(?:v|w)\.cn(?::\d+)?/d/file/)[0-9a-fA-F]*?([0-9a-fA-F]{32})(?=/|$|\?)',
                 r'\1\2', raw, count=1)
    target = '%s%s&parsesId=%d' % (PARSE_API, urllib.parse.quote(raw, safe="!'()*"), parse_id)
    for rnd in range(PARSE_ROUNDS):
        if rnd > 0:
            time.sleep(rnd * PARSE_BACKOFF)
        try:
            rsp = requests.get(target, headers=PARSE_HEADERS, timeout=30)
            if rsp.status_code == 200 and rsp.text:
                resolved = resolve_parse(rsp.text)
                if resolved and resolved.startswith('http'):
                    return resolved
        except Exception:
            pass
    return ''


def is_media_url(url):
    if not is_http_url(url):
        return False
    return bool(_MEDIA_RE.search(urllib.parse.urlparse(text(url)).path))


def is_stream_url(url):
    """已经是 m3u8/mpd 的直链，播放器能直接拉，无需解析。"""
    if not is_http_url(url):
        return False
    return bool(_STREAM_RE.search(urllib.parse.urlparse(text(url)).path))


def is_4k_source(url):
    """4K 线路：ym4kjx 下的 mp4/mkv 直链（站点本身 404，要走 parsesId=6 换链）。"""
    if not is_http_url(url):
        return False
    host = (urllib.parse.urlparse(text(url)).hostname or '').lower()
    if host and _4K_HOST_RE.search(host):
        return True
    # 主机名变了也能认：非 HLS 的直链媒体文件一律当 4K 片源
    return is_media_url(url) and not is_stream_url(url)


# CMS 全部主域都不可用时兜底分类：保证首页不空白（真机主域恢复后自动切回线上分类）
# 对齐官方影探V2脚本(gxhchhkd/tvyg js/yt.js)的 class_name / class_url 硬编码分类。
# 官方脚本不再依赖 nav 接口取分类（nav 不可靠），而是直接写死 ID→名称，这里照搬。
_OFFICIAL_CLASSES = [
    ('20', '🌜新电影4K'), ('21', '🌜新剧4K'), ('47', '🌜好莱坞4K'), ('48', '🌜港台经典4K'),
    ('50', '🌜少儿动画4K'), ('46', '🌜国剧盛典4K'), ('53', '🌜怀旧TVB'), ('58', '🌜动漫4K'),
    ('5', '🌜邵氏老电影4K'), ('44', '🌜国产老电影4K'), ('51', '🌜合拍经典4K'), ('45', '🌜明星专辑4K'),
    ('52', '🌜恐怖片精选4K'), ('4', '🌜动漫'), ('3', '🌜综艺'), ('1', '🌜电影综合'),
    ('2', '🌜电视剧综合'), ('32', '🌜体育赛事'),
]
_FALLBACK_CLASSES = _OFFICIAL_CLASSES


def home(extend=''):
    cache_key = '%s_home_%s' % (KEY, text(extend))
    cached = _home_cache.get(cache_key)
    if cached and cached[0] > time.time():
        return cached[1]
    # 官方V2脚本用硬编码分类(class_url)，不依赖 nav；首页分类一律以官方清单为准，
    # nav 仅用于补充筛选器。这样即使 nav 失效，首页也一定显示正确的分类和海报。
    classes = [{'type_id': t, 'type_name': n} for t, n in _OFFICIAL_CLASSES]
    filters = {}
    try:
        data = cms('nav', {'token': ''})
    except Exception:
        result = {'class': classes, 'filters': filters}
        _home_cache[cache_key] = (time.time() + HOME_CACHE_TTL, result)
        return result
    for item in list_of(data.get('list')):
        if not isinstance(item, dict):
            continue
        if item.get('type_id') is None or not text(item.get('type_name')):
            continue
        tid = text(item['type_id'])
        ext = object_of(item.get('type_extend'))
        groups = []
        for key, name in FILTER_NAMES.items():
            values = [v for v in (text(x) for x in text(ext.get(key)).split(',')) if v]
            values = list(dict.fromkeys(values))
            if values:
                groups.append({
                    'key': key,
                    'name': name,
                    'init': '',
                    'value': [{'n': '全部', 'v': ''}] + [{'n': v, 'v': v} for v in values],
                })
        if groups:
            filters[tid] = groups
    result = {'class': classes, 'filters': filters}
    if classes:
        _home_cache[cache_key] = (time.time() + HOME_CACHE_TTL, result)
    return result


def home_vod():
    try:
        data = cms('index_video', {'token': ''}, want_items=True)
    except Exception:
        return {'list': []}
    vlist = []
    for item in extract_items(data):
        vlist.extend(extract_items({'list': item.get('vlist')}) if item.get('vlist') else [])
    if not vlist:
        vlist = extract_items(data)   # 直接就是片子列表（非嵌套 vlist）
    return {'list': vlist}


def paginated(data, requested_page):
    lst = extract_items(data)
    raw_page = data.get('page')
    page = page_of(raw_page if raw_page is not None else requested_page)
    try:
        limit = int(data.get('limit') or 0)
    except (TypeError, ValueError):
        limit = 0
    if limit <= 0:
        limit = PAGE_LIMIT
    try:
        raw_pagecount = int(data.get('pagecount') or 0)
    except (TypeError, ValueError):
        raw_pagecount = 0
    has_pagecount = raw_pagecount > 0
    pagecount = raw_pagecount if has_pagecount else page + (1 if len(lst) >= limit else 0)
    try:
        raw_total = data.get('total')
        has_total = raw_total is not None and int(raw_total) >= 0
    except (TypeError, ValueError):
        has_total = False
    if has_pagecount and has_total:
        total = int(data.get('total'))
    else:
        total = (page - 1) * limit + len(lst) + (1 if pagecount > page else 0)
    data['page'] = page
    data['pagecount'] = pagecount
    data['limit'] = limit
    data['total'] = total
    data['list'] = lst
    return data


def category(tid, pg, extend):
    page = page_of(pg)
    tid = text(tid)
    if not tid:
        return paginated({'list': []}, page)
    extend = extend if isinstance(extend, dict) else {}
    params = {'tid': tid, 'pg': str(page), 'limit': '18'}
    for key in FILTER_NAMES:
        value = text(extend.get(key))
        if value and value != 'all':
            params[key] = value
    try:
        return paginated(cms('video', params, want_items=True), page)
    except Exception:
        return paginated({'list': []}, page)


def playlist(value):
    parts = []
    for entry in text(value).split('#'):
        sep = entry.find('$')
        if sep <= 0 or not text(entry[sep + 1:]):
            continue
        parts.append('%s$%s' % (text(entry[:sep]), decrypt_lvdou(entry[sep + 1:])))
    return '#'.join(parts)


def detail(ids):
    if not isinstance(ids, (list, tuple)):
        ids = [ids]
    lst = []
    for vid in ids:
        vid = text(vid)
        if not vid:
            continue
        try:
            detail_data = cms('video_detail', {'id': vid})
        except Exception:
            continue
        data = detail_data.get('data')
        if not isinstance(data, dict):
            continue
        players = data.get('vod_url_with_player')
        vod = {k: v for k, v in data.items() if k != 'vod_url_with_player'}
        names = text(vod.get('vod_play_from')).split('$$$')
        if isinstance(players, list):
            sources = players
        else:
            sources = [
                {'name': names[i] if i < len(names) else '', 'url': u}
                for i, u in enumerate(text(vod.get('vod_play_url')).split('$$$'))
            ]
        froms = []
        urls = []
        for index, source in enumerate(sources):
            if not isinstance(source, dict):
                continue
            url = playlist(source.get('url'))
            if not url:
                continue
            name = text(source.get('name')) or text(source.get('code')) or '线路%d' % (index + 1)
            froms.append(re.sub(r'[$#]', ' ', name))
            urls.append(url)
        vod['vod_play_from'] = '$$$'.join(froms)
        vod['vod_play_url'] = '$$$'.join(urls)
        lst.append(vod)
    return {'list': lst}


def search(key, pg):
    wd = text(key)
    page = page_of(pg)
    if not wd:
        return paginated({'list': []}, page)
    try:
        data = cms('search', {'text': wd, 'pg': str(page)}, want_items=True)
    except Exception:
        return paginated({'list': []}, page)
    lst = []
    for item in extract_items(data):
        lst.append({k: v for k, v in item.items() if k != 'type'})
    data['list'] = lst
    return paginated(data, page)


def play(play_id):
    """
    按线路类型分流解析（2026-11-26 修）：
      - 4K 直链（ym4kjx 的 mp4/mkv，源站已 404）→ pid8 级联换链到
        联通云盘/天翼云直链；全败退回原直链（兼容源站还活着的网络）。
      - m3u8/mpd 直链 → 原样交给播放器，不解析。
      - 网页线路（腾讯/爱奇艺/芒果…）→ pid7 级联解析出 m3u8。
    """
    original = decrypt_lvdou(play_id)
    if not original:
        return {'parse': 0, 'url': '', 'header': dict(PLAYER_HEADERS)}

    # 兼容老加密：ldmax 前缀先本地解密
    if is_ldmax_url(original):
        decrypted = decrypt_ldmax(original)
        if decrypted:
            original = decrypted

    # 解析结果缓存
    now = time.time()
    cached = _play_cache.get(original)
    if cached and cached[0] > now:
        return {'parse': 0, 'url': cached[1], 'header': dict(PLAYER_HEADERS)}

    # 关键修复：mp4/m3u8/云盘等媒体直链一律 parse:0 原样直出，不送解析口。
    # 解析口(fys)已失效，会把错误内容当 http url 返回 → 播放器"有速度无画面"卡死。
    # 只有网页地址（腾讯/爱奇艺/B站…）才需要解析口换 m3u8。
    if is_4k_source(original) and not is_stream_url(original):
        # 4K 源站本体已 404，必须送解析口换链到云盘；哈希/域名在 parse_url 内归一
        resolved = ''
        # 当前活口（PARSE_ID_4K，extend pid4k 可改）优先，再走历史级联
        pids4k = list(dict.fromkeys([PARSE_ID_4K] + list(PARSE_FALLBACK_4K)))
        for pid in pids4k:
            resolved = parse_url(original, pid)
            if resolved:
                break
        if not resolved:
            resolved = original   # 全败退回原链
    elif is_media_url(original) or is_stream_url(original):
        resolved = original
    else:
        resolved = ''
        pidsweb = list(dict.fromkeys([PARSE_ID_WEB] + list(PARSE_FALLBACK_WEB)))
        for pid in pidsweb:
            resolved = parse_url(original, pid)
            if resolved:
                break

    if resolved:
        _play_cache[original] = (now + PLAY_CACHE_TTL, resolved)

    if not resolved:
        return {'parse': 0, 'url': '', 'header': dict(PLAYER_HEADERS)}
    rst = {'parse': 0, 'url': resolved, 'header': dict(PLAYER_HEADERS)}
    ct = _real_ct(resolved)
    if ct:
        rst['format'] = ct   # 真实容器声明：云盘直链文件名/CT 常撒谎（.mp4 实为 MKV）
    return rst


def _real_ct(url, timeout=8):
    '''按文件头魔数定真实容器 mime（直连兜底用），失败返回 ''。'''
    try:
        rsp = requests.get(url, headers={'User-Agent': 'okhttp/4.12.0',
                                         'Range': 'bytes=0-15'}, timeout=timeout)
        head = rsp.content[:16]
    except Exception:
        return ''
    if head[:4] == b'\x1a\x45\xdf\xa3':
        return 'video/x-matroska'
    if b'ftyp' in head[:16]:
        return 'video/mp4'
    if head[:3] == b'FLV':
        return 'video/x-flv'
    if head[:1] == b'\x47':
        return 'video/mp2t'
    return ''


class Spider(Spider):
    def getName(self):
        return '🎬 影探4K'

    def init(self, extend=''):
        self.extend = extend or ''
        # extend 可覆盖主域/解析口，真机哪个域通就填哪个，不用改代码：
        #   cms=http://域A|http://域B   parse=http://解析域/api/index?appid=10001&videoUrl=
        cfg = {}
        for kv in (extend or '').split('&'):
            if '=' in kv:
                k, v = kv.split('=', 1)
                cfg[k.strip().lower()] = urllib.parse.unquote(v.strip())
        global CMS_HOSTS, PARSE_API, PARSE_ID_WEB, PARSE_ID_4K
        if cfg.get('cms'):
            hosts = [h.strip() for h in str(cfg['cms']).split('|') if h.strip()]
            if hosts:
                CMS_HOSTS = hosts
                _CMS_HOST_STATE['host'] = ''   # 换域后清掉记忆
        if cfg.get('parse'):
            PARSE_API = str(cfg['parse'])
        try:
            if cfg.get('pidweb'):
                PARSE_ID_WEB = int(cfg['pidweb'])
            if cfg.get('pid4k'):
                PARSE_ID_4K = int(cfg['pid4k'])
        except (TypeError, ValueError):
            pass

    def isVideoFormat(self, url):
        return is_media_url(url)

    def manualVideoCheck(self):
        return False

    def homeContent(self, filter):
        return home(self.extend)

    def homeVideoContent(self):
        return home_vod()

    def categoryContent(self, tid, pg, filter, extend):
        return category(tid, pg, extend)

    def detailContent(self, ids):
        return detail(ids)

    def searchContent(self, key, quick, pg='1'):
        return search(key, pg)

    def playerContent(self, flag, id, vipFlags):
        return play(id)

    def localProxy(self, param):
        return None

    def destroy(self):
        pass