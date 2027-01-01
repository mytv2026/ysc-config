import adminWorker, { adminAuthOk, adminSameOrigin, adminKeyEqual } from './admin.js';
// admin tv card custom name editing 2026-12-24
// deploy: reset admin secret 2026-12-15
// extwatch switch+manual trigger in admin home 2026-12-18
// admin card modal: copy current address button 2026-12-19

const BROWSER_PAGE = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>影视仓</title></head><body style="margin:0;background:#0f1115;color:#e8eaf0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif;display:flex;min-height:100vh;align-items:center;justify-content:center"><div style="max-width:430px;padding:32px 24px;text-align:center"><div style="width:66px;height:66px;line-height:66px;border-radius:18px;background:#1c2230;font-size:30px;margin:0 auto 18px">&#127916;</div><h1 style="font-size:20px;font-weight:600;margin:0 0 12px">影视仓配置地址</h1><p style="font-size:14px;line-height:1.9;color:#9aa3b2;margin:0">这个地址只给影视仓 / TVBox 播放器用，浏览器里不显示配置内容。<br>请在盒子的配置里粘贴带卡地址。</p></div></body></html>`;
const REMOTE = 'https://raw.githubusercontent.com/mytv2026/ysc-config/refs/heads/main/doubao.json';
const MIRRORS = [
  REMOTE,
  'https://github.com/mytv2026/ysc-config/raw/refs/heads/main/doubao.json',
  'https://cdn.jsdelivr.net/gh/mytv2026/ysc-config@main/doubao.json'
];
const LITE_REMOTE = 'https://raw.githubusercontent.com/mytv2026/ysc-config/main/doubao_lite.json';
const LITE_MIRRORS = [
  LITE_REMOTE,
  'https://ghfast.top/https://raw.githubusercontent.com/mytv2026/ysc-config/main/doubao_lite.json'
];
const FALLBACK = "{\"spider\":\"http://oss4liview.moji.com/thd_file/2026/12/06/1a22b4445703d74d897dfc2b747172cc.jpg;md5;3d05302028877115c7469a681efba898\",\"parses\":[{\"name\":\"王\",\"type\":1,\"url\":\"http://122.228.84.103:7777/api/?key=4Dk5tdayvY6NZufEMG&url=\"},{\"name\":\"二\",\"type\":1,\"url\":\"http://110.42.7.182:880/api/?key=7e84f07dc78fbb3406d64a1ab7d966b3&url=\"},{\"name\":\"小\",\"type\":1,\"url\":\"http://43.136.176.188:91/api/?key=4ef232e96172b0bda78d393c695fe7c4&url=\"},{\"name\":\"帅\",\"type\":1,\"url\":\"http://pan.qiaoji8.com/tvbox/neibu.php?url=\"}],\"doh\":[{\"name\":\"Google\",\"url\":\"https://dns.google/dns-query\",\"ips\":[\"8.8.4.4\",\"8.8.8.8\"]},{\"name\":\"Cloudflare\",\"url\":\"https://cloudflare-dns.com/dns-query\",\"ips\":[\"1.1.1.1\",\"1.0.0.1\",\"2606:4700:4700::1111\",\"2606:4700:4700::1001\"]},{\"name\":\"AdGuard\",\"url\":\"https://dns.adguard.com/dns-query\",\"ips\":[\"94.140.14.140\",\"94.140.14.141\"]},{\"name\":\"DNSWatch\",\"url\":\"https://resolver2.dns.watch/dns-query\",\"ips\":[\"84.200.69.80\",\"84.200.70.40\"]},{\"name\":\"Quad9\",\"url\":\"https://dns.quad9.net/dns-quer\",\"ips\":[\"9.9.9.9\",\"149.112.112.112\"]}],\"rules\":[{\"name\":\"proxy\",\"hosts\":[\"hlsztemgsplive.miguvideo.com=hlsztemgsplive.188766.xyz\",\"cache.ott.fifalive.itv.cmvideo.cn=fifalive.188766.xyz\",\"iptv.huuc.edu.cn=huucv6.188766.xyz\",\"raw.githubusercontent.com\",\"googlevideo.com\",\"cdn.v82u1l.com\",\"cdn.iz8qkg.com\",\"cdn.kin6c1.com\",\"c.biggggg.com\",\"c.olddddd.com\",\"haiwaikan.com\",\"www.histar.tv\",\"youtube.com\",\"uhibo.com\",\".*boku.*\",\".*nivod.*\",\".*ulivetv.*\"]},{\"name\":\"海外看\",\"hosts\":[\"haiwaikan\"],\"regex\":[\"10.0099\",\"10.3333\",\"16.0599\",\"8.1748\",\"12.33\",\"10.85\"]},{\"name\":\"火山嗅探\",\"hosts\":[\"huoshan.com\"],\"regex\":[\"item_id=\"]},{\"name\":\"抖音嗅探\",\"hosts\":[\"douyin.com\"],\"regex\":[\"is_play_url=\"]},{\"name\":\"農民嗅探\",\"hosts\":[\"toutiaovod.com\"],\"regex\":[\"video/tos/cn\"]},{\"name\":\"新视觉嗅探\",\"hosts\":[\"muzhi-video.bj.bcebos.com\"],\"regex\":[\"202403/\"]},{\"name\":\"七新嗅探\",\"hosts\":[\"api.52wyb.com\"],\"regex\":[\"m3u8?pt=m3u8\"]},{\"name\":\"夜市點擊\",\"hosts\":[\"yeslivetv.com\"],\"script\":[\"document.getElementsByClassName('vjs-big-play-button')[0].click()\"]},{\"name\":\"毛驢點擊\",\"hosts\":[\"www.maolvys.com\"],\"script\":[\"document.getElementsByClassName('swal-button swal-button--confirm')[0].click()\"]}],\"ads\":[\"mozai.4gtv.tv\",\"pv.vipwm.cc\",\"static-mozai.4gtv.tv\"],\"headers\":[{\"host\":\"hlsztemgsplive.miguvideo.com\",\"header\":{\"User-Agent\":\"bingcha/1.1 (mianfeifenxiang) \"}}],\"name\":\"豆包配置\",\"logo\":\"https://cfg.m2027.icu/logo.png?v=20261207c\",\"version\":\"202612071540\",\"updateTime\":\"2026-12-07 15:40 (北京时间)\",\"lives\":[{\"name\":\"Kimentanm\",\"type\":0,\"url\":\"https://down.nigx.cn/raw.githubusercontent.com/Kimentanm/aptv/master/m3u/iptv.m3u\",\"playerType\":2},{\"name\":\"范明明（需V6）\",\"type\":0,\"url\":\"https://nos.netease.com/ysf/3d75a78a0fc7ede372c03598d6d10367.m3u\",\"playerType\":2},{\"name\":\"虎牙一起看\",\"type\":0,\"url\":\"https://sub.ottiptv.cc/huyayqk.m3u\",\"playerType\":2,\"timeout\":10,\"ua\":\"okHttp/Mod-1.5.0.0\"},{\"name\":\"斗鱼一起看\",\"type\":0,\"url\":\"https://sub.ottiptv.cc/douyuyqk.m3u\",\"playerType\":2,\"timeout\":10,\"ua\":\"okHttp/Mod-1.5.0.0\"},{\"name\":\"YY轮播\",\"type\":0,\"url\":\"https://sub.ottiptv.cc/yylunbo.m3u\",\"playerType\":2,\"timeout\":10,\"ua\":\"okHttp/Mod-1.5.0.0\"}],\"sites\":[{\"key\":\"Douban\",\"name\":\"🐮【免费分享】🐮\",\"type\":3,\"api\":\"csp_NewDouBanGuard\",\"indexs\":1,\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":\"https://cdn.waimaimingtang.com/file/images/bwc/20260414181247-ae51abfbfe.txt\"},{\"key\":\"瓜子影视\",\"name\":\"🥇瓜子｜影视\",\"type\":3,\"api\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/py/GZYS.py\",\"changeable\":1},{\"key\":\"独播影视\",\"name\":\"独播库｜初忆\",\"type\":3,\"api\":\"csp_Duboku\",\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"师兄\",\"name\":\"大师兄影视｜初忆\",\"type\":3,\"api\":\"csp_AppV7\",\"ext\":{\"host\":\"http://app2.dsx.ac/ndsx.php\",\"version\":\"4.0.6\",\"version_number\":\"4006\",\"pk_id\":\"com.qdsj.zxt.hzjc\",\"build_time\":\"1790053427039\",\"sign_md5\":\"56a4bb80bd67422e9c5b48f003d445c8\",\"apk_length\":\"59954699\",\"platform\":\"\",\"platform_version\":\"TP1A.220624.014\",\"user_agent\":\"Dart/3.11(dart:io)\",\"private_key\":\"MIICdgIBADANBgkqhkiG9w0BAQEFAASCAmAwggJcAgEAAoGBAO9omsi+ys7fmBH3w1d0DfvRAQlj0wLB1BI3Xsb9WSiu4lEc1Me+XubnzTxaQPCBbnuZURerRrO981n9GhsQkDcWmtW+X1mpCllOWt8bbnWwKPsHqemRFxncDWE/d0nA9yrZn6nLVy/J7DJ3cVJlIs9bNLArqEiR8KVrAf1PNSLXAgMBAAECgYBGPn3z2q8s5cP7uaOSHFYiBZ/1PlniXDa6JY7ked9YJX/35qqz9LJps6evRpf5OTDOiRyXAkUbZedqBu5K9KArSGVyxp/Vym4b0siEVeM8qq9Gbf74lHPH+L+X/NmXemydwZHR1lU9PiLJVMsh8o6aAazkB8ijZcsNMyYZUSH36QJBAPvHq511Uz45lx5BtVSZClcUnqPRFSmNnRdjATikDzFTObemnGJU3eL/7VIPWtjEj9LvGP/WyX6gyo1zKc8BRtUCQQDza9oFnSmMHPkvrll/zMxcy3FeOTW0hctBhdIMbBmjJJyhlfTmBOvxwm8I91F05ydkSZ1yLuLhAjLxbjqs2fD7AkB/KOHQvW+UTqu22ULGfiCNyFkyrSc9/EqphBQa0ijmJX1R9nCm7Ou/eLgYKK8eKW/l/WGn3IeZT4XdGJu185QdAkBthqmivQRktuSoP5qlllCdsCxiaPtxLoI2CTBpxnoCngab7g0zMiO3s/Sh5CYSo69lwHnHVrFe7M5fM2nTPHzhAkEAiJETUvYFwCVKNGTYMzUg7v3QblqYXB+IhzcU37sHZOn6a46V5eJDadavIvuEmoxJHWTybi+1ZkN7LeUUg4ylCw==\"},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"荐片\",\"name\":\"荐片影视｜初忆\",\"api\":\"csp_JianPian\",\"type\":3,\"ext\":{\"site\":[\"https://www.whhyn.com\",\"https://www.zxfmj.com\"]},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"韩剧\",\"name\":\"韩剧TV｜初忆\",\"type\":3,\"api\":\"csp_XBPQ\",\"ext\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/json/韩剧看看.json\",\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"袋鼠影视初忆\",\"name\":\"袋鼠影视｜初忆\",\"type\":3,\"api\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/py/dsystv.py\"},{\"key\":\"py_166\",\"name\":\"[直]哔哩直播\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_166.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"biliys\",\"name\":\"🅱哔哩┃影视🅱\",\"type\":3,\"api\":\"csp_BiliYsGuard\",\"searchable\":1,\"quickSearch\":1,\"filterable\":1},{\"key\":\"bilibili\",\"name\":\" 🅱‍哔哩┃合集🅱‍\",\"type\":3,\"api\":\"csp_BiliGuard\",\"searchable\":1,\"quickSearch\":1,\"filterable\":1,\"changeable\":0,\"style\":{\"type\":\"rect\",\"ratio\":1.433},\"ext\":{\"json\":\"https://support-chat.rongcloud.cn/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBYkE9IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--47a8ff0e68559a89a9a75b37d09a2b0854dc5a8a/bili001.txt\"}},{\"key\":\"bilixiqu\",\"name\":\" 🅱‍哔哩┃戏曲🅱‍\",\"type\":3,\"api\":\"csp_BiliGuard\",\"searchable\":1,\"quickSearch\":1,\"filterable\":1,\"changeable\":0,\"style\":{\"type\":\"rect\",\"ratio\":1.433},\"ext\":{\"json\":\"https://storage.7x24cc.com/storage-server/presigned/ss1/a6-online-fileupload/newMediaImage/183E562_773_xiqu_20251130182006749newMediaImage.txt\"}},{\"key\":\"biliych\",\"name\":\" 🅱‍哔哩┃歌曲🅱‍\",\"type\":3,\"api\":\"csp_BiliGuard\",\"searchable\":1,\"quickSearch\":1,\"filterable\":1,\"changeable\":0,\"style\":{\"type\":\"rect\",\"ratio\":1.433},\"ext\":{\"json\":\"https://support-chat.rongcloud.cn/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBYkU9IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--3083f43a14e6b59f4bfe248478a3a8765b34bfdd/bilisong.txt\"}},{\"key\":\"编程\",\"name\":\"🧒编程┃哔哩\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/儿童编程.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"武术\",\"name\":\"🧒武术┃哔哩\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/儿童武术.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"csp_BBB\",\"name\":\"🅱️套餐┃哔哩\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/哔哩套餐1.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"csp_111BB\",\"name\":\"🅱️套餐2┃哔哩\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/哔哩套餐2.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"歌曲\",\"name\":\"🌈歌曲┃哔哩\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/歌曲MV.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"美食\",\"name\":\"🌈美食┃哔哩\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/美食.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"演唱\",\"name\":\"🅰️演唱┃哔哩\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/演唱会.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"戏曲\",\"name\":\"🅰️戏曲┃哔哩\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/戏曲合集.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"哔哩哔哩听书\",\"name\":\"🅰哔哩┃听书\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"changeable\":0,\"ext\":{\"n\":\"哔哩听书\",\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\"},\"style\":{\"type\":\"rect\",\"ratio\":1.618},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"py_301\",\"name\":\"[直]91电视直播\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_301.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_311\",\"name\":\"[直]网络直播\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_311.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_201\",\"name\":\"[音]酷我音乐\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_201.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_184\",\"name\":\"[短]河马短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_184.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_189\",\"name\":\"[短]石榴短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_189.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_193\",\"name\":\"[短]蚕驰短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_193.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_078\",\"name\":\"[影]抖音\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_078.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_304\",\"name\":\"[影]糖豆\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_304.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_303\",\"name\":\"[影]移动4K\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_303.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"Doubanaaaa\",\"name\":\"🐮【更新日期:20261206】🐮\",\"type\":3,\"api\":\"csp_NewDouBanGuard\",\"indexs\":1,\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":\"https://cdn.waimaimingtang.com/file/images/bwc/20260414181247-ae51abfbfe.txt\"},{\"key\":\"Wexconfig\",\"name\":\"🐮配置┃中心🐮\",\"type\":3,\"api\":\"csp_PanConfigGuard\",\"searchable\":0,\"changeable\":0,\"indexs\":0,\"style\":{\"type\":\"list\"}},{\"key\":\"MyPan\",\"name\":\"🐮我的┃网盘🐮\",\"type\":3,\"api\":\"csp_MyPanGuard\",\"searchable\":0,\"changeable\":0,\"indexs\":0,\"style\":{\"type\":\"list\"}},{\"key\":\"花卷\",\"name\":\"💓花卷┃4K💓‍\",\"type\":3,\"api\":\"csp_AiNewHuaJuanGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"玩偶\",\"name\":\"💓‍玩偶┃4K💓‍\",\"type\":3,\"api\":\"csp_AiNewWoggGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"AiNewGuanYing\",\"name\":\"💓‍观影┃4K💓‍\",\"type\":3,\"api\":\"csp_AiNewGuanYingGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"AiQwMkv\",\"name\":\"💓‍七味┃4K💓‍\",\"type\":3,\"api\":\"csp_AiQwMkvGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"AiNewPianKu\",\"name\":\"💓盘库┃4K💓\",\"type\":3,\"api\":\"csp_AiNewPianKuGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"AiNewHuBan\",\"name\":\"💓虎斑┃4K💓\",\"type\":3,\"api\":\"csp_AiNewHuBanGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"AiNewMuOu\",\"name\":\"💓木偶┃4K💓\",\"type\":3,\"api\":\"csp_AiNewMuOuGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"AiNewDuoDuo\",\"name\":\"💓多多┃4K💓\",\"type\":3,\"api\":\"csp_AiNewDuoDuoGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"AiNewJuTou\",\"name\":\"💓剧透┃4K💓\",\"type\":3,\"api\":\"csp_AiNewJuTouGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"AiNewLibvio\",\"name\":\"💓立播┃4K💓\",\"type\":3,\"api\":\"csp_AiNewLibvioGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"WexAiWenCai\",\"name\":\"💥文才┃秒播💥\",\"type\":3,\"api\":\"csp_WexAiWenCaiGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"config\",\"name\":\"🐲配置｜中心\",\"type\":3,\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1117/18/45678ed1358a44f98727c98d82eca819.jpg;md5;b18f7557c71aadb6940634372f8be59a\",\"api\":\"csp_Config\",\"searchable\":0},{\"key\":\"csp_wogg1\",\"name\":\"🐲玩偶｜4K弹幕\",\"type\":3,\"changeable\":\"0\",\"api\":\"csp_Duopan\",\"filterable\":1,\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1117/18/45678ed1358a44f98727c98d82eca819.jpg;md5;b18f7557c71aadb6940634372f8be59a\",\"ext\":{\"site_urls\":[\"https://woog.nxog.eu.org\",\"https://ogwo.nxog.eu.org\",\"https://woog.nxog.fun\",\"https://woog.430520.xyz\",\"https://ogk0.nxog.eu.org\"],\"url_key\":\"wogg1\",\"threadinfo\":{\"chunksize\":477,\"threads\":16}}},{\"key\":\"夸快夸快\",\"name\":\"❤八零｜4K弹幕\",\"type\":3,\"api\":\"csp_PanWebShare\",\"searchable\":1,\"quickSearch\":1,\"filterable\":1,\"changeable\":1,\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/d095937888fa4f15887302c42bb4d0c4.png;md5;e46c1929e35b2d71a2156fdc5f720ec9\",\"ext\":{\"site\":[\"https://ogkk.nxog.eu.org\",\"https://ogk0.nxog.eu.org\",\"https://ogkk.nxog.fun\",\"https://ogkk.430520.xyz\",\"https://ogwo.nxog.eu.org\"]}},{\"key\":\"热播影视\",\"name\":\"💡热播｜影视\",\"type\":3,\"api\":\"csp_AppRJ\",\"searchable\":1,\"quickSearch\":1,\"filterable\":0,\"ext\":{\"url\":\"http://v.rbotv.cn\"},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"农民影视\",\"name\":\"💡农民｜影视\",\"type\":3,\"api\":\"csp_Wwys\",\"ext\":\"https://vip.wwgz.cn:5200\",\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"三六零\",\"name\":\"💡三六｜视频\",\"type\":3,\"api\":\"csp_SP360\",\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"骚火影视\",\"name\":\"💡骚火｜影视\",\"type\":3,\"api\":\"csp_SaoHuo\",\"playerType\":2,\"ext\":\"https://shdy5.us\",\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"金牌影视\",\"name\":\"💡金牌｜影视\",\"type\":3,\"api\":\"csp_Jpys\",\"ext\":\"https://m.sizhengxt.com,https://m.jiabaide.cn\",\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"瓜子1影视\",\"name\":\"💡瓜子｜影视\",\"type\":3,\"api\":\"csp_Gz360\",\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"移动\",\"name\":\"💡移动｜影视\",\"type\":3,\"api\":\"csp_Yidong4K\",\"searchable\":1,\"quickSearch\":1,\"filterable\":1,\"timeout\":60,\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"柠檬\",\"name\":\"💡柠檬｜影视\",\"type\":3,\"api\":\"csp_Nmvod\",\"playerType\":2,\"jar\":\"https://ncstatic.clewm.net/rsrc/2025/0915/15/e210975c2c794cbc8bb1839b54ac213e.png;md5;939FFBC2941A28CA533F2653FA4B449E\",\"ext\":\"7lj763gg402i7942503g839jg74h8h88highi40799jh6i6k454419l0l5184k0g549h0kg2i01i838i2h42g891lgg1\"},{\"key\":\"一起影视\",\"name\":\"💡一起┃影视\",\"type\":3,\"api\":\"csp_AppYQK\",\"searchable\":1,\"quickSearch\":1,\"filterable\":0,\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"咕噜\",\"name\":\"💡咕噜┃影视\",\"type\":3,\"api\":\"csp_Gulu\",\"searchable\":1,\"quickSearch\":1,\"filterable\":1,\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"布布\",\"name\":\"💡布布┃影视\",\"type\":3,\"api\":\"csp_YunDuo\",\"searchable\":1,\"quickSearch\":1,\"filterable\":1,\"ext\":{\"host\":\"https://323433ssdfd.top\",\"finger\":\"WF-2c064bc5b3400788f31b848849bc3a60f835423ba2dfe69d7ea93974c216e4f2\",\"aid\":\"com.web.player\",\"sk\":\"WEB-50a8e9c84a1dc05669a692ded99a2dac46527229e607a7be15db88dbc59059d1\",\"client\":\"8f3d2a1c7b6e5d4c9a0b1f2e3d4c5b6a\",\"sign\":\"ddtvf65f3a83d6d9ad6f\"},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"球类\",\"name\":\"⚽️球类┃合集\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/球类合集.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"球星\",\"name\":\"⚽️球星┃合集\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/球星合集.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"push_agent\",\"name\":\"📢手机｜推送\",\"type\":3,\"api\":\"csp_Push\",\"searchable\":0,\"filterable\":0,\"changeable\":0,\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"py_012\",\"name\":\"[影]1234影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_012.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_013\",\"name\":\"[影]37电影网\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_013.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_014\",\"name\":\"[影]4K影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_014.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_016\",\"name\":\"[影]55影院\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_016.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_017\",\"name\":\"[影]6080影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_017.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_018\",\"name\":\"[影]6080新视觉\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_018.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_019\",\"name\":\"[影]66大片网\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_019.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_020\",\"name\":\"[影]808影院\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_020.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_021\",\"name\":\"[影]CNFLIX\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_021.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_022\",\"name\":\"[影]E佬苹果\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_022.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_023\",\"name\":\"[影]FoFo影院\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_023.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_024\",\"name\":\"[影]LIBVIO\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_024.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_026\",\"name\":\"[影]ZIP0影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_026.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_029\",\"name\":\"[影]pomo\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_029.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_030\",\"name\":\"[影]vidhub\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_030.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_031\",\"name\":\"[影]一席\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_031.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_032\",\"name\":\"[影]一起刷\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_032.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_033\",\"name\":\"[影]一起影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_033.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_034\",\"name\":\"[影]云朵视频\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_034.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_036\",\"name\":\"[影]优酷\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_036.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_037\",\"name\":\"[影]低端影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_037.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_040\",\"name\":\"[影]兔岛影院\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_040.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_042\",\"name\":\"[影]八戒影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_042.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_043\",\"name\":\"[影]共青春\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_043.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_044\",\"name\":\"[影]农民影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_044.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_045\",\"name\":\"[影]初见影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_045.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_047\",\"name\":\"[影]剧集网\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_047.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_048\",\"name\":\"[影]努努影院\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_048.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_049\",\"name\":\"[影]华数TV\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_049.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_054\",\"name\":\"[影]周六影库\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_054.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_055\",\"name\":\"[影]咕噜\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_055.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_057\",\"name\":\"[影]咸鱼影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_057.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_058\",\"name\":\"[影]嗷呜\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_058.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_059\",\"name\":\"[影]嘀嗒影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_059.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_061\",\"name\":\"[影]多多影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_061.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_062\",\"name\":\"[影]多瑙影院\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_062.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_067\",\"name\":\"[影]奇点影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_067.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_068\",\"name\":\"[影]威视TV\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_068.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_070\",\"name\":\"[影]小苹果\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_070.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_071\",\"name\":\"[影]小鸡暴走\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_071.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_072\",\"name\":\"[影]山水影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_072.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_170\",\"name\":\"[短]28短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_170.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_171\",\"name\":\"[短]55短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_171.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_173\",\"name\":\"[短]全能短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_173.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_174\",\"name\":\"[短]喜福短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_174.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_175\",\"name\":\"[短]在线短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_175.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_176\",\"name\":\"[短]开心短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_176.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_177\",\"name\":\"[短]悟圣短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_177.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_179\",\"name\":\"[短]映刻短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_179.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_180\",\"name\":\"[短]果果短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_180.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_181\",\"name\":\"[短]樱桃短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_181.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_182\",\"name\":\"[短]毒舌短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_182.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_183\",\"name\":\"[短]河马剧场\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_183.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_154\",\"name\":\"[漫]MiFun动漫\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_154.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_155\",\"name\":\"[漫]共和国动漫\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_155.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_156\",\"name\":\"[漫]动漫巴士\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_156.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_157\",\"name\":\"[漫]哈密瓜\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_157.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_194\",\"name\":\"[音]DJ呦呦\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_194.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_195\",\"name\":\"[音]DJ哟哟\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_195.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_196\",\"name\":\"[音]千千音乐\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_196.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_197\",\"name\":\"[音]影子音乐\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_197.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_005\",\"name\":\"[书]275听书\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_005.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_007\",\"name\":\"[书]喜马拉雅\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_007.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_008\",\"name\":\"[书]悦听\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_008.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_167\",\"name\":\"[直]央视网\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_167.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_163\",\"name\":\"[瑟]星梦Asmr\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_163.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_025\",\"name\":\"[影]VS影院\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_025.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_313\",\"name\":\"[影]木偶4K网盘\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_313.py\",\"searchable\":1,\"quickSearch\":1,\"ext\":\"{\\\"quarkck\\\": \\\"\\\"}\"},{\"key\":\"py_314\",\"name\":\"[Emby]天の\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_314.py\",\"searchable\":1,\"quickSearch\":1,\"ext\":\"{\\\"server\\\": \\\"https://emby.bangumi.ca:443\\\", \\\"username\\\": \\\"www392194001\\\", \\\"password\\\": \\\"\\\", \\\"proxy\\\": \\\"\\\"}\"}]}";
const FALLBACK_UPDATED = "2026-12-07 15:40 (北京时间)";
const LOGO_B64 = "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";

function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(16);
}
const LOGO_VER = hashStr(String(LOGO_B64.length) + LOGO_B64.slice(-3000));
const LOGO_URL = 'https://cfg.m2027.icu/logo.png?v=' + LOGO_VER;

function logoBytes() {
  const bin = atob(LOGO_B64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function stampLogo(text, ver) {
  try {
    const u = 'https://cfg.m2027.icu/logo.png?v=' + (ver || LOGO_VER);
    const d = JSON.parse(text);
    if (d && typeof d === 'object' && d.logo !== u) {
      d.logo = u;
      return JSON.stringify(d);
    }
    return text;
  } catch (e) { return text; }
}

function trimJars(text) {
  try {
    const d = JSON.parse(text);
    if (!d || !Array.isArray(d.sites)) return text;
    // 通用单 jar 模式：站点全部从顶层通用包加载，禁止后台附加站再带 jar
    if (String(d.spider || '').indexOf('jar_universal') >= 0) {
      for (const s of d.sites) {
        if (!s) continue;
        // 控制中心单独用欧歌官方 Config 包，其余站点仍走通用单 jar
        if (s.key === 'config' && s.jar) continue;
        if (/^bili_(wx|new)_/.test(String(s.key || '')) && s.jar) continue;
        if (/^csp_Bili/.test(String(s.api || '')) && s.jar) continue;
        // 瓜子秒播/体育单独使用哥哥 12-17 的 Guard jar，其余站点仍走通用单 jar
        if (/^(ge_)?WexAiGuaZi$/.test(String(s.key || '')) || s.key === 'ge_SportAiGuaZi') continue;
        // 咕噜4K/苹果2K/闪电网盘需要 easy12.18 包内的新版实现，保留其独立 jar
        if (String(s.jar || '').indexOf('452e5b902b0aad2f45d393db56a6d4d2') >= 0) continue;
        // 原盘/秒播/体育等 Guard 站点改用 12-18 新守卫包，保留其独立 jar
        if (String(s.jar || '').indexOf('7fc76759d759b57c3b88278243182e6a') >= 0) continue;
        delete s.jar;
      }
      return JSON.stringify(d);
    }
    const D095 = 'https://ncstatic-file.clewm.net/rsrc/2026/1122/22/d095937888fa4f15887302c42bb4d0c4.png;md5;e46c1929e35b2d71a2156fdc5f720ec9';
    const allow = ['d095937888fa4f15887302c42bb4d0c4', 'jar_a7a.jpg', '45678ed1358a44f98727c98d82eca819', 'e210975c2c794cbc8bb1839b54ac213e', 'd972360452f7c9599f9d5a2f4fa6471f', '48781e447d9b36b1c2987524bcb4fabd', 'd9a7b9f8074eb7fac55ac64a5f045227', '322eb74e7c0bb9d768e690f13ece6af1'];
    for (const s of d.sites) {
      if (!s || !s.jar) continue;
      // 顶层守护已加载同一个包，站点级重复挂载不再下发，避免电视端重复加载
      if (d.spider && String(s.jar) === String(d.spider)) { delete s.jar; continue; }
      // 2062 与 d095 是同一套类，统一改用现成的 d095，省一个包
      if (String(s.jar).indexOf('2062a4fae276455781c8fecdc35bb5c1') >= 0) { s.jar = D095; continue; }
      // 自建仓库 pkg/ 下的 jar 已做哈希校验，全部保留，避免改名后误裁导致站点空白
      if (String(s.jar).indexOf('https://cfg.m2027.icu/gh/mytv2026/ysc-config/main/pkg/') === 0) continue;
      if (!allow.some((x) => String(s.jar).indexOf(x) >= 0)) delete s.jar;
    }
    return JSON.stringify(d);
  } catch (e) { return text; }
}

async function logoVer(env) {
  try {
    const v = await env.CFGLOG.get('logo_ver');
    if (v) return v;
  } catch (e) {}
  return LOGO_VER;
}

function b64Bytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}


function devName(ua, req) {
  const h = (req.headers.get('x-device-model') || req.headers.get('x-device') || '').trim();
  if (h) return h.slice(0, 40);
  if (!ua) return '';
  let m = ua.match(/;\s*([A-Za-z0-9 _\-\.\(\),+\/]{2,40}?)\s+Build\//);
  if (m) return m[1].trim().slice(0, 40);
  m = ua.match(/\(Linux;\s*(?:U;\s*)?Android[^;]*;\s*([^;)]{2,40})\)/);
  if (m) return m[1].trim().slice(0, 40);
  if (/okhttp|tvbox|影视仓|exoplayer|dalvik/i.test(ua)) return '播放器';
  return '';
}

const DEV_SKIP = [];
// 巡检机固定出口 IP：只跳过设备数占用，不放通整段，也不绕过卡密校验。
const DEV_SKIP_IPS = ['182.92.61.197'];
// 旧电视卡已作废，不再做别名回退，避免后续部署把旧卡复活。
const CARD_ALIAS = {};
function ipSegKey(ip) {
  if (!ip) return '';
  if (ip.indexOf('.') >= 0) return ip.split('.').slice(0, 2).join('.');
  return ip.split(':').slice(0, 3).join(':');
}
function ipLockKey(ip) {
  if (!ip) return '';
  const s = String(ip).trim().toLowerCase();
  if (s.indexOf('.') >= 0) return s;
  let parts = s.split('::');
  let head = parts[0] ? parts[0].split(':') : [];
  let tail = parts.length > 1 && parts[1] ? parts[1].split(':') : [];
  if (parts.length > 1) {
    const fill = 8 - head.length - tail.length;
    if (fill > 0) head = head.concat(new Array(fill).fill('0'));
    head = head.concat(tail);
  }
  return head.slice(0, 4).map((x) => { const n = parseInt(x || '0', 16); return isNaN(n) ? '0' : n.toString(16); }).join(':');
}

/* ================= 防扫描 / 防探测加固 ================= */
const SCAN_UA_RE = /(?:curl\/|wget\/|python(?:-requests|-urllib)?\/|python-requests|go-http-client|java\/|libwww-perl|scrapy|httpie|postmanruntime|insomnia|masscan|nmap|nikto|sqlmap|acunetix|nessus|openvas|wpscan|dirbuster|gobuster|ffuf|feroxbuster|nuclei|xray|whatweb|zgrab|shodan|censys|internetmeasurement|l9scan|winhttp|powershell|node-fetch|undici)/i;
const SCAN_PATH_RE = /^\/(?:\.(?:env|git|aws|ssh|svn|hg|DS_Store|htaccess|htpasswd)|wp-(?:admin|login\.php|content|includes)|xmlrpc\.php|phpmyadmin|pma(?:\/|$)|admin\.php|config\.(?:json|php|yml|yaml|bak)|backup(?:\.|s|$)|db\.sql|dump\.sql|phpinfo\.php|cgi-bin|vendor\/phpunit|actuator|server-status|server-info|console|manager\/html|jenkins|druid|solr|owa|autodiscover|ecp|_ignition|telescope|horizon|phpunit|composer\.(?:json|lock)|package\.json|yarn\.lock|docker-compose|Dockerfile|\.well-known\/security\.txt|robots\.txt|favicon\.ico|sitemap\.xml|graphql|api\/graphql|swagger|openapi|v2\/api-docs|debug|trace)(?:\/|\.|$)/i;

function guardCstNow() {
  return new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 19).replace('T', ' ');
}
function guardDecoy(status) {
  if (status === 404) {
    return new Response('Not Found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store, max-age=0' } });
  }
  const html = '<!doctype html><html><head><meta charset="utf-8"><title>503 Service Temporarily Unavailable</title></head><body><center><h1>503 Service Temporarily Unavailable</h1></center><hr><center>nginx</center></body></html>';
  return new Response(html, { status: 503, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store, max-age=0', 'retry-after': '120' } });
}
function xwCleanM3uText(text) {
  const lines = String(text || '').replace(/\r\n?/g, '\n').split('\n');
  const drop = new Uint8Array(lines.length);
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].startsWith('#EXTINF')) continue;
    let j = i + 1, ok = false;
    while (j < lines.length && !lines[j].startsWith('#EXTINF')) {
      const t = lines[j].trim();
      if (t && t[0] !== '#' && /^[a-zA-Z][a-zA-Z0-9+.\-]*:\/\//.test(t)) { ok = true; break; }
      j++;
    }
    if (!ok) drop[i] = 1;
  }
  let removed = 0;
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    if (drop[i]) { removed++; continue; }
    out.push(lines[i]);
  }
  return { text: out.join('\n'), removed };
}
function ghNormalizeCT(rest, ct) {
  const p = String(rest || '').split('?')[0].toLowerCase();
  if (/\.(m3u8?|txt|py|md|csv|yml|yaml)$/i.test(p)) return 'text/plain; charset=utf-8';
  if (/\.json$/i.test(p)) return 'application/json; charset=utf-8';
  if (/\.html?$/i.test(p)) return 'text/html; charset=utf-8';
  if (/\.js$/i.test(p)) return 'application/javascript; charset=utf-8';
  if (/\.css$/i.test(p)) return 'text/css; charset=utf-8';
  if (/\.xml$/i.test(p)) return 'application/xml; charset=utf-8';
  return ct || 'application/octet-stream';
}
async function ghFetchRace(urls, noCache) {
  if (!urls || !urls.length) return null;
  return new Promise((resolve) => {
    let left = urls.length;
    let done = false;
    const ctrls = [];
    let timer = null;
    const finish = (v) => {
      if (done) return;
      done = true;
      if (timer) clearTimeout(timer);
      for (const c of ctrls) { try { c.abort(); } catch (e) {} }
      resolve(v);
    };
    timer = setTimeout(() => finish(null), 6500);
    for (const u of urls) {
      const ac = new AbortController();
      ctrls.push(ac);
      const opts = noCache ? {
        headers: { 'user-agent': 'ysc-config-worker', 'cache-control': 'no-cache' },
        cf: { cacheTtl: 0 },
        signal: ac.signal
      } : {
        headers: { 'user-agent': 'ysc-config-worker' },
        cf: { cacheTtl: 86400, cacheEverything: true },
        signal: ac.signal
      };
      fetch(u, opts).then(async (r) => {
        if (done) return;
        if (!r.ok) {
          left--;
          if (!left) finish(null);
          return;
        }
        const ab = await r.arrayBuffer();
        if (done) return;
        if (!ab.byteLength) {
          left--;
          if (!left) finish(null);
          return;
        }
        finish({ url: u, ab, ct: r.headers.get('content-type') || '' });
      }).catch(() => {
        if (done) return;
        left--;
        if (!left) finish(null);
      });
    }
  });
}
async function ghFetchSequential(urls, noCache) {
  for (const u of (urls || [])) {
    try {
      const r = await fetch(u, noCache ? {
        headers: { 'user-agent': 'ysc-config-worker', 'cache-control': 'no-cache' },
        cf: { cacheTtl: 0 },
        signal: AbortSignal.timeout(5000)
      } : {
        headers: { 'user-agent': 'ysc-config-worker' },
        cf: { cacheTtl: 86400, cacheEverything: true },
        signal: AbortSignal.timeout(5000)
      });
      if (!r.ok) continue;
      const ab = await r.arrayBuffer();
      if (ab.byteLength) return { url: u, ab, ct: r.headers.get('content-type') || '' };
    } catch (e) {}
  }
  return null;
}
async function guardAdminAuthed(request, env) {
  try { return await adminAuthOk(request, env); } catch (e) { return false; }
}
async function guardLog(env, ctx, request, type, detail) {
  const ip = String(request.headers.get('cf-connecting-ip') || '').trim();
  const dk = 'guardlog:' + type + ':' + (ip || 'noip');
  try {
    if (env && env.CFGLOG) {
      if (await env.CFGLOG.get(dk)) return false;
      await env.CFGLOG.put(dk, '1', { expirationTtl: 600 });
    }
  } catch (e) {}
  try {
    if (env && env.DB) {
      const p = env.DB.prepare('INSERT INTO logs(t,ip,ua,type,detail,at) VALUES(?,?,?,?,?,?)')
        .bind(guardCstNow(), ip, String(request.headers.get('user-agent') || '').slice(0, 200), type, String(detail || '').slice(0, 200), Date.now())
        .run().catch(() => {});
      if (ctx && ctx.waitUntil) ctx.waitUntil(p); else await p;
    }
  } catch (e) {}
  return true;
}
async function guardRequest(request, env, ctx, url) {
  const path = url.pathname;
  const ua = request.headers.get('user-agent') || '';
  const ip = String(request.headers.get('cf-connecting-ip') || '').trim();
  if (path === '/admin2' || path.startsWith('/admin2/')) return guardDecoy(404);
  const adminPath = path === '/admin' || path.startsWith('/admin/');
  const adminOk = adminPath && await guardAdminAuthed(request, env);
  if (!adminOk && ip && env && env.CFGLOG) {
    try {
      if (await env.CFGLOG.get('ban_ip:' + ip)) {
        await guardLog(env, ctx, request, '黑名单', request.method + ' ' + path);
        return guardDecoy(403);
      }
    } catch (e) {}
  }
  if (adminOk) return null;
  if (SCAN_PATH_RE.test(path)) {
    await guardLog(env, ctx, request, '扫描探测', request.method + ' ' + path);
    return guardDecoy(404);
  }
  if (SCAN_UA_RE.test(ua) && path !== '/health' && path !== '/autoheal/status') {
    await guardLog(env, ctx, request, '脚本UA', ua.slice(0, 100) + ' ' + path);
    return guardDecoy(503);
  }
  if (adminPath && ip && env && env.CFGLOG) {
    try {
      const k = 'adm_probe:' + ip;
      const n = parseInt((await env.CFGLOG.get(k)) || '0', 10) || 0;
      if (n >= 30) {
        await guardLog(env, ctx, request, '后台探测', request.method + ' ' + path);
        return guardDecoy(404);
      }
      await env.CFGLOG.put(k, String(n + 1), { expirationTtl: 600 });
    } catch (e) {}
  }
  return null;
}

async function cardGate(env, request, url) {
  // 卡密模式：没卡 / 卡不对 / 卡失效 → 拦住
  let mode = 'card';
  try { const r = await env.DB.prepare("SELECT v FROM meta WHERE k = 'mode'").first(); if (r && r.v) mode = r.v; } catch (e) {}
  if (mode !== 'card') return null;

  const code = String(url.searchParams.get('t') || url.searchParams.get('code') || '').trim().toUpperCase();
  const failIp = String(request.headers.get('cf-connecting-ip') || '').trim();
  const deny = async (txt, err) => {
    if (err && failIp && env && env.CFGLOG) {
      try {
        const k = 'cfg_fail:' + failIp;
        const n = parseInt((await env.CFGLOG.get(k)) || '0', 10) || 0;
        if (n >= 25) return guardDecoy(503);
        await env.CFGLOG.put(k, String(n + 1), { expirationTtl: 900 });
        if (n === 0) guardLog(env, null, request, '验卡', txt + ' / ' + url.pathname).catch(() => {});
      } catch (e) {}
    }
    return new Response(err ? JSON.stringify({ status: 'error', error: err, msg: txt }) : txt, {
      status: err ? 403 : 503,
      headers: { 'content-type': err ? 'application/json; charset=utf-8' : 'text/plain; charset=utf-8', 'cache-control': 'no-store' }
    });
  };
  if (!code) return deny('未带卡密，请用带卡地址打开', 'token_rejected');
  let lookupCode = code;
  let row = null;
  try { row = await env.DB.prepare('SELECT data FROM cards WHERE code = ?').bind(code).first(); } catch (e) {}
  if (!row && CARD_ALIAS[code]) {
    lookupCode = CARD_ALIAS[code];
    try { row = await env.DB.prepare('SELECT data FROM cards WHERE code = ?').bind(lookupCode).first(); } catch (e) {}
  }
  if (!row) return deny('卡号不存在，或已经失效', 'token_rejected');
  let card;
  try { card = JSON.parse(row.data); } catch (e) { return deny('卡号数据坏了', 'token_rejected'); }
  if (card.tv) return deny('这是电视卡密，不能打开配置', 'token_rejected');
  if (card.on === false) {
    if (String(card.lockWhy || '').indexOf('设备超限') >= 0) return deny('设备已停用，请联系管理员', 'token_rejected');
    return deny('这张卡已经作废', 'token_rejected');
  }
  if (card.ban) return deny('这张卡被拉黑了', 'token_rejected');
  if (card.exp && card.exp < Date.now()) return deny('这张卡到期了，续一张吧', 'token_expired');

  try {
    const ua = request.headers.get('user-agent') || '';
    const ip = request.headers.get('cf-connecting-ip') || '';
    const dev = devName(ua, request);
    const segKey = ipSegKey(ip);
    const maxDev = Number(card.maxDev || 4);
    const robot = /curl|wget|python|ysc-config-worker|headless|postman|scrapy|httpie|fiddler|charles|mitmproxy|httpcanary|reqable|insomnia/i.test(ua);
    if (robot) return deny('请用播放器打开', 'token_rejected');
    const skipDev = DEV_SKIP.indexOf(segKey) >= 0 || DEV_SKIP_IPS.indexOf(ip) >= 0;
    if (card.lockIp) {
      const lk = ipLockKey(ip);
      if (lk && segKey && !skipDev) {
        if (card.lockKey && card.lockKey !== lk) {
          // 只认首次绑定的 1 个 IP，其他 IP 访问时记入「设备被拉黑」供后台查看
          card.ips = [card.lockKey];
          try {
            card.blockIps = Array.isArray(card.blockIps) ? card.blockIps : [];
            const now = Date.now();
            const at = card.blockIps.findIndex((x) => x && (x.lk === lk || x.ip === ip));
            const old = at >= 0 ? card.blockIps[at] : null;
            if (!old || now - Number(old.t || 0) > 60000) {
              if (at >= 0) card.blockIps.splice(at, 1);
              const hit = { ip: ip || lk, lk: lk, t: now, n: (old && old.n ? old.n : 0) + 1 };
              if (dev) hit.dev = dev;
              card.blockIps.unshift(hit);
              card.blockIps = card.blockIps.slice(0, 20);
              await env.DB.prepare('UPDATE cards SET data = ? WHERE code = ?').bind(JSON.stringify(card), lookupCode).run();
            }
          } catch (e) {}
          return deny('这个设备已拉黑，请联系管理员', 'token_rejected');
        }
        if (!card.lockKey) card.lockKey = lk;
        card.ips = [card.lockKey];
      }
    } else if (maxDev > 0 && segKey && !skipDev) {
      card.ips = Array.isArray(card.ips) ? card.ips : [];
      if (card.ips.indexOf(segKey) < 0) {
        if (card.ips.length >= maxDev) {
          // 只拒绝这台新设备，不把整张卡锁死，避免陌生 IP 恶意占满把你自己的盒子也锁掉
          return deny('设备数已满，请联系管理员', 'token_rejected');
        }
        card.ips.push(segKey);
      }
    }
    card.uses = (card.uses || 0) + 1;
    card.lastAt = Date.now();
    card.lastIp = ip;
    card.lastUa = ua.slice(0, 200);
    if (dev && dev !== '播放器') card.dev = dev;
    else if (!card.dev) card.dev = '播放器';
    if (ip) card.bindIp = card.bindIp || ip;
    const seg = segKey;
    card.seen = card.seen || [];
    if (seg && !card.seen.some((x) => x.k === seg)) { card.seen.push({ k: seg, t: Date.now() }); card.seen = card.seen.slice(-6); }
    await env.DB.prepare('UPDATE cards SET data = ? WHERE code = ?').bind(JSON.stringify(card), lookupCode).run();
  } catch (e) {}
  return null;
}



/* ================= 巷尾烟花卡密授权 ================= */
function xwJson(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store, max-age=0', 'access-control-allow-origin': '*' }
  });
}
function xwCode(v) { return String(v || '').trim().toUpperCase().replace(/\s+/g, ''); }
function xwToken() {
  const b = new Uint8Array(24);
  crypto.getRandomValues(b);
  let out = '';
  for (let i = 0; i < b.length; i++) out += b[i].toString(16).padStart(2, '0');
  return out;
}
// 内存限流：不写 KV，避免每个请求 put 把免费额度打满；单 isolate 生效，限流失败直接放行
const xwRlMem = new Map();
function xwRateLimited(bucket, ip, max, windowMs) {
  if (!ip) return false;
  const now = Date.now();
  const key = bucket + ':' + ip;
  const cur = xwRlMem.get(key);
  if (!cur || now >= cur.reset) {
    xwRlMem.set(key, { n: 1, reset: now + windowMs });
    if (xwRlMem.size > 10000) {
      for (const [k, v] of xwRlMem) {
        if (now >= v.reset) xwRlMem.delete(k);
      }
    }
    return false;
  }
  if (cur.n >= max) return true;
  cur.n++;
  return false;
}
const XW_CMD_TTL = 3600 * 1000;
async function xwMetaPut(env, key, value) {
  if (!env || !env.DB) return false;
  try {
    await env.DB.prepare('INSERT INTO meta(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').bind(key, String(value)).run();
    return true;
  } catch (e) { return false; }
}
async function xwMetaGet(env, key) {
  if (!env || !env.DB) return '';
  try {
    const row = await env.DB.prepare('SELECT v FROM meta WHERE k = ?').bind(key).first();
    return (row && row.v != null) ? String(row.v) : '';
  } catch (e) { return ''; }
}
async function xwMetaJson(env, key) {
  const t = await xwMetaGet(env, key);
  if (!t) return null;
  try { return JSON.parse(t); } catch (e) { return null; }
}
function xwFreshCmd(cmd, now) {
  if (!cmd || typeof cmd !== 'object' || !cmd.id) return null;
  const ts = Number(cmd.ts) || 0;
  if (!ts || (now - ts) > XW_CMD_TTL) return null;
  return cmd;
}
let xwrIdxCache = null;
let xwrIdxAt = 0;
async function xwrIndexTouch(env, box, record, now) {
  if (!env || !env.CFGLOG) return;
  if (!xwrIdxCache || Date.now() - xwrIdxAt > 30000) {
    try { xwrIdxCache = JSON.parse((await env.CFGLOG.get('xwr:index')) || '{}') || {}; } catch (e) { xwrIdxCache = {}; }
    xwrIdxAt = Date.now();
  }
  const old = xwrIdxCache[box];
  if (old && old.name === record.name && old.model === record.model && old.appVersion === record.appVersion) return;
  xwrIdxCache[box] = { box, name: record.name, model: record.model, appVersion: record.appVersion, android: record.android, ts: now };
  try { await env.CFGLOG.put('xwr:index', JSON.stringify(xwrIdxCache), { expirationTtl: 604800 }); } catch (e) {}
}
async function xwRemoteRoute(request, env, url) {
  const out = (obj, status) => new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'access-control-allow-origin': '*' }
  });
  if (request.method === 'OPTIONS') return out({ ok: true });
  try {
    if (!env || !env.CFGLOG) return out({ ok: false, error: 'storage_not_bound' }, 500);
    const xip = String(request.headers.get('cf-connecting-ip') || '').trim();
    if (xip && xwRateLimited('remote', xip, 600, 300000)) return out({ ok: false, error: 'rate_limited' }, 429);
    const path = url.pathname;
    const q = url.searchParams;
    const key = String(q.get('key') || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 24);
    const kvGet = async (k) => {
      try { return (await env.CFGLOG.get(k)) || ''; } catch (e) { return ''; }
    };
    const readJson = async (k) => {
      const t = await kvGet(k);
      if (!t) return null;
      try { return JSON.parse(t); } catch (e) { return null; }
    };
    const readState = async (box) => {
      const kv = await readJson('xwr:state:' + box);
      const d1 = await xwMetaJson(env, 'xw_state:' + box);
      if (!kv) return d1;
      if (!d1) return kv;
      return (Number(d1.ts) || 0) >= (Number(kv.ts) || 0) ? d1 : kv;
    };
    const readCmd = async (box) => {
      const now = Date.now();
      const kv = xwFreshCmd(await readJson('xwr:cmd:' + box), now);
      const d1 = xwFreshCmd(await xwMetaJson(env, 'xw_cmd:' + box), now);
      if (!kv) return d1;
      if (!d1) return kv;
      return (Number(d1.ts) || 0) >= (Number(kv.ts) || 0) ? d1 : kv;
    };
    const readDiagRec = async (box) => {
      const kv = await readJson('xwr:diag:' + box);
      const d1 = await xwMetaJson(env, 'xw_diag:' + box);
      if (!kv) return d1;
      if (!d1) return kv;
      return (Number(d1.ts) || 0) >= (Number(kv.ts) || 0) ? d1 : kv;
    };
    const clearCmd = async (box, id) => {
      if (!box || !id) return;
      const cur = await readCmd(box);
      if (!cur || String(cur.id || '') !== String(id)) return;
      try { await env.DB.prepare('DELETE FROM meta WHERE k = ?').bind('xw_cmd:' + box).run(); } catch (e) {}
      try { await env.CFGLOG.delete('xwr:cmd:' + box); } catch (e) {}
    };
    const readDiag = async (box) => {
      const r = await readDiagRec(box);
      if (!r) return true;
      if (r.enabled === false || Number(r.enabled) === 0) return false;
      const e = String(r.enabled == null ? '' : r.enabled).toLowerCase();
      if (e === '0' || e === 'false' || e === 'off' || e === 'no') return false;
      return true;
    };
    const writeDiag = async (box, enabled) => {
      const rec = { enabled: !!enabled, ts: Date.now() };
      let saved = await xwMetaPut(env, 'xw_diag:' + box, JSON.stringify(rec));
      try {
        await env.CFGLOG.put('xwr:diag:' + box, JSON.stringify(rec));
        saved = true;
      } catch (e) {}
      return saved ? rec : null;
    };
    if (path === '/api/xw/remote/setkey') {
      if (request.method !== 'POST') return out({ ok: false, error: 'method_not_allowed' }, 405);
      const cur = await kvGet('xwr:listkey');
      if (cur) return out({ ok: false, error: 'already_set' }, 403);
      let b = {};
      try { b = (await request.json()) || {}; } catch (e) {}
      const nk = String(b.key || '').trim();
      if (nk.length < 16) return out({ ok: false, error: 'key_too_short' }, 400);
      try {
        await env.CFGLOG.put('xwr:listkey', nk);
      } catch (e) {
        return out({ ok: false, error: 'storage_unavailable', msg: '存储暂时不可用，请稍后重试' }, 503);
      }
      return out({ ok: true });
    }
    if (path === '/api/xw/remote/list') {
      const stored = await kvGet('xwr:listkey');
      const given = String(q.get('k') || '').trim();
      if (!stored || !given || given !== stored) return out({ ok: false, error: 'forbidden' }, 403);
      let idx = {};
      try { idx = JSON.parse((await kvGet('xwr:index')) || '{}') || {}; } catch (e) { idx = {}; }
      try {
        const rows = (await env.DB.prepare("SELECT k, v FROM meta WHERE k LIKE 'xw_state:%'").all()).results || [];
        for (const row of rows) {
          try {
            const r = JSON.parse(row.v || '');
            if (!r || !r.box) continue;
            const item = { box: String(r.box), name: r.name || '', model: r.model || '', appVersion: r.appVersion || '', android: r.android || '', ts: Number(r.ts) || 0 };
            const prev = idx[item.box];
            if (!prev || item.ts > (Number(prev.ts) || 0)) idx[item.box] = item;
          } catch (e) {}
        }
      } catch (e) {}
      const items = Object.keys(idx).map(k => idx[k]).filter(Boolean).sort((a, b) => (b.ts || 0) - (a.ts || 0)).slice(0, 50);
      return out({ ok: true, count: items.length, items });
    }
    if (path === '/api/xw/remote/status') {
      if (!key) return out({ ok: false, error: 'key_required' }, 400);
      const st = await readState(key);
      if (!st) return out({ ok: false, error: 'not_found' }, 404);
      const cmd = await readCmd(key);
      const diag = await readDiag(key);
      return out({ ok: true, state: st, cmd: cmd || null, diag, diagEnabled: diag });
    }
    if (path === '/api/xw/remote/diag') {
      if (!key) return out({ ok: false, error: 'key_required' }, 400);
      const cur = await readDiag(key);
      let want = null;
      if (q.get('enabled') != null) {
        const v = String(q.get('enabled') || '').trim().toLowerCase();
        want = !(v === '0' || v === 'false' || v === 'off' || v === 'no');
      }
      if (request.method === 'POST') {
        let b = {};
        try { b = (await request.json()) || {}; } catch (e) {}
        if (b.enabled != null) {
          if (typeof b.enabled === 'boolean') want = b.enabled;
          else {
            const v = String(b.enabled).trim().toLowerCase();
            want = !(v === '0' || v === 'false' || v === 'off' || v === 'no');
          }
        }
      }
      if (want === null) return out({ ok: true, key, diag: cur, enabled: cur, diagEnabled: cur });
      const rec = await writeDiag(key, want);
      if (!rec) return out({ ok: false, error: 'storage_unavailable' }, 503);
      return out({ ok: true, key, diag: !!want, enabled: !!want, diagEnabled: !!want, ts: rec.ts });
    }
    if (path === '/api/xw/remote/cmd') {
      if (request.method !== 'POST') return out({ ok: false, error: 'method_not_allowed' }, 405);
      if (!key) return out({ ok: false, error: 'key_required' }, 400);
      const st = await readState(key);
      if (!st) return out({ ok: false, error: 'device_not_found' }, 404);
      let b = {};
      try { b = (await request.json()) || {}; } catch (e) {}
      const action = String(b.action || '').trim().toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 32);
      if (!action) return out({ ok: false, error: 'action_required' }, 400);
      const arg = String(b.arg == null ? '' : b.arg).slice(0, 200);
      const id = String(b.id || '').trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24) || (Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
      const cmd = { id, action, arg, ts: Date.now() };
      const cmdJson = JSON.stringify(cmd);
      let saved = await xwMetaPut(env, 'xw_cmd:' + key, cmdJson);
      if (!saved) {
        try {
          await env.CFGLOG.put('xwr:cmd:' + key, cmdJson, { expirationTtl: 3600 });
          saved = true;
        } catch (e) {}
      }
      if (!saved) return out({ ok: false, error: 'storage_unavailable', msg: '命令保存暂时不可用，请稍后重试' }, 503);
      return out({ ok: true, id, cmd });
    }
    if (path === '/api/xw/remote/report') {
      if (request.method !== 'POST') return out({ ok: false, error: 'method_not_allowed' }, 405);
      const cl = Number(request.headers.get('content-length') || 0);
      if (cl > 24576) return out({ ok: false, error: 'too_large' }, 413);
      let b = null;
      try { b = await request.json(); } catch (e) { return out({ ok: false, error: 'bad_json' }, 400); }
      if (!b || typeof b !== 'object') return out({ ok: false, error: 'bad_body' }, 400);
      const box = String(b.box || b.key || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 24);
      if (!box) return out({ ok: false, error: 'box_required' }, 400);
      const now = Date.now();
      const diagOn = await readDiag(box);
      if (diagOn) {
        const st = (b.state && typeof b.state === 'object') ? b.state : {};
        const record = {
          box,
          deviceId: String(b.deviceId || '').slice(0, 96),
          name: String(b.name || '').slice(0, 80),
          model: String(b.model || '').slice(0, 80),
          android: String(b.android || '').slice(0, 30),
          appVersion: String(b.appVersion || '').slice(0, 30),
          state: st,
          ts: now
        };
        try { await xwrIndexTouch(env, box, record, now); } catch (e) {}
        let saved = await xwMetaPut(env, 'xw_state:' + box, JSON.stringify(record));
        if (!saved) {
          try { await env.CFGLOG.put('xwr:state:' + box, JSON.stringify(record), { expirationTtl: 172800 }); } catch (e) {}
        }
      } else {
        try {
          await xwMetaPut(env, 'xw_hb:' + box, JSON.stringify({ ts: now, appVersion: String(b.appVersion || '').slice(0, 30) }));
        } catch (e) {}
      }
      const cmd = await readCmd(box);
      const ack = String(b.ack || '');
      if (cmd && cmd.id && ack && cmd.id === ack) await clearCmd(box, ack);
      return out({ ok: true, box, cmd: (cmd && cmd.id && cmd.id !== ack) ? cmd : null, diag: diagOn, diagEnabled: diagOn });
    }
    return out({ ok: false, error: 'not_found' }, 404);
  } catch (e) {
    return out({ ok: false, error: 'server_error' }, 500);
  }
}

async function xwLicenseRoute(request, env, url) {
  try {
    const xip = String(request.headers.get('cf-connecting-ip') || '').trim();
    if (xip && xwRateLimited('license', xip, 120, 300000)) return xwJson({ ok: false, error: 'rate_limited', msg: '访问过于频繁，请稍后再试' }, 429);
    let input = {};
    if (request.method === 'POST') {
      const txt = await request.text();
      if (txt) { try { input = JSON.parse(txt); } catch (e) {} }
    }
    const q = url.searchParams;
    const body = (input && typeof input === 'object') ? input : {};
    const action = url.pathname.endsWith('/check') ? 'check' : 'activate';
    const code = xwCode(body.code || body.t || q.get('code') || q.get('t'));
    const deviceId = String(body.deviceId || q.get('deviceId') || '').trim().slice(0, 96);
    const deviceName = String(body.deviceName || q.get('deviceName') || '').trim().slice(0, 60);
    const deviceCode = String(body.deviceCode || q.get('deviceCode') || '').trim().toUpperCase().slice(0, 16);
    const token = String(body.token || q.get('token') || '').trim();
    const deny = (error, msg, status) => xwJson({ ok: false, error, msg }, status || 403);
    if (!code) return deny('code_required', '请输入卡密');
    if (!deviceId) return deny('device_required', '设备信息异常，请重试');
    let row = null;
    try { row = await env.DB.prepare('SELECT data FROM cards WHERE code = ?').bind(code).first(); } catch (e) {}
    if (!row) return deny('token_rejected', '卡密不存在，请检查后重试');
    let card = null;
    try { card = JSON.parse(row.data); } catch (e) {}
    if (!card) return deny('token_rejected', '卡密数据异常，请联系管理员');
    if (!card.tv) return deny('not_tv_card', '这不是电视卡密，请使用电视卡密激活');
    if (card.ban) return deny('card_banned', '这张卡已停用，请联系管理员');
    if (card.on === false) return deny('card_disabled', '这张卡已作废，请联系管理员');
    const now = Date.now();
    const cardExp = Number(card.exp) > 0 ? Number(card.exp) : 0;
    if (cardExp && cardExp < now) return deny('token_expired', '这张卡已到期，请联系管理员');
    card.xwDevs = Array.isArray(card.xwDevs) ? card.xwDevs.filter(x => x && x.id) : [];
    if (card.deviceCode && String(card.deviceCode).toUpperCase() !== deviceCode) {
      return deny('wrong_device', '这张电视卡密不属于这台电视，请核对设备码');
    }
    const maxDev = 1;
    if (action === 'check') {
      const dev = card.xwDevs.find(x => x.id === deviceId);
      if (!dev || !dev.token || !token || dev.token !== token) return deny('token_rejected', '授权已失效，请重新输入卡密');
      dev.last = now;
      if (deviceName) dev.name = deviceName;
      if (deviceCode) dev.code = deviceCode;
      await env.DB.prepare('UPDATE cards SET data = ? WHERE code = ?').bind(JSON.stringify(card), code).run();
      return xwJson({ ok: true, token: dev.token, exp: cardExp, label: card.label || card.note || '', note: card.note || '', maxDev, serverTime: now });
    }
    let dev = card.xwDevs.find(x => x.id === deviceId);
    if (!dev) {
      if (card.xwDevs.length >= maxDev) return deny('device_limit', '这张卡已绑定其他电视，换电视请使用新的电视卡密');
      dev = { id: deviceId, code: deviceCode || '', name: deviceName || '未知设备', token: xwToken(), t: now, last: now };
      card.xwDevs.push(dev);
    } else {
      if (deviceName) dev.name = deviceName;
      if (deviceCode) dev.code = deviceCode;
      dev.last = now;
      if (!dev.token) dev.token = xwToken();
    }
    await env.DB.prepare('UPDATE cards SET data = ? WHERE code = ?').bind(JSON.stringify(card), code).run();
    return xwJson({ ok: true, token: dev.token, exp: cardExp, label: card.label || card.note || '', note: card.note || '', maxDev, serverTime: now });
  } catch (e) {
    return xwJson({ ok: false, error: 'server_error', msg: '服务器繁忙，请稍后重试' }, 500);
  }
}

/* ================= 通用 KV 缓存工具 ================= */
const CFG_TTL = 300;       // 配置缓存 5 分钟
const LM3U_TTL = 21600;    // 直播列表缓存 6 小时

async function kvRead(env, key) {
  try {
    if (!env || !env.CFGLOG) return { ok: false, value: '' };
    return { ok: true, value: (await env.CFGLOG.get(key)) || '' };
  } catch (e) {
    return { ok: false, value: '' };
  }
}

function cfgUpdated(body) {
  try {
    const m = String(JSON.parse(body).updateTime || '').match(/\d{4}-\d{2}-\d{2} \d{2}:\d{2}/);
    return m ? m[0] + ' (北京时间)' : '';
  } catch (e) { return ''; }
}

function cfgOk(body) {
  try {
    const d = JSON.parse(body);
    return !!(d && Array.isArray(d.sites) && d.sites.length > 10);
  } catch (e) { return false; }
}

function m3uOk(body) {
  return typeof body === 'string' && body.length > 1000 && body.indexOf('#EXTM3U') === 0 && body.indexOf('#EXTINF') > 0;
}

function cfgResponse(body, source, stale) {
  const headers = {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store, max-age=0',
    'access-control-allow-origin': '*',
    'x-config-source': source,
    'x-config-cache': 'swr16'
  };
  const up = cfgUpdated(body);
  if (up) headers['x-config-updated'] = up;
  if (stale) headers['x-config-stale'] = '1';
  return new Response(body, { headers });
}

const CFG_KEY_PREFIX = 'cfg_gz11:';
const CFG_STALE_PREFIX = 'cfg_stale_gz11:';
const CFG_CACHE_PREFIX = 'cfg_v16_';
const CFG_LAST_PREFIX = 'cfg_last4_';

async function resolveCfgSource(env, code) {
  let c = null;
  if (code) {
    try {
      const cl = String((await env.CFGLOG.get('cardline_' + code)) || '').trim().toLowerCase();
      if (/^[a-z0-9_-]{1,40}$/.test(cl)) {
        const lv = await env.CFGLOG.get('line_' + cl);
        if (lv && cfgOk(lv)) c = { text: lv, source: 'line:' + cl };
      }
    } catch (e) {}
  }
  if (!c) c = await loadConfig(env);
  if (c.source === 'fallback') c = await loadConfig(env);
  return c;
}

async function buildCfgBody(env, c, ccNow) {
  let exactBody = '';
  try {
    const ej = JSON.parse(c.text);
    if (ej && ej.repoExact === true) { delete ej.repoExact; exactBody = JSON.stringify(ej); }
  } catch (e) {}
  let body;
  if (exactBody) {
    // 标记 repoExact 的配置按仓库原文下发，不叠加 D1 附加站、不改站名/顺序/logo
    body = exactBody;
  } else {
    try {
      body = trimJars(await stampDates(env, stampLogo(await mergeExtras(env, c.text), await logoVer(env))));
    } catch (e) {
      body = c.text;
    }
    body = body.replace(/https:\/\/raw\.githubusercontent\.com\//g, 'https://cfg.m2027.icu/gh/');
    body = body.replace(/https:\/\/cfg\.m2027\.icu\/img(?![a-z0-9_\-])/gi, 'https://img27.icu');
    try {
      const o = JSON.parse(body);
      if (Array.isArray(o.lives)) {
        const norm = (u) => String(u || '').replace(/^https?:\/\/raw\.githubusercontent\.com\//i, 'https://cfg.m2027.icu/gh/').replace(/\s+$/, '').toLowerCase();
        const seen = new Set();
        const out = [];
        for (const l of o.lives) {
          if (!l || !l.url) continue;
          const k = norm(l.url);
          if (seen.has(k)) continue;
          seen.add(k); out.push(l);
        }
        if (out.length !== o.lives.length) { o.lives = out; body = JSON.stringify(o); }
      }
    } catch (e) {}
  }
  try {
    if (ccNow) {
      const cr = await env.DB.prepare('SELECT data FROM cards WHERE code = ?').bind(ccNow).first();
      if (cr) {
        const cc = JSON.parse(cr.data);
        if (cc && (cc.cfgName || (Array.isArray(cc.siteFilter) && cc.siteFilter.length))) {
          const o = JSON.parse(body);
          if (cc.cfgName) o.name = String(cc.cfgName).slice(0, 40);
          if (Array.isArray(cc.siteFilter) && cc.siteFilter.length) {
            const allow = {};
            for (const k of cc.siteFilter) allow[k] = 1;
            const before = (o.sites || []).length;
            o.sites = (o.sites || []).filter((x) => x && allow[x.key]);
            o.siteFilterApplied = before + '->' + o.sites.length;
          }
          if (cc.siteOverrides && typeof cc.siteOverrides === 'object') {
            for (const x of (o.sites || [])) {
              const ov = cc.siteOverrides[x.key];
              if (ov && typeof ov === 'object') Object.assign(x, ov);
            }
          }
          body = JSON.stringify(o);
        }
      }
    }
  } catch (e) {}
  body = await injectPrivateCookies(env, body);
  let updated = FALLBACK_UPDATED;
  try {
    const j = JSON.parse(body);
    const m = String(j.updateTime || '').match(/\d{4}-\d{2}-\d{2} \d{2}:\d{2}/);
    if (m) updated = m[0] + ' (北京时间)';
  } catch (e) {}
  return { body, updated };
}

async function putCfgCache(env, code, body, updated, source) {
  if (!code) return;
  const writes = [];
  if (env && env.CFGLOG) {
    writes.push(env.CFGLOG.put(CFG_KEY_PREFIX + code, body, { expirationTtl: CFG_TTL }).catch(() => {}));
    writes.push(env.CFGLOG.put(CFG_STALE_PREFIX + code, body).catch(() => {}));
  }
  try {
    writes.push(caches.default.put(new Request('https://cfg.m2027.icu/__' + CFG_CACHE_PREFIX + code), new Response(body, {
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'public, max-age=60',
        'access-control-allow-origin': '*',
        'x-config-source': source || 'repo',
        'x-config-updated': updated || FALLBACK_UPDATED
      }
    })));
    writes.push(caches.default.put(new Request('https://cfg.m2027.icu/__' + CFG_LAST_PREFIX + code), new Response(body, {
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'public, max-age=604800',
        'access-control-allow-origin': '*'
      }
    })));
  } catch (e) {}
  if (writes.length) await Promise.allSettled(writes);
}

async function refreshCfgCache(env, code) {
  if (!code) return;
  const lockKey = 'cfg_refresh_lock:' + code;
  try {
    if (env && env.CFGLOG) {
      if (await env.CFGLOG.get(lockKey)) return;
      await env.CFGLOG.put(lockKey, '1', { expirationTtl: 60 });
    }
  } catch (e) {}
  try {
    const c = await resolveCfgSource(env, code);
    if (!c || c.source === 'fallback') return;
    const built = await buildCfgBody(env, c, code);
    await putCfgCache(env, code, built.body, built.updated, c.source);
    try { await selfHeal(c.text, env); } catch (e) {}
  } catch (e) {
  } finally {
    try { if (env && env.CFGLOG) await env.CFGLOG.delete(lockKey); } catch (e) {}
  }
}

function robotReject() {
  return new Response(JSON.stringify({ status: 'error', error: 'token_rejected', msg: '请用播放器打开' }), {
    status: 403,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });
}

/* ================= py 脚本 KV 存储 ================= */
const PY_TTL = 2592000; // 30 天
const PY_PLACEHOLDER = '# script temporarily unavailable\n';
const PY_MIRRORS = [
  (n) => `https://cdn.jsdelivr.net/gh/mytv2026/ysc-config@main/py/${n}`,
  (n) => `https://ghfast.top/https://raw.githubusercontent.com/mytv2026/ysc-config/main/py/${n}`,
  (n) => `https://raw.githubusercontent.com/mytv2026/ysc-config/main/py/${n}`
];

function pyOk(t) {
  if (typeof t !== 'string') return false;
  const v = t.trim();
  if (!v) return false;
  if (v === PY_PLACEHOLDER.trim()) return false;
  if (v.indexOf('# script temporarily unavailable') === 0) return false;
  if (/^<!doctype|^<html|^\s*\{\s*["']?error|^404:|^Couldn't find/i.test(v)) return false;
  return true;
}

async function pyKvGet(env, key) {
  try { return (env && env.CFGLOG) ? ((await env.CFGLOG.get(key)) || '') : ''; } catch (e) { return ''; }
}

async function pyFetch(name) {
  const safe = encodeURIComponent(name);
  for (const mk of PY_MIRRORS) {
    const u = mk(safe);
    try {
      const r = await fetch(u, {
        headers: { 'user-agent': 'ysc-config-worker', 'accept': 'text/plain,*/*' },
        cf: { cacheTtl: 60, cacheEverything: true },
        signal: AbortSignal.timeout(2500)
      });
      if (!r.ok) continue;
      const t = await r.text();
      if (pyOk(t)) return t;
    } catch (e) {}
  }
  return '';
}

async function pyPut(env, name, body) {
  if (!env || !env.CFGLOG || !pyOk(body)) return false;
  const jobs = [];
  const cur = await kvRead(env, 'py:' + name);
  if (!cur.ok || cur.value !== body) {
    jobs.push(env.CFGLOG.put('py:' + name, body, { expirationTtl: PY_TTL }).catch(() => {}));
  }
  if (name === 'mino.py') {
    const m = await kvRead(env, 'py_mino');
    if (!m.ok || m.value !== body) {
      jobs.push(env.CFGLOG.put('py_mino', body, { expirationTtl: PY_TTL }).catch(() => {}));
    }
  }
  if (jobs.length) await Promise.allSettled(jobs);
  return true;
}

function collectPyNames(text) {
  const names = new Set();
  const add = (v) => {
    const re = /(?:^|[/\\])([A-Za-z0-9_.-]+\.py)(?=$|[?#"'\s<>])/g;
    let m;
    while ((m = re.exec(String(v)))) names.add(m[1]);
  };
  const walk = (v) => {
    if (typeof v === 'string') add(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  try { walk(JSON.parse(text)); } catch (e) {
    const re = /([A-Za-z0-9_.-]+\.py)/g;
    let m; while ((m = re.exec(String(text)))) names.add(m[1]);
  }
  return [...names];
}

async function warmPyScripts(env) {
  if (!env || !env.CFGLOG) return { total: 0, ok: 0 };
  let text = '';
  try { text = (await loadConfig()).text || ''; } catch (e) {}
  const names = collectPyNames(text);
  let ok = 0;
  for (let i = 0; i < names.length; i += 6) {
    await Promise.allSettled(names.slice(i, i + 6).map(async (name) => {
      try {
        const body = await pyFetch(name);
        if (body && await pyPut(env, name, body)) ok++;
      } catch (e) {}
    }));
  }
  return { total: names.length, ok };
}

async function loadConfig(env) {
  try {
    const h = { 'user-agent': 'ysc-config-worker', 'accept': 'application/vnd.github+json' };
    if (env && env.GH_TOKEN) h['authorization'] = 'Bearer ' + env.GH_TOKEN;
    const r = await fetch('https://api.github.com/repos/mytv2026/ysc-config/contents/doubao.json?ref=main&t=' + Date.now(), {
      headers: h,
      signal: AbortSignal.timeout(9000)
    });
    if (r.ok) {
      const j = await r.json();
      if (j && j.content) {
        const bin = atob(String(j.content).replace(/\s+/g, ''));
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        const t = new TextDecoder().decode(bytes);
        if (t.length > 1000 && t.indexOf('"sites"') > 0) return { text: t, source: 'github' };
      }
    }
  } catch (e) {}
  for (const u of MIRRORS) {
    try {
      const uu = u + (u.indexOf('?') >= 0 ? '&' : '?') + 'v=' + Math.floor(Date.now() / 60000);
      const r = await fetch(uu, {
        headers: { 'user-agent': 'ysc-config-worker' },
        cf: { cacheTtl: 60, cacheEverything: true },
        signal: AbortSignal.timeout(9000)
      });
      if (r.ok) {
        const t = await r.text();
        if (t.length > 1000 && t.indexOf('"sites"') > 0) {
          const source = u === REMOTE ? 'github' : 'mirror:' + new URL(u).host;
          return { text: t, source };
        }
      }
    } catch (e) {}
  }
  return { text: FALLBACK, source: 'fallback' };
}

async function loadLite() {
  for (const u of LITE_MIRRORS) {
    try {
      const r = await fetch(u, {
        headers: { 'user-agent': 'ysc-config-worker' },
        cf: { cacheTtl: 60, cacheEverything: true },
        signal: AbortSignal.timeout(9000)
      });
      if (r.ok) {
        const t = await r.text();
        if (t.length > 1000 && t.indexOf('"sites"') > 0) return t;
      }
    } catch (e) {}
  }
  return '';
}

async function loadTest(file) {
  const u = 'https://raw.githubusercontent.com/mytv2026/ysc-config/main/' + (file || 'doubao_test.json');
  try {
    const r = await fetch(u, {
      headers: { 'user-agent': 'ysc-config-worker' },
      cf: { cacheTtl: 30, cacheEverything: true },
      signal: AbortSignal.timeout(9000)
    });
    if (r.ok) {
      const t = await r.text();
      if (t.length > 1000 && t.indexOf('"sites"') > 0) return t;
    }
  } catch (e) {}
  return '';
}


async function selfHeal(text, env) {
  try {
    if (!env || !env.GH_TOKEN) return;
    const m = String((JSON.parse(text) || {}).updateTime || '').match(/(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})/);
    if (!m) return;
    const ageH = (Date.now() - Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4] - 8, +m[5])) / 3600000;
    if (ageH <= 12) return;
    const cache = caches.default;
    const key = new Request('https://cfg.m2027.icu/__heal_guard');
    if (await cache.match(key)) return;
    await fetch('https://api.github.com/repos/mytv2026/ysc-config/actions/workflows/sync.yml/dispatches', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + env.GH_TOKEN, 'Accept': 'application/vnd.github+json', 'User-Agent': 'ysc-config-worker', 'Content-Type': 'application/json' },
      body: JSON.stringify({ ref: 'main' })
    });
    await cache.put(key, new Response('1', { headers: { 'Cache-Control': 'max-age=21600' } }));
  } catch (e) {}
}


async function dispatchAutoheal(env) {
  if (!env || !env.GH_TOKEN) return false;
  try {
    const r = await fetch('https://api.github.com/repos/mytv2026/ysc-config/actions/workflows/site-autoheal.yml/dispatches', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + env.GH_TOKEN,
        'Accept': 'application/vnd.github+json',
        'User-Agent': 'ysc-autoheal',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ref: 'main' }),
      signal: AbortSignal.timeout(15000)
    });
    return r.ok;
  } catch (e) { return false; }
}


async function dispatchSync(env) {
  if (!env || !env.GH_TOKEN) return false;
  try {
    const r = await fetch('https://api.github.com/repos/mytv2026/ysc-config/actions/workflows/sync.yml/dispatches', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + env.GH_TOKEN,
        'Accept': 'application/vnd.github+json',
        'User-Agent': 'ysc-cron',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ref: 'main' }),
      signal: AbortSignal.timeout(15000)
    });
    return r.ok;
  } catch (e) { return false; }
}


/* ================= 91电视 直播源 ================= */
const md5hex91 = (function () {
  
  /**
   * Add integers, wrapping at 2^32.
   * This uses 16-bit operations internally to work around bugs in interpreters.
   *
   * @param {number} x First integer
   * @param {number} y Second integer
   * @returns {number} Sum
   */
  function safeAdd(x, y) {
    var lsw = (x & 0xffff) + (y & 0xffff)
    var msw = (x >> 16) + (y >> 16) + (lsw >> 16)
    return (msw << 16) | (lsw & 0xffff)
  }
  /**
   * Bitwise rotate a 32-bit number to the left.
   *
   * @param {number} num 32-bit number
   * @param {number} cnt Rotation count
   * @returns {number} Rotated number
   */
  function bitRotateLeft(num, cnt) {
    return (num << cnt) | (num >>> (32 - cnt))
  }
  /**
   * Basic operation the algorithm uses.
   *
   * @param {number} q q
   * @param {number} a a
   * @param {number} b b
   * @param {number} x x
   * @param {number} s s
   * @param {number} t t
   * @returns {number} Result
   */
  function md5cmn(q, a, b, x, s, t) {
    return safeAdd(bitRotateLeft(safeAdd(safeAdd(a, q), safeAdd(x, t)), s), b)
  }
  /**
   * Basic operation the algorithm uses.
   *
   * @param {number} a a
   * @param {number} b b
   * @param {number} c c
   * @param {number} d d
   * @param {number} x x
   * @param {number} s s
   * @param {number} t t
   * @returns {number} Result
   */
  function md5ff(a, b, c, d, x, s, t) {
    return md5cmn((b & c) | (~b & d), a, b, x, s, t)
  }
  /**
   * Basic operation the algorithm uses.
   *
   * @param {number} a a
   * @param {number} b b
   * @param {number} c c
   * @param {number} d d
   * @param {number} x x
   * @param {number} s s
   * @param {number} t t
   * @returns {number} Result
   */
  function md5gg(a, b, c, d, x, s, t) {
    return md5cmn((b & d) | (c & ~d), a, b, x, s, t)
  }
  /**
   * Basic operation the algorithm uses.
   *
   * @param {number} a a
   * @param {number} b b
   * @param {number} c c
   * @param {number} d d
   * @param {number} x x
   * @param {number} s s
   * @param {number} t t
   * @returns {number} Result
   */
  function md5hh(a, b, c, d, x, s, t) {
    return md5cmn(b ^ c ^ d, a, b, x, s, t)
  }
  /**
   * Basic operation the algorithm uses.
   *
   * @param {number} a a
   * @param {number} b b
   * @param {number} c c
   * @param {number} d d
   * @param {number} x x
   * @param {number} s s
   * @param {number} t t
   * @returns {number} Result
   */
  function md5ii(a, b, c, d, x, s, t) {
    return md5cmn(c ^ (b | ~d), a, b, x, s, t)
  }
  /**
   * Calculate the MD5 of an array of little-endian words, and a bit length.
   *
   * @param {Array} x Array of little-endian words
   * @param {number} len Bit length
   * @returns {Array<number>} MD5 Array
   */
  function binlMD5(x, len) {
    /* append padding */
    x[len >> 5] |= 0x80 << len % 32
    x[(((len + 64) >>> 9) << 4) + 14] = len
    var i
    var olda
    var oldb
    var oldc
    var oldd
    var a = 1732584193
    var b = -271733879
    var c = -1732584194
    var d = 271733878
    for (i = 0; i < x.length; i += 16) {
      olda = a
      oldb = b
      oldc = c
      oldd = d
      a = md5ff(a, b, c, d, x[i], 7, -680876936)
      d = md5ff(d, a, b, c, x[i + 1], 12, -389564586)
      c = md5ff(c, d, a, b, x[i + 2], 17, 606105819)
      b = md5ff(b, c, d, a, x[i + 3], 22, -1044525330)
      a = md5ff(a, b, c, d, x[i + 4], 7, -176418897)
      d = md5ff(d, a, b, c, x[i + 5], 12, 1200080426)
      c = md5ff(c, d, a, b, x[i + 6], 17, -1473231341)
      b = md5ff(b, c, d, a, x[i + 7], 22, -45705983)
      a = md5ff(a, b, c, d, x[i + 8], 7, 1770035416)
      d = md5ff(d, a, b, c, x[i + 9], 12, -1958414417)
      c = md5ff(c, d, a, b, x[i + 10], 17, -42063)
      b = md5ff(b, c, d, a, x[i + 11], 22, -1990404162)
      a = md5ff(a, b, c, d, x[i + 12], 7, 1804603682)
      d = md5ff(d, a, b, c, x[i + 13], 12, -40341101)
      c = md5ff(c, d, a, b, x[i + 14], 17, -1502002290)
      b = md5ff(b, c, d, a, x[i + 15], 22, 1236535329)
      a = md5gg(a, b, c, d, x[i + 1], 5, -165796510)
      d = md5gg(d, a, b, c, x[i + 6], 9, -1069501632)
      c = md5gg(c, d, a, b, x[i + 11], 14, 643717713)
      b = md5gg(b, c, d, a, x[i], 20, -373897302)
      a = md5gg(a, b, c, d, x[i + 5], 5, -701558691)
      d = md5gg(d, a, b, c, x[i + 10], 9, 38016083)
      c = md5gg(c, d, a, b, x[i + 15], 14, -660478335)
      b = md5gg(b, c, d, a, x[i + 4], 20, -405537848)
      a = md5gg(a, b, c, d, x[i + 9], 5, 568446438)
      d = md5gg(d, a, b, c, x[i + 14], 9, -1019803690)
      c = md5gg(c, d, a, b, x[i + 3], 14, -187363961)
      b = md5gg(b, c, d, a, x[i + 8], 20, 1163531501)
      a = md5gg(a, b, c, d, x[i + 13], 5, -1444681467)
      d = md5gg(d, a, b, c, x[i + 2], 9, -51403784)
      c = md5gg(c, d, a, b, x[i + 7], 14, 1735328473)
      b = md5gg(b, c, d, a, x[i + 12], 20, -1926607734)
      a = md5hh(a, b, c, d, x[i + 5], 4, -378558)
      d = md5hh(d, a, b, c, x[i + 8], 11, -2022574463)
      c = md5hh(c, d, a, b, x[i + 11], 16, 1839030562)
      b = md5hh(b, c, d, a, x[i + 14], 23, -35309556)
      a = md5hh(a, b, c, d, x[i + 1], 4, -1530992060)
      d = md5hh(d, a, b, c, x[i + 4], 11, 1272893353)
      c = md5hh(c, d, a, b, x[i + 7], 16, -155497632)
      b = md5hh(b, c, d, a, x[i + 10], 23, -1094730640)
      a = md5hh(a, b, c, d, x[i + 13], 4, 681279174)
      d = md5hh(d, a, b, c, x[i], 11, -358537222)
      c = md5hh(c, d, a, b, x[i + 3], 16, -722521979)
      b = md5hh(b, c, d, a, x[i + 6], 23, 76029189)
      a = md5hh(a, b, c, d, x[i + 9], 4, -640364487)
      d = md5hh(d, a, b, c, x[i + 12], 11, -421815835)
      c = md5hh(c, d, a, b, x[i + 15], 16, 530742520)
      b = md5hh(b, c, d, a, x[i + 2], 23, -995338651)
      a = md5ii(a, b, c, d, x[i], 6, -198630844)
      d = md5ii(d, a, b, c, x[i + 7], 10, 1126891415)
      c = md5ii(c, d, a, b, x[i + 14], 15, -1416354905)
      b = md5ii(b, c, d, a, x[i + 5], 21, -57434055)
      a = md5ii(a, b, c, d, x[i + 12], 6, 1700485571)
      d = md5ii(d, a, b, c, x[i + 3], 10, -1894986606)
      c = md5ii(c, d, a, b, x[i + 10], 15, -1051523)
      b = md5ii(b, c, d, a, x[i + 1], 21, -2054922799)
      a = md5ii(a, b, c, d, x[i + 8], 6, 1873313359)
      d = md5ii(d, a, b, c, x[i + 15], 10, -30611744)
      c = md5ii(c, d, a, b, x[i + 6], 15, -1560198380)
      b = md5ii(b, c, d, a, x[i + 13], 21, 1309151649)
      a = md5ii(a, b, c, d, x[i + 4], 6, -145523070)
      d = md5ii(d, a, b, c, x[i + 11], 10, -1120210379)
      c = md5ii(c, d, a, b, x[i + 2], 15, 718787259)
      b = md5ii(b, c, d, a, x[i + 9], 21, -343485551)
      a = safeAdd(a, olda)
      b = safeAdd(b, oldb)
      c = safeAdd(c, oldc)
      d = safeAdd(d, oldd)
    }
    return [a, b, c, d]
  }
  /**
   * Convert an array of little-endian words to a string
   *
   * @param {Array<number>} input MD5 Array
   * @returns {string} MD5 string
   */
  function binl2rstr(input) {
    var i
    var output = ''
    var length32 = input.length * 32
    for (i = 0; i < length32; i += 8) {
      output += String.fromCharCode((input[i >> 5] >>> i % 32) & 0xff)
    }
    return output
  }
  /**
   * Convert a raw string to an array of little-endian words
   * Characters >255 have their high-byte silently ignored.
   *
   * @param {string} input Raw input string
   * @returns {Array<number>} Array of little-endian words
   */
  function rstr2binl(input) {
    var i
    var output = []
    output[(input.length >> 2) - 1] = undefined
    for (i = 0; i < output.length; i += 1) {
      output[i] = 0
    }
    var length8 = input.length * 8
    for (i = 0; i < length8; i += 8) {
      output[i >> 5] |= (input.charCodeAt(i / 8) & 0xff) << i % 32
    }
    return output
  }
  /**
   * Calculate the MD5 of a raw string
   *
   * @param {string} s Input string
   * @returns {string} Raw MD5 string
   */
  function rstrMD5(s) {
    return binl2rstr(binlMD5(rstr2binl(s), s.length * 8))
  }
  /**
   * Calculates the HMAC-MD5 of a key and some data (raw strings)
   *
   * @param {string} key HMAC key
   * @param {string} data Raw input string
   * @returns {string} Raw MD5 string
   */
  function rstrHMACMD5(key, data) {
    var i
    var bkey = rstr2binl(key)
    var ipad = []
    var opad = []
    var hash
    ipad[15] = opad[15] = undefined
    if (bkey.length > 16) {
      bkey = binlMD5(bkey, key.length * 8)
    }
    for (i = 0; i < 16; i += 1) {
      ipad[i] = bkey[i] ^ 0x36363636
      opad[i] = bkey[i] ^ 0x5c5c5c5c
    }
    hash = binlMD5(ipad.concat(rstr2binl(data)), 512 + data.length * 8)
    return binl2rstr(binlMD5(opad.concat(hash), 512 + 128))
  }
  /**
   * Convert a raw string to a hex string
   *
   * @param {string} input Raw input string
   * @returns {string} Hex encoded string
   */
  function rstr2hex(input) {
    var hexTab = '0123456789abcdef'
    var output = ''
    var x
    var i
    for (i = 0; i < input.length; i += 1) {
      x = input.charCodeAt(i)
      output += hexTab.charAt((x >>> 4) & 0x0f) + hexTab.charAt(x & 0x0f)
    }
    return output
  }
  /**
   * Encode a string as UTF-8
   *
   * @param {string} input Input string
   * @returns {string} UTF8 string
   */
  function str2rstrUTF8(input) {
    return unescape(encodeURIComponent(input))
  }
  /**
   * Encodes input string as raw MD5 string
   *
   * @param {string} s Input string
   * @returns {string} Raw MD5 string
   */
  function rawMD5(s) {
    return rstrMD5(str2rstrUTF8(s))
  }
  /**
   * Encodes input string as Hex encoded string
   *
   * @param {string} s Input string
   * @returns {string} Hex encoded string
   */
  function hexMD5(s) {
    return rstr2hex(rawMD5(s))
  }
  /**
   * Calculates the raw HMAC-MD5 for the given key and data
   *
   * @param {string} k HMAC key
   * @param {string} d Input string
   * @returns {string} Raw MD5 string
   */
  function rawHMACMD5(k, d) {
    return rstrHMACMD5(str2rstrUTF8(k), str2rstrUTF8(d))
  }
  /**
   * Calculates the Hex encoded HMAC-MD5 for the given key and data
   *
   * @param {string} k HMAC key
   * @param {string} d Input string
   * @returns {string} Raw MD5 string
   */
  function hexHMACMD5(k, d) {
    return rstr2hex(rawHMACMD5(k, d))
  }
  /**
   * Calculates MD5 value for a given string.
   * If a key is provided, calculates the HMAC-MD5 value.
   * Returns a Hex encoded string unless the raw argument is given.
   *
   * @param {string} string Input string
   * @param {string} [key] HMAC key
   * @param {boolean} [raw] Raw output switch
   * @returns {string} MD5 output
   */
  function md5(string, key, raw) {
    if (!key) {
      if (!raw) {
        return hexMD5(string)
      }
      return rawMD5(string)
    }
    if (!raw) {
      return hexHMACMD5(key, string)
    }
    return rawHMACMD5(key, string)
  }

  return md5
})()

// 91电视直播 -> m3u 直播源（签名实时生成 + 多线探测）
const H91 = 'http://sj.91kds.cn';
const A91 = 'http://sjapi1.91kds.cn';
const APP91 = 'com.jiaoxiang.fangnale', VER91 = '2.3.4', MAC91 = 'fu:ck:92:92:ff';
const APPEND91 = 'ahkajfkahlajjaflfakhfakfbuyaozaigaolefuquqikangbuzhu';
const UA91 = 'Dalvik/2.1.0 (Linux; U; Android 10; TVBox Build/2023)';
const GROUPS91 = ['央视','卫视','高清','4K','影视','体育','动漫','财经','综艺','教育','新闻','纪录','国际','购物'];
const GROUPS91_EXTRA = ['虎牙','网络'];

async function g91(url, ms = 8000, opt = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    const r = await fetch(url, { headers: { 'user-agent': UA91 }, signal: ctrl.signal, cf: { cacheTtl: 10, cacheEverything: true }, ...opt });
    let t = '';
    try { t = await r.text(); } catch (e) {}
    return { status: r.status, type: r.headers.get('content-type') || '', text: t };
  } catch (e) { return { status: 0, type: '', text: '' }; } finally { clearTimeout(timer); }
}
function channelsUrl(cat) { return H91 + '/api/get_channel.php?id=' + encodeURIComponent(cat); }
function sourceUrl(ename) {
  const now = Math.floor(Date.now() / 1000);
  const sign = md5hex91(ename + APP91 + APPEND91 + VER91 + MAC91 + now + '20240918');
  return A91 + '/api/get_source.php?ename=' + encodeURIComponent(ename) + '&app=' + APP91 + '&version=' + VER91 + '&mac=' + encodeURIComponent(MAC91) + '&nwtime=' + now + '&sign=' + sign + '&ev=20240918';
}
function signLine(id, bt) {
  const now = Math.floor(Date.now() / 1000);
  const p = [['app', APP91], ['version', VER91], ['mac', MAC91], ['utk', ''], ['nwtime', String(now)], ['ev', '20250113']];
  let s = id;
  for (const [k, v] of p) s += (k === 'app' ? v + APPEND91 : v);
  const parts = (bt ? ['bt=' + bt] : []).concat(['id=' + id], p.map(([k, v]) => k + '=' + encodeURIComponent(v)), ['sign=' + md5hex91(s)]);
  return parts.join('&');
}
function lineToUrl(raw) {
  let u = String(raw || '').replace(/^kdsvod:\/\//, '');
  if (!/^http/.test(u)) return null;
  let referer = '';
  if (u.indexOf('@@') >= 0) {
    const parts = u.split('@@');
    u = parts[0];
    const m = /referer=([^@&]+)/i.exec(parts.slice(1).join('@@'));
    if (m) referer = m[1];
  }
  if (u.indexOf('pwd=jsdecode') >= 0) {
    const i = u.indexOf('?');
    const base = i < 0 ? u : u.slice(0, i);
    const q = new URLSearchParams(i < 0 ? '' : u.slice(i + 1));
    const id = q.get('id');
    if (!id) return null;
    return base + '?' + signLine(id, q.get('bt'));
  }
  if (referer) return null;
  return u;
}
async function getLines(ename, limit = 18) {
  const r = await g91(sourceUrl(ename));
  if (r.status !== 200 || r.text.indexOf('liveSource') < 0) return [];
  try {
    const d = JSON.parse(r.text);
    const out = [];
    for (const raw of (d.liveSource || [])) { const u = lineToUrl(raw); if (u) out.push(u); if (out.length >= limit) break; }
    return out;
  } catch (e) { return []; }
}
const U91_ENS = [['cctv1hd', 'CCTV-1'], ['cctv2hd', 'CCTV-2'], ['cctv3hd', 'CCTV-3'], ['cctv5hd', 'CCTV-5'], ['cctv5p', 'CCTV-5+'], ['cctv6hd', 'CCTV-6'], ['cctv7hd', 'CCTV-7'], ['cctv8hd', 'CCTV-8'], ['cctv9hd', 'CCTV-9'], ['cctv10hd', 'CCTV-10'], ['cctv11hd', 'CCTV-11'], ['cctv12hd', 'CCTV-12'], ['cctv13hd', 'CCTV-13'], ['cctv14hd', 'CCTV-14'], ['cctv15hd', 'CCTV-15'], ['cctv16hd', 'CCTV-16'], ['cctv17hd', 'CCTV-17'], ['cctv4k', 'CCTV-4K']];
// 91 高清组播转单播列表：央视各台的 udpxy 单播地址（普通 HTTP TS，ExoPlayer 可播）
async function build91udp() {
  const rows = ['#EXTM3U'];
  for (const [en, nm] of U91_ENS) {
    let lines = [];
    try { lines = await getLines(en, 30); } catch (e) { lines = []; }
    const udp = lines.filter((u) => u.indexOf('/udp/') >= 0);
    let i = 0;
    for (const u of udp) {
      rows.push('#EXTINF:-1 tvg-id="' + en + '" tvg-name="' + nm + '" tvg-logo="https://cfg.m2027.icu/logo.png" group-title="91高清组播",' + nm + (i ? ' #' + (i + 1) : ''));
      rows.push(u);
      i++;
    }
  }
  return rows.join('\n') + '\n';
}
async function head91(url, ms = 6000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    const r = await fetch(url, { headers: { 'user-agent': UA91, range: 'bytes=0-2000' }, signal: ctrl.signal });
    let bytes = 0, text = '';
    if (r.body) {
      const reader = r.body.getReader();
      const { value } = await reader.read();
      try { reader.cancel(); } catch (e) {}
      if (value) { bytes = value.length; text = new TextDecoder().decode(value.slice(0, 80)); }
    }
    return { status: r.status, type: r.headers.get('content-type') || '', bytes, text };
  } catch (e) { return { status: 0, type: '', bytes: 0, text: '' }; } finally { clearTimeout(timer); }
}
async function probeStream(u) {
  const a = await g91(u, 6000);
  if (a.status !== 200 || a.text.indexOf('#EXTM3U') !== 0) return false;
  let body = a.text, base = u;
  if (body.indexOf('#EXT-X-STREAM-INF') >= 0) {
    const v = (body.split('\n').find(l => l.trim() && l.charAt(0) !== '#') || '').trim();
    if (!v) return false;
    base = new URL(v, u).href;
    const b = await g91(base, 6000);
    if (b.status !== 200) return false;
    body = b.text;
  }
  const seg = (body.split('\n').find(l => l.trim() && l.charAt(0) !== '#') || '').trim();
  if (!seg) return false;
  const s = await head91(new URL(seg, base).href, 6000);
  return s.status === 200 && (s.bytes > 200 || /mp2t|octet-stream|video/.test(s.type));
}
async function pickLine(ename, cache, force) {
  const key = new Request('https://cfg.m2027.icu/__l91v3/' + encodeURIComponent(ename));
  let ranked = null;
  if (cache) { try { const hit = await cache.match(key); if (hit) ranked = JSON.parse(await hit.text()); } catch (e) {} }
  if (!ranked) {
    const r = await g91(sourceUrl(ename));
    let data = null;
    try { data = JSON.parse(r.text); } catch (e) {}
    const names = (data && data.liveSourceName) || [];
    const raws = (data && data.liveSource) || [];
    const list = [];
    for (let i = 0; i < raws.length; i++) {
      const u = lineToUrl(raws[i]);
      if (!u) continue;
      const nm = names[i] || '';
      let s = 0;
      if (/[?&]bt=/.test(u)) s += 120;
      if (/4000/.test(nm)) s += 60;
      if (!/91kds\.cn/i.test(u)) s += 70;
      if (/\/live2\//.test(u)) s += 55;
      if (/1080p/i.test(nm)) s += 10;
      if (/live1\/(jsbv1|jsbv2a|zbdq\d|dsdq)\.m3u8/i.test(u)) s -= 200;
      if (/\/udp\//.test(u)) s -= 400;
      list.push({ n: nm, u, s });
    }
    list.sort((a, b) => b.s - a.s);
    ranked = list.map(x => ({ n: x.n, u: x.u, s: x.s }));
    if (cache && ranked.length) { try { await cache.put(key, new Response(JSON.stringify(ranked), { headers: { 'cache-control': 'max-age=600' } })); } catch (e) {} }
  }
  if (!ranked || !ranked.length) return '';
  if (force !== null && force !== undefined && ranked[force]) return ranked[force].u;
  const direct = ranked.filter(x => x.s > -300);
  if (direct.length) return direct[0].u;
  return ranked[0].u;
}
// 取单台线路表：按频道名缓存 10 分钟。取数地址带秒级时间戳，CF 自带缓存永远不命中，必须自己缓存
async function sourceJson(env, ename) {
  const key = 'https://ysc-cache.invalid/__l91s/' + encodeURIComponent(ename);
  try {
    const hit = await caches.default.match(new Request(key));
    if (hit) {
      const v = await hit.text();
      if (v.indexOf('liveSource') >= 0) return v;
    }
  } catch (e) {}
  const r = await g91(sourceUrl(ename), 6000);
  const t = (r && r.text) || '';
  if (t.indexOf('liveSource') >= 0) {
    try {
      await caches.default.put(new Request(key), new Response(t, {
        headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=600' }
      }));
    } catch (e) {}
  }
  return t;
}
/* ============ 央视官方取流（央视频接口，实时签名） ============ */
// 央视频取流（纯 Uint8Array，适配 Cloudflare Worker）
const CY_DELTA = 0x9e3779b9;
const CY_TEA_KEY = hex2u8('59b2f7cf725ef43c34fdd7c123411ed3');
const CY_GUARD_KEY = hex2u8('110dbec10c23e7d2e56a1cad6914ef1b');
const CY_XOR = new Uint8Array([0x84,0x2E,0xED,0x08,0xF0,0x66,0xE6,0xEA,0x48,0xB4,0xCA,0xA9,0x91,0xED,0x6F,0xF3]);
const CY_GXOR = new Uint8Array([0xB3,0xC9,0x53,0xA0,0x69,0x13,0xAD,0x4D]);
const B64S = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
const B64C = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';

function hex2u8(h) { const o = new Uint8Array(h.length / 2); for (let i = 0; i < o.length; i++) o[i] = parseInt(h.substr(i * 2, 2), 16); return o; }
function u8cat(...arrs) { let n = 0; for (const a of arrs) n += a.length; const o = new Uint8Array(n); let p = 0; for (const a of arrs) { o.set(a, p); p += a.length; } return o; }
function rd32(b, o) { return ((b[o] << 24) | (b[o+1] << 16) | (b[o+2] << 8) | b[o+3]) >>> 0; }
function wr32(v) { const b = new Uint8Array(4); b[0] = (v >>> 24) & 255; b[1] = (v >>> 16) & 255; b[2] = (v >>> 8) & 255; b[3] = v & 255; return b; }
function wr16(v) { const b = new Uint8Array(2); b[0] = (v >>> 8) & 255; b[1] = v & 255; return b; }
function rbytes(n) { const b = new Uint8Array(n); crypto.getRandomValues(b); return b; }

function cyTeaEnc(data, key) {
  const d = new Uint8Array(8); d.set(data.subarray(0, Math.min(8, data.length)));
  let y = rd32(d, 0), z = rd32(d, 4);
  const k0 = rd32(key,0), k1 = rd32(key,4), k2 = rd32(key,8), k3 = rd32(key,12);
  let s = 0;
  for (let i = 0; i < 16; i++) {
    s = (s + CY_DELTA) >>> 0;
    y = (y + ((((z << 4) >>> 0) + k0) ^ (z + s) ^ ((z >>> 5) + k1))) >>> 0;
    z = (z + ((((y << 4) >>> 0) + k2) ^ (y + s) ^ ((y >>> 5) + k3))) >>> 0;
  }
  return u8cat(wr32(y), wr32(z));
}

function cyCbcEnc(pIn, key) {
  const nLen = pIn.length;
  const padSaltZero = nLen + 1 + 2 + 7;
  let nPad = padSaltZero % 8;
  const src = new Uint8Array(8);
  let np = padSaltZero % 8; if (np) np = 8 - np;
  src[0] = (rbytes(1)[0] & 0xF8) | np;
  let si = 1;
  for (let i = 0; i < np; i++) src[si++] = rbytes(1)[0];
  let ivP = new Uint8Array(8), ivC = new Uint8Array(8);
  const out = [];
  const flush = () => {
    for (let j = 0; j < 8; j++) src[j] ^= ivC[j];
    const tb = cyTeaEnc(src, key);
    for (let j = 0; j < 8; j++) tb[j] ^= ivP[j];
    ivP = src.slice(); ivC = tb.slice();
    out.push(tb);
    si = 0;
  };
  let i = 0;
  while (i < 2) { if (si < 8) { src[si++] = rbytes(1)[0]; i++; } if (si === 8) flush(); }
  let pi = 0, rem = nLen;
  while (rem > 0) { if (si < 8) { src[si++] = pIn[pi++]; rem--; } if (si === 8) flush(); }
  i = 0;
  while (i < 7) { if (si < 8) { src[si++] = 0; i++; } if (si === 8) flush(); }
  if (si > 0) { for (let j = si; j < 8; j++) src[j] = 0; flush(); }
  return u8cat(...out);
}

function cySig(buf) { let s = 0; for (let i = 0; i < buf.length; i++) s = (Math.imul(0x83, s) + (buf[i] & 0xFF)) & 0x7FFFFFFF; return s; }

function b64u8(buf) {
  let o = '';
  for (let i = 0; i < buf.length; i += 3) {
    const b0 = buf[i], b1 = buf[i+1], b2 = buf[i+2];
    o += B64C[b0 >> 2];
    o += B64C[((b0 & 3) << 4) | ((b1 || 0) >> 4)];
    if (i + 1 < buf.length) o += B64C[((b1 & 15) << 2) | ((b2 || 0) >> 6)];
    if (i + 2 < buf.length) o += B64C[b2 & 63];
  }
  return o;
}

function last5(v) { v = String(v); return v.length >= 5 ? v.slice(-5) : ''; }

function cyGuardTime(ts, guid) {
  let body = wr32(ts);
  for (const p of [last5(guid), last5('null'), last5('null'), '-1']) {
    const pb = new TextEncoder().encode(p);
    body = u8cat(body, wr16(pb.length), pb);
  }
  const plain = u8cat(wr16(body.length), body);
  const chk = cySig(plain);
  const enc = u8cat(cyCbcEnc(plain, CY_GUARD_KEY), wr32(chk));
  const x = new Uint8Array(enc.length);
  for (let i = 0; i < enc.length; i++) x[i] = enc[i] ^ CY_GXOR[i & 7];
  return Array.from(x).map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
}

function cyEncryptCkey(data) {
  const chk = cySig(data);
  const enc = u8cat(cyCbcEnc(data, CY_TEA_KEY), wr32(chk));
  const x = new Uint8Array(enc.length);
  for (let i = 0; i < enc.length; i++) x[i] = enc[i] ^ CY_XOR[i & 15];
  return '--01' + b64u8(x);
}

function cyGuid() {
  const r = rbytes(16);
  return Array.from(r).map(b => b.toString(16).padStart(2, '0')).join('');
}

function cyFlowid() {
  const h = () => { const b = rbytes(2); return ((b[0] << 8) | b[1]); };
  const p = [h(), h(), h(), (h() & 0x0fff) | 0x4000, (h() & 0x3fff) | 0x8000, h(), h(), h()];
  const s = p.map(v => v.toString(16).padStart(4, '0').toUpperCase());
  return `${s[0]}${s[1]}-${s[2]}-${s[3]}-${s[4]}-${s[5]}${s[6]}${s[7]}_4330403`;
}

function cyBuildPkt(params) {
  let d = hex2u8('0000004200000004000004d2');
  d = u8cat(d, wr32(params.Platform), wr32(0), wr32(params.Timestamp));
  for (const k of ['Sdtfrom','randFlag','appVer','vid','guid']) {
    const v = new TextEncoder().encode(params[k]);
    d = u8cat(d, wr16(v.length), v);
  }
  d = u8cat(d, wr32(1), wr32(1));
  for (const v of ['2622783A','nil']) { const b = new TextEncoder().encode(v); d = u8cat(d, wr16(b.length), b); }
  { const b = new TextEncoder().encode(params.uuid4); d = u8cat(d, wr16(b.length), b); }
  d = u8cat(d, new Uint8Array([0,3]), new TextEncoder().encode('nil'));
  for (const v of ['v0.1.000','com.cctv.yangshipin.app.iphone','4330403','ex_json_bus','ex_json_vs']) {
    const b = new TextEncoder().encode(v); d = u8cat(d, wr16(b.length), b);
  }
  { const b = new TextEncoder().encode(params.ck_guard_time); d = u8cat(d, wr16(b.length), b); }
  const buf = u8cat(wr16(d.length), d);
  const sig = cySig(buf);
  const out = buf.slice();
  out.set(wr32(sig), 18);
  return out;
}

function cyGenCkey(cnlid, guid) {
  const ts = Math.floor(Date.now() / 1000);
  const cgt = cyGuardTime(ts, guid);
  const pkt = cyBuildPkt({
    Platform: 4330403, Timestamp: ts, Sdtfrom: 'dcgh', vid: cnlid, guid,
    appVer: 'V8.22.1035.3031', randFlag: '_zj1A5Gh6QYcxWjIUGos2w==',
    uuid4: '57eab0c4-2c58-44c6-8ae9-dd2757525dc5', ck_guard_time: cgt,
  });
  return { ckey: cyEncryptCkey(pkt), ts };
}

async function cyPlayUrl(cnlid, livepid, defn) {
  const guid = cyGuid();
  const ck = cyGenCkey(cnlid, guid);
  const flowid = cyFlowid();
  const p = {
    atime: '120', livepid, cnlid, appVer: 'V8.22.1035.3031', app_version: '300090', caplv: '1', cmd: '2', defn,
    device: 'iPhone', encryptVer: '4.2', getpreviewinfo: '0', hevclv: '33', lang: 'zh-Hans_JP', livequeue: '0',
    logintype: '1', nettype: '1', newnettype: '1', newplatform: '4330403', platform: '4330403', sdtfrom: 'v3021',
    spacode: '23', spaudio: '1', spdemuxer: '6', spdrm: '2', spdynamicrange: '7', spflv: '1', spflvaudio: '1',
    sphdrfps: '60', sphttps: '1',
    spvcode: 'MSgzMDoyMTYwLDYwOjIxNjB8MzA6MjE2MCw2MDoyMTYwKTsyKDMwOjIxNjAsNjA6MjE2MHwzMDoyMTYwLDYwOjIxNjAp',
    spvideo: '4', stream: '1', system: '1', sysver: 'ios18.2.1', uhd_flag: '4',
    cKey: ck.ckey, guid, fntick: String(ck.ts), flowid, playbacktime: '0',
  };
  const qs = new URLSearchParams(p).toString();
  const r = await fetch('https://bkliveinfo.ysp.cctv.cn?' + qs, {
    headers: { 'User-Agent': 'okhttp/3.12.0' },
  });
  const j = await r.json();
  return j.iretcode === 0 ? j.playurl : null;
}


const CY_UA='okhttp/3.12.0';
const CCTV_CH={cctv1:['2024078201','600001859'],cctv2:['2024075401','600001800'],cctv3:['2024068501','600001801'],cctv4:['2029797101','600001814'],cctv5:['2024078401','600001818'],cctv5p:['2024078001','600001817'],cctv6:['2013693901','600108442'],cctv7:['2024072001','600004092'],cctv8:['2029793001','600001803'],cctv9:['2024078601','600004078'],cctv11:['2027248701','600001806'],cctv12:['2027248801','600001807'],cctv13:['2029797201','600001811'],cctv14:['2027248901','600001809'],cctv15:['2027249001','600001815'],cctv16:['2027249101','600098637'],cctv164k:['2027249301','600099502'],cctv17:['2027249401','600001810'],cctv4k:['2029810301','600002264'],cctv8k:['2026774101','600156816'],cgtn:['2024181701','600014550'],cgtnfy:['2024181801','600084704'],cgtney:['2024181901','600084758'],cgtnalby:['2024182001','600084782'],cgtnxby:['2024182101','600084744'],cgtnwyjl:['2024182301','600084781'],cctvfyjc:['2025637103','600099658'],cctvdyjc:['2026874203','600099655'],cctvhjjc:['2026874303','600099620'],bjws:['2024052703','600002309'],jsws:['2024171103','600002521'],dfws:['2024054503','600002483'],zjws:['2024054703','600002520'],hnws:['2024054803','600002475'],hbws:['2024171203','600002508'],gdws:['2024060903','600002485'],gxws:['2024060703','600002509'],hljws:['2029797003','600002498'],hnws2:['2024055603','600002506'],cqws:['2024061103','600002531'],szws:['2024061303','600002481'],scws:['2024061403','600002516'],henanws:['2029797303','600002525'],fjdnhz:['2024061503','600002484'],gzhws:['2024061603','600002490'],jxws:['2024061703','600002503'],lnws:['2024171303','600002505'],ahws:['2024171403','600002532'],hbws2:['2024171503','600002493'],sdws:['2029787903','600002513'],tjws:['2019927003','600152137'],jlws:['2025561503','600190405'],shanxiws:['2029795103','600190400'],nxws:['2025608503','600190737'],nmgws:['2025561203','600190401'],ynws:['2025561303','600190402'],shanxiws2:['2025560803','600190407'],qhws:['2025559103','600190406'],xzws:['2025558003','600190403'],cetv1:['2022823801','600171827'],gxpd:['2029360403','600213139']};
const CY_ALIAS={cctv1hd:'cctv1',cctv2hd:'cctv2',cctv3hd:'cctv3',cctv4hd:'cctv4',cctv5hd:'cctv5',cctv6hd:'cctv6',cctv7hd:'cctv7',cctv8hd:'cctv8',cctv9hd:'cctv9',cctv11hd:'cctv11',cctv12hd:'cctv12',cctv13hd:'cctv13',cctv14hd:'cctv14',cctv15hd:'cctv15',cctv16hd:'cctv16',cctv17hd:'cctv17',cctvnews:'cgtn',hnwshd:'hnws',jswshd:'jsws',zjwshd:'zjws',dfwshd:'dfws',gdwshd:'gdws',szwshd:'szws',bjwshd:'bjws',tjwshd:'tjws',sdwshd:'sdws',hbwshd:'hbws',hljwshd:'hljws',hewshd:'hbws2',ahwshd:'ahws',lnwshd:'lnws',dnwshd:'fjdnhz',jxwshd:'jxws',cqwshd:'cqws',scwshd:'scws',gxwshd:'gxws',ynwshd:'ynws',hawshd:'henanws',snwshd:'shanxiws',gzwshd:'gzhws',jlwshd:'jlws',lywshd:'hnws2',sxwshd:'shanxiws2',cetv1hd:'cetv1',hews:'hbws2',gzws:'gzhws',sxws:'shanxiws2',dnws:'fjdnhz',haws:'henanws',snws:'shanxiws',lyws:'hnws2'};

const HOT91 = ['cctv1hd','cctv2hd','cctv3hd','cctv5hd','cctv6hd','cctv8hd','cctv9hd','cctv13hd','cctv17hd','hnwshd','zjwshd','jswshd','dfwshd','gdwshd','bjwshd','sdwshd','jlwshd','ybws','cqwshd','hnws'];
async function prewarm91(env, ctx) {
  if (!env || !env.CFGLOG) return;
  try {
    const guard = new Request('https://ysc-cache.invalid/__l91warm');
    if (await caches.default.match(guard)) return;
    await caches.default.put(guard, new Response('1', { headers: { 'cache-control': 'public, max-age=180' } }));
  } catch (e) {}
  const job = Promise.all(HOT91.map(async (en) => { try { await sourceJson(env, en); } catch (e) {} }));
  if (ctx && ctx.waitUntil) ctx.waitUntil(job); else await job;
}
// 选线：照 py 爬虫的思路。91 的线路按 IP 限区，服务端测 404 不代表盒子播不了，
// 所以不做服务端否决，只按「盒子上实测最好使」的类型排序
async function pickLive(env, ename, force, cf) {
  const txt = await sourceJson(env, ename);
  let data = null;
  try { data = JSON.parse(txt); } catch (e) {}
  const names = (data && data.liveSourceName) || [];
  const raws = (data && data.liveSource) || [];
  const cands = [];
  for (let i = 0; i < raws.length; i++) {
    const nm = names[i] || '';
    const raw = raws[i] || '';
    if (/\/udp\/|\/rtp\//i.test(raw)) {
      const mu = String(raw).replace(/^kdsvod:\/\//i, '');
      if (/^https?:/i.test(mu)) {
        const asn = (cf && cf.asn) || 0;
        const isCT = asn === 4134 || asn === 4809;
        const isCU = asn === 4837 || asn === 9929 || asn === 17816;
        const isCM = asn === 9808 || asn === 56040 || asn === 56041 || asn === 24400;
        let s = 260;
        if (isCT && /电信/.test(nm)) s = 760;
        else if (isCU && /联通/.test(nm)) s = 760;
        else if (isCM && /移动/.test(nm)) s = 760;
        else if (/电信|联通|移动/.test(nm)) s = 90;
        cands.push({ u: mu, s });
      }
      continue;
    }
    const u = lineToUrl(raw);
    if (!u) continue;
    let s = 0;
    if (/cctvxw\.m3u8/i.test(u) && /[?&]bt=/.test(u)) s = 500;   // 盒子上实测最稳的一条
    else if (/[?&]bt=/.test(u)) s = 400;
    else if (/jsbv2a|zbdq\d/i.test(u)) s = 10;
    else if (/91kds\.cn/.test(u) && /\/live1\//.test(u)) s = 300;
    else if (/91kds\.cn/.test(u) && /\/live2\//.test(u)) s = 220;
    else if (!/91kds\.cn/.test(u)) s = 180;                       // 官方/CDN 直链
    else s = 50;
    if (/4000k/i.test(nm)) s += 10;
    cands.push({ u, s });
  }
  cands.sort((a, b) => b.s - a.s);
  if (force !== null && force !== undefined && cands[force]) return cands[force].u;
  return cands.length ? cands[0].u : '';
}
const L91_LIST = [["cctv1hd","CCTV-1HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv2hd","CCTV-2HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv3hd","CCTV-3HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv4hd","CCTV-4HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv5hd","CCTV-5HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv6hd","CCTV-6HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv7hd","CCTV-7HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv8hd","CCTV-8HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv9hd","CCTV-9HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv10hd","CCTV-10HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv11hd","CCTV-11HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv12hd","CCTV-12HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv13hd","CCTV-13HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv14hd","CCTV-14HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv15hd","CCTV-15HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv16hd","CCTV-16HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv17hd","CCTV-17HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv5p","CCTV-5+HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv4o","CCTV-4中文国际欧洲","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv4m","CCTV-4中文国际美洲","http://tb.91kds.cn/tb1/cctv.png","央视"],["cwjd","重温经典","http://tb.91kds.cn/tb1/cwjd.jpg","央视"],["cctv164k","CCTV16-4K超高清","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv4k","CCTV-4K超高清","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv8k","CCTV-8K超高清","http://tb.91kds.cn/tb1/cctv.png","央视"],["hjjc","CCTV-怀旧剧场","http://tb.91kds.cn/tb1/cctv.png","央视"],["dyjc","CCTV-第一剧场","http://tb.91kds.cn/tb1/cctv.png","央视"],["fyjc","CCTV-风云剧场","http://tb.91kds.cn/tb1/cctv.png","央视"],["fyyy","CCTV-风云音乐","http://tb.91kds.cn/tb1/cctv.png","央视"],["fyzq","CCTV-风云足球","http://tb.91kds.cn/tb1/cctv.png","央视"],["gfjs","CCTV-兵器科技","http://tb.91kds.cn/tb1/cctv.png","央视"],["sjdl","CCTV-世界地理","http://tb.91kds.cn/tb1/cctv.png","央视"],["nxss","CCTV-女性时尚","http://tb.91kds.cn/tb1/cctv.png","央视"],["ystq","CCTV-央视台球","http://tb.91kds.cn/tb1/cctv.png","央视"],["dszn","CCTV-电视指南","http://tb.91kds.cn/tb1/cctv.png","央视"],["gefwq","CCTV-高尔夫网球","http://tb.91kds.cn/tb1/cctv.png","央视"],["ysjp","CCTV-央视文化精品","http://tb.91kds.cn/tb1/cctv.png","央视"],["wsjk","CCTV-卫生健康","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv1","CCTV-1综合","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv2","CCTV-2财经","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv3","CCTV-3综艺","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv4","CCTV-4中文国际","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv5","CCTV-5体育","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv6","CCTV-6电影","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv7","CCTV-7国防军事","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv8","CCTV-8电视剧","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv9","CCTV-9纪录","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv10","CCTV-10科教","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv11","CCTV-11戏曲","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv12","CCTV-12社会与法","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv13","CCTV-13新闻","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv14","CCTV-14少儿","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv15","CCTV-15音乐","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv17","CCTV-17农业农村","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctvnews","CGTN","http://tb.91kds.cn/tb1/cgtn.jpg","央视"],["cctv9y","CGTN纪录","http://tb.91kds.cn/tb1/cgtn.jpg","央视"],["cctvf","CGTN法语","http://tb.91kds.cn/tb1/cgtn.jpg","央视"],["cctve","CGTN西班牙语","http://tb.91kds.cn/tb1/cgtn.jpg","央视"],["cctva","CGTN阿拉伯语","http://tb.91kds.cn/tb1/cgtn.jpg","央视"],["cctvr","CGTN俄罗斯语","http://tb.91kds.cn/tb1/cgtn.jpg","央视"],["lgs","中央新影-老故事","http://tb.91kds.cn/tb1/zyxy-lgs.jpg","央视"],["zxs","中央新影-中学生","http://tb.91kds.cn/tb1/zyxy-zxs.jpg","央视"],["fxzl","中央新影-发现之旅","http://tb.91kds.cn/tb1/zyxy-fxzl.jpg","央视"],["cetv1hd","中国教育1HD","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","央视"],["cetv1","中国教育1","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","央视"],["cetv2","中国教育2","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","央视"],["cetv3","中国教育3","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","央视"],["cetv4","中国教育4","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","央视"],["zqjy","早期教育","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","央视"],["zgqx","中国天气","http://tb.91kds.cn/tb1/cctv-zgqx.jpg","央视"],["jcjj","睛彩竞技","http://tb.91kds.cn/tb1/jctv.jpg","央视"],["jclq","睛彩篮球","http://tb.91kds.cn/tb1/jctv.jpg","央视"],["jcqs","睛彩青少","http://tb.91kds.cn/tb1/jctv.jpg","央视"],["jcgcw","睛彩广场舞","http://tb.91kds.cn/tb1/jctv.jpg","央视"],["chcdz","CHC动作电影","http://tb.91kds.cn/tb1/bjchc.jpg","央视"],["chchd","CHC影迷电影","http://tb.91kds.cn/tb1/bjchc.jpg","央视"],["chcjt","CHC家庭影院","http://tb.91kds.cn/tb1/bjchc.jpg","央视"],["hnwshd","湖南卫视HD","http://tb.91kds.cn/tb1/hnws.jpg","卫视"],["jswshd","江苏卫视HD","http://tb.91kds.cn/tb1/jsws.jpg","卫视"],["zjwshd","浙江卫视HD","http://tb.91kds.cn/tb1/zjws.jpg","卫视"],["dfwshd","东方卫视HD","http://tb.91kds.cn/tb1/dfws.jpg","卫视"],["gdwshd","广东卫视HD","http://tb.91kds.cn/tb1/gdws.jpg","卫视"],["szwshd","深圳卫视HD","http://tb.91kds.cn/tb1/szws.jpg","卫视"],["bjwshd","北京卫视HD","http://tb.91kds.cn/tb1/bjws.jpg","卫视"],["tjwshd","天津卫视HD","http://tb.91kds.cn/tb1/tjws.jpg","卫视"],["sdwshd","山东卫视HD","http://tb.91kds.cn/tb1/sdws.jpg","卫视"],["hbwshd","湖北卫视HD","http://tb.91kds.cn/tb1/hbws.png","卫视"],["hljwshd","黑龙江卫视HD","http://tb.91kds.cn/tb1/hljws.jpg","卫视"],["hewshd","河北卫视HD","http://tb.91kds.cn/tb1/hews.png","卫视"],["ahwshd","安徽卫视HD","http://tb.91kds.cn/tb1/ahws.jpg","卫视"],["lnwshd","辽宁卫视HD","http://tb.91kds.cn/tb1/lnws.jpg","卫视"],["dnwshd","东南卫视HD","http://tb.91kds.cn/tb1/dnws.jpg","卫视"],["jxwshd","江西卫视HD","http://tb.91kds.cn/tb1/jxws.jpg","卫视"],["cqwshd","重庆卫视HD","http://tb.91kds.cn/tb1/cqws.jpg","卫视"],["scwshd","四川卫视HD","http://tb.91kds.cn/tb1/scws.png","卫视"],["gxwshd","广西卫视HD","http://tb.91kds.cn/tb1/gxws.png","卫视"],["ynwshd","云南卫视HD","http://tb.91kds.cn/tb1/ynws.jpg","卫视"],["hawshd","河南卫视HD","http://tb.91kds.cn/tb1/haws.jpg","卫视"],["snwshd","陕西卫视HD","http://tb.91kds.cn/tb1/snws.jpg","卫视"],["gzwshd","贵州卫视HD","http://tb.91kds.cn/tb1/gzws.jpg","卫视"],["jlwshd","吉林卫视HD","http://tb.91kds.cn/tb1/jlws.jpg","卫视"],["lywshd","海南卫视HD","http://tb.91kds.cn/tb1/hiws.jpg","卫视"],["gswshd","甘肃卫视HD","http://tb.91kds.cn/tb1/gsws.jpg","卫视"],["sxwshd","山西卫视HD","http://tb.91kds.cn/tb1/sxws.jpg","卫视"],["hnws","湖南卫视","http://tb.91kds.cn/tb1/hnws.jpg","卫视"],["jsws","江苏卫视","http://tb.91kds.cn/tb1/jsws.jpg","卫视"],["zjws","浙江卫视","http://tb.91kds.cn/tb1/zjws.jpg","卫视"],["dfws","东方卫视","http://tb.91kds.cn/tb1/dfws.jpg","卫视"],["gdws","广东卫视","http://tb.91kds.cn/tb1/gdws.jpg","卫视"],["szws","深圳卫视","http://tb.91kds.cn/tb1/szws.jpg","卫视"],["bjws","北京卫视","http://tb.91kds.cn/tb1/bjws.jpg","卫视"],["tjws","天津卫视","http://tb.91kds.cn/tb1/tjws.jpg","卫视"],["sdws","山东卫视","http://tb.91kds.cn/tb1/sdws.jpg","卫视"],["hbws","湖北卫视","http://tb.91kds.cn/tb1/hbws.png","卫视"],["hews","河北卫视","http://tb.91kds.cn/tb1/hews.png","卫视"],["gzws","贵州卫视","http://tb.91kds.cn/tb1/gzws.jpg","卫视"],["hljws","黑龙江卫视","http://tb.91kds.cn/tb1/hljws.jpg","卫视"],["nfws","大湾区卫视","http://tb.91kds.cn/tb1/gdws.jpg","卫视"],["sxws","山西卫视","http://tb.91kds.cn/tb1/sxws.jpg","卫视"],["lnws","辽宁卫视","http://tb.91kds.cn/tb1/lnws.jpg","卫视"],["ahws","安徽卫视","http://tb.91kds.cn/tb1/ahws.jpg","卫视"],["dnws","东南卫视","http://tb.91kds.cn/tb1/dnws.jpg","卫视"],["qhws","青海卫视","http://tb.91kds.cn/tb1/qhws.jpg","卫视"],["ynws","云南卫视","http://tb.91kds.cn/tb1/ynws.jpg","卫视"],["jxws","江西卫视","http://tb.91kds.cn/tb1/jxws.jpg","卫视"],["haws","河南卫视","http://tb.91kds.cn/tb1/haws.jpg","卫视"],["snws","陕西卫视","http://tb.91kds.cn/tb1/snws.jpg","卫视"],["jlws","吉林卫视","http://tb.91kds.cn/tb1/jlws.jpg","卫视"],["gxws","广西卫视","http://tb.91kds.cn/tb1/gxws.png","卫视"],["xzws","西藏卫视","http://tb.91kds.cn/tb1/xzws.png","卫视"],["nmgws","内蒙古卫视","http://tb.91kds.cn/tb1/nmgws.jpg","卫视"],["scws","四川卫视","http://tb.91kds.cn/tb1/scws.png","卫视"],["nxws","宁夏卫视","http://tb.91kds.cn/tb1/nxws.jpg","卫视"],["gsws","甘肃卫视","http://tb.91kds.cn/tb1/gsws.jpg","卫视"],["cqws","重庆卫视","http://tb.91kds.cn/tb1/cqws.jpg","卫视"],["xjws","新疆卫视","http://tb.91kds.cn/tb1/xjws.png","卫视"],["lyws","海南卫视","http://tb.91kds.cn/tb1/hiws.jpg","卫视"],["btws","兵团卫视","http://tb.91kds.cn/tb1/btws.jpg","卫视"],["xmws","厦门卫视","http://tb.91kds.cn/tb1/xmws.jpg","卫视"],["hxws","海峡卫视","http://tb.91kds.cn/tb1/hxws.jpg","卫视"],["ssws","三沙卫视","http://tb.91kds.cn/tb1/hissws.jpg","卫视"],["ybws","延边卫视","http://tb.91kds.cn/tb1/ybws.jpg","卫视"],["kbws","康巴卫视","http://tb.91kds.cn/tb1/scws.png","卫视"],["nmmy","内蒙古蒙语","http://tb.91kds.cn/tb1/nmgws.jpg","卫视"],["qhzy","安多卫视","http://tb.91kds.cn/tb1/qhws.jpg","卫视"],["snnl","农林卫视","http://tb.91kds.cn/tb1/snnl.jpg","卫视"],["xzzy","西藏藏语","http://tb.91kds.cn/tb1/xzws.png","卫视"],["cctv1hd","CCTV-1HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv2hd","CCTV-2HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv3hd","CCTV-3HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv4hd","CCTV-4HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv5hd","CCTV-5HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv6hd","CCTV-6HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv7hd","CCTV-7HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv8hd","CCTV-8HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv9hd","CCTV-9HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv10hd","CCTV-10HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv11hd","CCTV-11HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv12hd","CCTV-12HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv13hd","CCTV-13HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv14hd","CCTV-14HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv15hd","CCTV-15HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv16hd","CCTV-16HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv17hd","CCTV-17HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv5p","CCTV-5+HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cetv1hd","中国教育1HD","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","高清"],["hnwshd","湖南卫视HD","http://tb.91kds.cn/tb1/hnws.jpg","高清"],["jswshd","江苏卫视HD","http://tb.91kds.cn/tb1/jsws.jpg","高清"],["zjwshd","浙江卫视HD","http://tb.91kds.cn/tb1/zjws.jpg","高清"],["dfwshd","东方卫视HD","http://tb.91kds.cn/tb1/dfws.jpg","高清"],["gdwshd","广东卫视HD","http://tb.91kds.cn/tb1/gdws.jpg","高清"],["szwshd","深圳卫视HD","http://tb.91kds.cn/tb1/szws.jpg","高清"],["bjwshd","北京卫视HD","http://tb.91kds.cn/tb1/bjws.jpg","高清"],["tjwshd","天津卫视HD","http://tb.91kds.cn/tb1/tjws.jpg","高清"],["sdwshd","山东卫视HD","http://tb.91kds.cn/tb1/sdws.jpg","高清"],["hbwshd","湖北卫视HD","http://tb.91kds.cn/tb1/hbws.png","高清"],["hljwshd","黑龙江卫视HD","http://tb.91kds.cn/tb1/hljws.jpg","高清"],["hewshd","河北卫视HD","http://tb.91kds.cn/tb1/hews.png","高清"],["ahwshd","安徽卫视HD","http://tb.91kds.cn/tb1/ahws.jpg","高清"],["lnwshd","辽宁卫视HD","http://tb.91kds.cn/tb1/lnws.jpg","高清"],["dnwshd","东南卫视HD","http://tb.91kds.cn/tb1/dnws.jpg","高清"],["jxwshd","江西卫视HD","http://tb.91kds.cn/tb1/jxws.jpg","高清"],["cqwshd","重庆卫视HD","http://tb.91kds.cn/tb1/cqws.jpg","高清"],["scwshd","四川卫视HD","http://tb.91kds.cn/tb1/scws.png","高清"],["gxwshd","广西卫视HD","http://tb.91kds.cn/tb1/gxws.png","高清"],["ynwshd","云南卫视HD","http://tb.91kds.cn/tb1/ynws.jpg","高清"],["hawshd","河南卫视HD","http://tb.91kds.cn/tb1/haws.jpg","高清"],["snwshd","陕西卫视HD","http://tb.91kds.cn/tb1/snws.jpg","高清"],["gzwshd","贵州卫视HD","http://tb.91kds.cn/tb1/gzws.jpg","高清"],["jlwshd","吉林卫视HD","http://tb.91kds.cn/tb1/jlws.jpg","高清"],["lywshd","海南卫视HD","http://tb.91kds.cn/tb1/hiws.jpg","高清"],["gswshd","甘肃卫视HD","http://tb.91kds.cn/tb1/gsws.jpg","高清"],["sxwshd","山西卫视HD","http://tb.91kds.cn/tb1/sxws.jpg","高清"],["shxwhd","上海新闻HD","http://tb.91kds.cn/tb1/shtv.jpg","高清"],["shdsjhd","东方影视HD","http://tb.91kds.cn/tb1/shtv.jpg","高清"],["shylhd","上海都市HD","http://tb.91kds.cn/tb1/shyl.png","高清"],["wxtyhd","五星体育HD","http://tb.91kds.cn/tb1/shtv.jpg","高清"],["yxfyhd","游戏风云HD","http://tb.91kds.cn/tb1/shyxfy.jpg","高清"],["shsshd","生活时尚HD","http://tb.91kds.cn/tb1/shss.jpg","高清"],["jbtyhd","劲爆体育HD","http://tb.91kds.cn/tb1/shjbty.jpg","高清"],["dycjhd","第一财经HD","http://tb.91kds.cn/tb1/shdycj.jpg","高清"],["dsjchd","都市剧场HD","http://tb.91kds.cn/tb1/shdsjc.jpg","高清"],["hxjchd","多彩文体HD","http://tb.91kds.cn/tb1/shhxjc.jpg","高清"],["dmxchd","动漫秀场HD","http://tb.91kds.cn/tb1/shdmxc.jpg","高清"],["qjshd","乐游频道HD","http://tb.91kds.cn/tb1/shqjs.jpg","高清"],["xsj","新视觉HD","http://tb.91kds.cn/tb1/shxsj.jpg","高清"],["xdkthd","哈哈炫动HD","http://tb.91kds.cn/tb1/shxdkt.jpg","高清"],["scemdy4k","四川峨眉电影HD","http://tb.91kds.cn/tb1/scws.png","高清"],["cctv164k","CCTV16-4K超高清","http://tb.91kds.cn/tb1/cctv.png","4K"],["cctv4k","CCTV-4K超高清","http://tb.91kds.cn/tb1/cctv.png","4K"],["bjws4k","北京卫视4K","http://tb.91kds.cn/tb1/bjws.jpg","4K"],["gdws4k","广东卫视4K","http://tb.91kds.cn/tb1/gdws.jpg","4K"],["szws4k","深圳卫视4K","http://tb.91kds.cn/tb1/szws.jpg","4K"],["hnws4k","湖南卫视4K","http://tb.91kds.cn/tb1/hnws.jpg","4K"],["zjws4k","浙江卫视4K","http://tb.91kds.cn/tb1/zjws.jpg","4K"],["jsws4k","江苏卫视4K","http://tb.91kds.cn/tb1/jsws.jpg","4K"],["dfws4k","东方卫视4K","http://tb.91kds.cn/tb1/dfws.jpg","4K"],["sdws4k","山东卫视4K","http://tb.91kds.cn/tb1/sdws.jpg","4K"],["scws4k","四川卫视4K","http://tb.91kds.cn/tb1/scws.jpg","4K"],["gdtvs3","广东4K超高清","http://tb.91kds.cn/tb1/gdws.jpg","4K"],["gdgzsh","广州南国都市4K","http://tb.91kds.cn/tb1/gdgztv.png","4K"],["cctv6hd","CCTV-6HD","http://tb.91kds.cn/tb1/cctv.png","影视"],["cctv8hd","CCTV-8HD","http://tb.91kds.cn/tb1/cctv.png","影视"],["lbcl","成龙电影","http://tb.91kds.cn/tb1/1905.jpg","影视"],["lblzy","林正英影院","http://tb.91kds.cn/tb1/1905.jpg","影视"],["lbzrf","周润发电影","http://tb.91kds.cn/tb1/1905.jpg","影视"],["lbzxc","周星驰电影","http://tb.91kds.cn/tb1/1905.jpg","影视"],["lbssdy","邵氏电影","http://tb.91kds.cn/tb1/1905.jpg","影视"],["lbssdz","邵氏动作","http://tb.91kds.cn/tb1/1905.jpg","影视"],["lbsswx","邵氏武侠","http://tb.91kds.cn/tb1/1905.jpg","影视"],["lbssxj","邵氏喜剧","http://tb.91kds.cn/tb1/1905.jpg","影视"],["hyzxc","周星驰","http://tb.91kds.cn/tb1/1905.jpg","影视"],["hylzy","林正英","http://tb.91kds.cn/tb1/1905.jpg","影视"],["hjjc","CCTV-怀旧剧场","http://tb.91kds.cn/tb1/cctv.png","影视"],["dyjc","CCTV-第一剧场","http://tb.91kds.cn/tb1/cctv.png","影视"],["fyjc","CCTV-风云剧场","http://tb.91kds.cn/tb1/cctv.png","影视"],["cctv6","CCTV-6电影","http://tb.91kds.cn/tb1/cctv.png","影视"],["cctv8","CCTV-8电视剧","http://tb.91kds.cn/tb1/cctv.png","影视"],["cctv11","CCTV-11戏曲","http://tb.91kds.cn/tb1/cctv.png","影视"],["chcdz","CHC动作电影","http://tb.91kds.cn/tb1/bjchc.jpg","影视"],["chchd","CHC影迷电影","http://tb.91kds.cn/tb1/bjchc.jpg","影视"],["chcjt","CHC家庭影院","http://tb.91kds.cn/tb1/bjchc.jpg","影视"],["gdlnxq","岭南戏曲","http://tb.91kds.cn/tb1/gdws.jpg","影视"],["hndsj","湖南电视剧","http://tb.91kds.cn/tb1/hnws.jpg","影视"],["hndy","湖南电影","http://tb.91kds.cn/tb1/hnws.jpg","影视"],["dsjchd","都市剧场HD","http://tb.91kds.cn/tb1/shdsjc.jpg","影视"],["hxjchd","多彩文体HD","http://tb.91kds.cn/tb1/shhxjc.jpg","影视"],["shdsj","东方影视","http://tb.91kds.cn/tb1/shtv.jpg","影视"],["hxjc","多彩文体","http://tb.91kds.cn/tb1/shhxjc.jpg","影视"],["scemdy","四川峨眉电影","http://tb.91kds.cn/tb1/scws.png","影视"],["mg265218862","高清大片","http://tb.91kds.cn/tb1/migu.jpg","影视"],["mg265218878","追剧少女","http://tb.91kds.cn/tb1/migu.jpg","影视"],["mg265218930","新片放映厅","http://tb.91kds.cn/tb1/migu.jpg","影视"],["mg265218955","热剧联播","http://tb.91kds.cn/tb1/migu.jpg","影视"],["mg265219029","云上电影院","http://tb.91kds.cn/tb1/migu.jpg","影视"],["mg265667449","TVB剧场","http://tb.91kds.cn/tb1/migu.jpg","影视"],["mg265667553","成龙作品集","http://tb.91kds.cn/tb1/migu.jpg","影视"],["cctv5hd","CCTV-5HD","http://tb.91kds.cn/tb1/cctv.png","体育"],["cctv5p","CCTV-5+HD","http://tb.91kds.cn/tb1/cctv.png","体育"],["fyzq","CCTV-风云足球","http://tb.91kds.cn/tb1/cctv.png","体育"],["ystq","CCTV-央视台球","http://tb.91kds.cn/tb1/cctv.png","体育"],["gefwq","CCTV-高尔夫网球","http://tb.91kds.cn/tb1/cctv.png","体育"],["cctv5","CCTV-5体育","http://tb.91kds.cn/tb1/cctv.png","体育"],["cctv17","CCTV-17农业农村","http://tb.91kds.cn/tb1/cctv.png","体育"],["jcjj","睛彩竞技","http://tb.91kds.cn/tb1/jctv.jpg","体育"],["jclq","睛彩篮球","http://tb.91kds.cn/tb1/jctv.jpg","体育"],["jcqs","睛彩青少","http://tb.91kds.cn/tb1/jctv.jpg","体育"],["jcgcw","睛彩广场舞","http://tb.91kds.cn/tb1/jctv.jpg","体育"],["btv6","北京体育休闲","http://tb.91kds.cn/tb1/bjws.jpg","体育"],["shdy","四海钓鱼","http://tb.91kds.cn/tb1/bjshdy.jpg","体育"],["gdty","广东体育","http://tb.91kds.cn/tb1/gdws.jpg","体育"],["gztywq","天元围棋","http://tb.91kds.cn/tb1/gztywq.jpg","体育"],["hnklcd","快乐垂钓","http://tb.91kds.cn/tb1/hnws.jpg","体育"],["jsty","江苏体育休闲","http://tb.91kds.cn/tb1/jsws.jpg","体育"],["lnty","辽宁体育","http://tb.91kds.cn/tb1/lnws.jpg","体育"],["sntv7","陕西体育休闲","http://tb.91kds.cn/tb1/snws.jpg","体育"],["sdty","山东体育休闲","http://tb.91kds.cn/tb1/sdws.jpg","体育"],["wxtyhd","五星体育HD","http://tb.91kds.cn/tb1/shtv.jpg","体育"],["yxfyhd","游戏风云HD","http://tb.91kds.cn/tb1/shyxfy.jpg","体育"],["jbtyhd","劲爆体育HD","http://tb.91kds.cn/tb1/shjbty.jpg","体育"],["xsj","新视觉HD","http://tb.91kds.cn/tb1/shxsj.jpg","体育"],["jbty","劲爆体育","http://tb.91kds.cn/tb1/shjbty.jpg","体育"],["yxfy","游戏风云","http://tb.91kds.cn/tb1/shyxfy.jpg","体育"],["tjtv5","天津体育","http://tb.91kds.cn/tb1/tjws.jpg","体育"],["mg265218759","体坛名栏汇","http://tb.91kds.cn/tb1/migu.jpg","体育"],["mg265218921","赛事最经典","http://tb.91kds.cn/tb1/migu.jpg","体育"],["mg291879018","足球频道","http://tb.91kds.cn/tb1/migu.jpg","体育"],["cctv14hd","CCTV-14HD","http://tb.91kds.cn/tb1/cctv.png","动漫"],["cctv14","CCTV-14少儿","http://tb.91kds.cn/tb1/cctv.png","动漫"],["btvkk","北京卡酷少儿","http://tb.91kds.cn/tb1/bjws.jpg","动漫"],["cqse","重庆少儿","http://tb.91kds.cn/tb1/cqws.jpg","动漫"],["fjse","福建少儿","http://tb.91kds.cn/tb1/dnws.jpg","动漫"],["fjfztv4","福州少儿","http://tb.91kds.cn/tb1/fjfztv.jpg","动漫"],["gsse","甘肃少儿频道","http://tb.91kds.cn/tb1/gsws.jpg","动漫"],["gdjjkt","嘉佳卡通","http://tb.91kds.cn/tb1/gdws.jpg","动漫"],["gdtvs5","广东少儿","http://tb.91kds.cn/tb1/gdws.jpg","动漫"],["gdszse","深圳少儿","http://tb.91kds.cn/tb1/szws.jpg","动漫"],["hiqs","海南少儿","http://tb.91kds.cn/tb1/hiws.jpg","动漫"],["hese","河北少儿科教","http://tb.91kds.cn/tb1/hews.png","动漫"],["hljse","黑龙江少儿","http://tb.91kds.cn/tb1/hljws.jpg","动漫"],["ymkt","优漫卡通","http://tb.91kds.cn/tb1/jsymkt.jpg","动漫"],["jsnjse","南京少儿","http://tb.91kds.cn/tb1/jsnjtv.jpg","动漫"],["jxtv6","江西少儿家庭","http://tb.91kds.cn/tb1/jxws.jpg","动漫"],["nmse","内蒙古少儿频道","http://tb.91kds.cn/tb1/nmgws.jpg","动漫"],["sdse","山东少儿","http://tb.91kds.cn/tb1/sdws.jpg","动漫"],["dmxchd","动漫秀场HD","http://tb.91kds.cn/tb1/shdmxc.jpg","动漫"],["sccdtv6","成都少儿","http://tb.91kds.cn/tb1/sccdtv.png","动漫"],["zjtv8","浙江少儿","http://tb.91kds.cn/tb1/zjws.jpg","动漫"],["zjhztv5","杭州青少体育","http://tb.91kds.cn/tb1/zjhztv.jpg","动漫"],["cctv2hd","CCTV-2HD","http://tb.91kds.cn/tb1/cctv.png","财经"],["cctv2","CCTV-2财经","http://tb.91kds.cn/tb1/cctv.png","财经"],["ahhftv3","合肥科创","http://tb.91kds.cn/tb1/ahhftv.jpg","财经"],["btv5","北京财经","http://tb.91kds.cn/tb1/bjws.jpg","财经"],["hejj","河北经济生活","http://tb.91kds.cn/tb1/hews.png","财经"],["jscftx","财富天下","http://tb.91kds.cn/tb1/jsws.jpg","财经"],["jswxtv5","无锡经济","http://tb.91kds.cn/tb1/jswxtv.jpg","财经"],["lnjj","辽宁经济","http://tb.91kds.cn/tb1/lnws.jpg","财经"],["jtlc","家庭理财","http://tb.91kds.cn/tb1/lnjtlc.jpg","财经"],["sdlytv2","临沂经济频道","http://tb.91kds.cn/tb1/sdlytv.jpg","财经"],["dycjhd","第一财经HD","http://tb.91kds.cn/tb1/shdycj.jpg","财经"],["dfcj","东方财经","http://tb.91kds.cn/tb1/shdfcj.jpg","财经"],["dycj","第一财经","http://tb.91kds.cn/tb1/shdycj.jpg","财经"],["cctv3hd","CCTV-3HD","http://tb.91kds.cn/tb1/cctv.png","综艺"],["fyyy","CCTV-风云音乐","http://tb.91kds.cn/tb1/cctv.png","综艺"],["cctv3","CCTV-3综艺","http://tb.91kds.cn/tb1/cctv.png","综艺"],["cctv15","CCTV-15音乐","http://tb.91kds.cn/tb1/cctv.png","综艺"],["ahzy","安徽综艺体育","http://tb.91kds.cn/tb1/ahws.jpg","综艺"],["cqyl","重庆文体娱乐","http://tb.91kds.cn/tb1/cqws.jpg","综艺"],["gxzy","广西综艺旅游","http://tb.91kds.cn/tb1/gxws.png","综艺"],["hesjz2","石家庄文化娱乐","http://tb.91kds.cn/tb1/hesjztv.jpg","综艺"],["hbestv2","恩施文旅","http://tb.91kds.cn/tb1/hbestv.jpg","综艺"],["hnyl","湖南娱乐","http://tb.91kds.cn/tb1/hnws.jpg","综艺"],["jszy","江苏综艺","http://tb.91kds.cn/tb1/jsws.jpg","综艺"],["jsnjyl","南京文旅纪录","http://tb.91kds.cn/tb1/jsnjtv.jpg","综艺"],["jswxtv2","无锡娱乐","http://tb.91kds.cn/tb1/jswxtv.jpg","综艺"],["jlfz","吉林综艺文化","http://tb.91kds.cn/tb1/jlws.jpg","综艺"],["jlcctv2","长春文旅体育","http://tb.91kds.cn/tb1/jlcctv.jpg","综艺"],["sdzy","山东综艺","http://tb.91kds.cn/tb1/sdws.jpg","综艺"],["shylhd","上海都市HD","http://tb.91kds.cn/tb1/shyl.png","综艺"],["shsshd","生活时尚HD","http://tb.91kds.cn/tb1/shss.jpg","综艺"],["mg625133682","相声小品精选","http://tb.91kds.cn/tb1/migu.jpg","综艺"],["mg629942228","最强综艺趴","http://tb.91kds.cn/tb1/migu.jpg","综艺"],["mg654102378","24小时体育台","http://tb.91kds.cn/tb1/migu.jpg","综艺"],["mg713600957","排球频道","http://tb.91kds.cn/tb1/migu.jpg","综艺"],["cctv10hd","CCTV-10HD","http://tb.91kds.cn/tb1/cctv.png","教育"],["cctv10","CCTV-10科教","http://tb.91kds.cn/tb1/cctv.png","教育"],["zxs","中央新影-中学生","http://tb.91kds.cn/tb1/zyxy-zxs.jpg","教育"],["cetv1hd","中国教育1HD","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","教育"],["cetv1","中国教育1","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","教育"],["cetv2","中国教育2","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","教育"],["cetv3","中国教育3","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","教育"],["cetv4","中国教育4","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","教育"],["zqjy","早期教育","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","教育"],["ahkj","安徽农业科教","http://tb.91kds.cn/tb1/ahws.jpg","教育"],["ahhftv4","合肥教育法制","http://tb.91kds.cn/tb1/ahhftv.jpg","教育"],["btv3","北京纪实科教","http://tb.91kds.cn/tb1/bjws.jpg","教育"],["cqkj","重庆红叶","http://tb.91kds.cn/tb1/cqws.jpg","教育"],["fjjy","福建教育","http://tb.91kds.cn/tb1/fjjy.jpg","教育"],["gxlztv3","柳州科教","http://tb.91kds.cn/tb1/gxlztv.png","教育"],["gxpd","国学频道","http://tb.91kds.cn/tb1/bjswjz.jpg","教育"],["hazzjy","郑州教育频道","http://tb.91kds.cn/tb1/hazzjy.jpg","教育"],["haaytv3","安阳文旅频道","http://tb.91kds.cn/tb1/haaytv.jpg","教育"],["hanytv3","南阳科教频道","http://tb.91kds.cn/tb1/hanytv.jpg","教育"],["halytv2","洛阳科教频道","http://tb.91kds.cn/tb1/halytv.jpg","教育"],["hapdsjy","平顶山教育","http://tb.91kds.cn/tb1/hapdsjy.jpg","教育"],["hbjy","湖北教育","http://tb.91kds.cn/tb1/hbws.png","教育"],["hbwhjy","武汉教育频道","http://tb.91kds.cn/tb1/hbwhjy.jpg","教育"],["hnjy","湖南教育","http://tb.91kds.cn/tb1/hnjy.jpg","教育"],["jsjy","江苏教育","http://tb.91kds.cn/tb1/jsws.jpg","教育"],["jsnjkj","南京教科","http://tb.91kds.cn/tb1/jsnjtv.jpg","教育"],["jswxjy","无锡教育频道","http://tb.91kds.cn/tb1/jswxjy.jpg","教育"],["jxjy","江西教育频道","http://tb.91kds.cn/tb1/jxjy.jpg","教育"],["lnjy","辽宁教育青少","http://tb.91kds.cn/tb1/lnws.jpg","教育"],["sdjy","山东教育卫视","http://tb.91kds.cn/tb1/sdjy.jpg","教育"],["sdrztv2","日照公共频道","http://tb.91kds.cn/tb1/sdrztv.jpg","教育"],["sdzztv2","枣庄经济生活","http://tb.91kds.cn/tb1/sdzztv.jpg","教育"],["sdwftv4","潍坊科教文旅","http://tb.91kds.cn/tb1/sdwftv.jpg","教育"],["shjy","上海教育","http://tb.91kds.cn/tb1/shjy.jpg","教育"],["sxkj","山西社会与法治","http://tb.91kds.cn/tb1/sxws.jpg","教育"],["sxyqkj","阳泉科教","http://tb.91kds.cn/tb1/sxyqtv.jpg","教育"],["sctv8","四川科教频道","http://tb.91kds.cn/tb1/scws.png","教育"],["ynkmjy","昆明教育","http://tb.91kds.cn/tb1/ynkmjy.jpg","教育"],["zjtv4","浙江教科影视","http://tb.91kds.cn/tb1/zjws.jpg","教育"],["cctv13hd","CCTV-13HD","http://tb.91kds.cn/tb1/cctv.png","新闻"],["cctv13","CCTV-13新闻","http://tb.91kds.cn/tb1/cctv.png","新闻"],["cctvnews","CGTN","http://tb.91kds.cn/tb1/cgtn.jpg","新闻"],["btv9","北京新闻","http://tb.91kds.cn/tb1/bjws.jpg","新闻"],["cqxw","重庆新闻","http://tb.91kds.cn/tb1/cqws.jpg","新闻"],["fjxw","福建新闻","http://tb.91kds.cn/tb1/dnws.jpg","新闻"],["gdxw","广东新闻","http://tb.91kds.cn/tb1/gdws.jpg","新闻"],["gdgzxw","广州新闻","http://tb.91kds.cn/tb1/gdgztv.png","新闻"],["gxxw","广西新闻","http://tb.91kds.cn/tb1/gxws.png","新闻"],["hixw","海南新闻","http://tb.91kds.cn/tb1/hiws.jpg","新闻"],["hljxw","黑龙江新闻法治","http://tb.91kds.cn/tb1/hljws.jpg","新闻"],["hatv6","河南新闻","http://tb.91kds.cn/tb1/haws.jpg","新闻"],["sntv1","陕西新闻资讯","http://tb.91kds.cn/tb1/snws.jpg","新闻"],["shxwhd","上海新闻HD","http://tb.91kds.cn/tb1/shtv.jpg","新闻"],["sctv4","四川新闻频道","http://tb.91kds.cn/tb1/scws.png","新闻"],["cctv9hd","CCTV-9HD","http://tb.91kds.cn/tb1/cctv.png","纪录"],["hycxldb","陈翔六点半","http://tb.91kds.cn/tb1/1905.jpg","纪录"],["gfjs","CCTV-兵器科技","http://tb.91kds.cn/tb1/cctv.png","纪录"],["sjdl","CCTV-世界地理","http://tb.91kds.cn/tb1/cctv.png","纪录"],["cctv9","CCTV-9纪录","http://tb.91kds.cn/tb1/cctv.png","纪录"],["cctv9y","CGTN纪录","http://tb.91kds.cn/tb1/cgtn.jpg","纪录"],["lgs","中央新影-老故事","http://tb.91kds.cn/tb1/zyxy-lgs.jpg","纪录"],["fxzl","中央新影-发现之旅","http://tb.91kds.cn/tb1/zyxy-fxzl.jpg","纪录"],["hawwbk","文物宝库","http://tb.91kds.cn/tb1/haws.jpg","纪录"],["hnjyjs","金鹰纪实","http://tb.91kds.cn/tb1/hnws.jpg","纪录"],["qjshd","乐游频道HD","http://tb.91kds.cn/tb1/shqjs.jpg","纪录"],["shmdy","魔都眼","http://tb.91kds.cn/tb1/shjs.jpg","纪录"],["xjspd","新纪实","http://tb.91kds.cn/tb1/shjs.jpg","纪录"],["qjs","乐游频道","http://tb.91kds.cn/tb1/shqjs.jpg","纪录"],["qsdw","求索动物","http://tb.91kds.cn/tb1/twtspd.jpg","纪录"],["qsjl","求索纪录","http://tb.91kds.cn/tb1/twtspd.jpg","纪录"],["qskx","求索科学","http://tb.91kds.cn/tb1/twtspd.jpg","纪录"],["qssh","求索生活","http://tb.91kds.cn/tb1/twtspd.jpg","纪录"],["zjhztv6","杭州导视纪录","http://tb.91kds.cn/tb1/zjhztv.jpg","纪录"],["cctvf","CGTN法语","http://tb.91kds.cn/tb1/cgtn.jpg","国际"],["cctve","CGTN西班牙语","http://tb.91kds.cn/tb1/cgtn.jpg","国际"],["cctva","CGTN阿拉伯语","http://tb.91kds.cn/tb1/cgtn.jpg","国际"],["cctvr","CGTN俄罗斯语","http://tb.91kds.cn/tb1/cgtn.jpg","国际"],["ahgj","安徽国际","http://tb.91kds.cn/tb1/ahws.jpg","国际"],["gdgj","大湾区卫视(国际版)","http://tb.91kds.cn/tb1/gdws.jpg","国际"],["gdszgj","深圳国际","http://tb.91kds.cn/tb1/szws.jpg","国际"],["gxgj","广西国际","http://tb.91kds.cn/tb1/gxws.png","国际"],["hngj","湖南国际","http://tb.91kds.cn/tb1/hnws.jpg","国际"],["jsgj","江苏国际","http://tb.91kds.cn/tb1/jsws.jpg","国际"],["yngj","云南澜湄国际","http://tb.91kds.cn/tb1/ynws.jpg","国际"],["zjtv10","浙江国际","http://tb.91kds.cn/tb1/zjws.jpg","国际"],["ajgw","爱家购物","http://tb.91kds.cn/tb1/bjws.jpg","购物"],["gdnfgw","南方购物","http://tb.91kds.cn/tb1/gdws.jpg","购物"],["gxgw","广西乐思购","http://tb.91kds.cn/tb1/gxws.png","购物"],["gzjygw","家有购物","http://tb.91kds.cn/tb1/gzjygw.jpg","购物"],["hegw","河北三佳购物","http://tb.91kds.cn/tb1/hews.png","购物"],["hatv7","河南欢腾购物","http://tb.91kds.cn/tb1/haws.jpg","购物"],["hnklg","快乐购","http://tb.91kds.cn/tb1/hnws.jpg","购物"],["jlgw","家有购物","http://tb.91kds.cn/tb1/jlws.jpg","购物"],["lngw","辽宁宜佳购物","http://tb.91kds.cn/tb1/lnws.jpg","购物"],["sdgw","山东居家购物","http://tb.91kds.cn/tb1/sdws.jpg","购物"],["dfgw","东方购物","http://tb.91kds.cn/tb1/shdfgw.jpg","购物"],["sxgw","优购物","http://tb.91kds.cn/tb1/sxygw.jpg","购物"],["sccdtv8","成都每日购物","http://tb.91kds.cn/tb1/sccdtv.png","购物"],["zjhyg","好易购","http://tb.91kds.cn/tb1/zjws.jpg","购物"]];

async function finalLive(env, ename, cf) {
  const ck = new Request('https://ysc-cache.invalid/__cc9/' + encodeURIComponent(ename));
  try {
    const hit = await caches.default.match(ck);
    if (hit) return await hit.text();
  } catch (e) {}
  const t = await pickLive(env, ename, null, cf);
  if (!t) return null;
  if (!/cctvxw\.m3u8/i.test(t)) return t;
  try {
    const r = await fetch(t, { headers: { 'User-Agent': 'Dalvik/2.1.0' }, redirect: 'follow' });
    const fin = r.url || t;
    try { if (r.body) r.body.cancel(); } catch (e) {}
    if (/cctvnews\.cctv\.com/.test(fin)) {
      try { await caches.default.put(ck, new Response(fin, { headers: { 'cache-control': 'public, max-age=600', 'content-type': 'text/plain' } })); } catch (e) {}
      return fin;
    }
    return t;
  } catch (e) { return t; }
}
function core7Body(style) {
  const hd = style === 'hd';
  const mk = (n, g, u) => `#EXTINF:-1 tvg-name="${n}" group-title="${g}",${n}\n${u}\n`;
  const G1 = (i) => `http://shangyan-livod-cdn.cmsrict.com/gitv_live/G_CCTV-${i}-HQ/G_CCTV-${i}-HQ.m3u8`;
  const B = (i) => `http://183.11.239.36:808/hls/${i}/index.m3u8`;
  const GV = (k) => `http://shangyan-livod-cdn.cmsrict.com/gitv_live/G_${k}-HQ/G_${k}-HQ.m3u8`;
  const M = (i) => `http://113.98.11.46:3000/${i}`;
  const CCTV = [
    ['CCTV-1', [G1(1), 'http://63.141.230.178:82/gslb/zbdq5.m3u8?id=cctv1hd', B(19)]],
    ['CCTV-2', [G1(2), 'http://204.12.221.218:8181/3m1080p/cctv2.m3u8', B(20)]],
    ['CCTV-3', [G1(3), B(91)]],
    ['CCTV-4', [G1(4), 'http://74.91.26.218:82/live/cctv4hd.m3u8', B(22)]],
    ['CCTV-5', [G1(5), B(93)]],
    ['CCTV-6', [G1(6), B(94)]],
    ['CCTV-7', [G1(7), B(25)]],
    ['CCTV-8', [G1(8), B(96)]],
    ['CCTV-9', [G1(9), B(27)]],
    ['CCTV-10', [G1(10), B(28)]],
    ['CCTV-11', [G1(11), B(29)]],
    ['CCTV-12', [G1(12), B(30)]],
    ['CCTV-13', [G1(13), B(31)]],
    ['CCTV-14', [G1(14), B(32)]],
    ['CCTV-15', [G1(15), B(102)]],
    ['CCTV-16', [B(169)]],
    ['CCTV-17', [G1(17), B(35)]],
    ['CCTV-5+', ['http://223.78.65.165:9901/tsfile/live/0006_1.m3u8?key=txiptv&playlive=1&authid=0', 'http://120.76.248.139/live/bfgd/4200000246.m3u8']]
  ];
  const VS = [
    ['湖南卫视', [GV('HUNAN'), B(36)]],
    ['浙江卫视', [GV('ZHEJIANG'), 'http://ali-xwl.cztv.com/live/channel011080Plxw.m3u8']],
    ['东方卫视', [GV('DONGFANG'), B(114)]],
    ['江苏卫视', [GV('JIANGSU'), B(38)]],
    ['北京卫视', [GV('BEIJING'), M(630287636)]],
    ['广东卫视', [GV('GUANGDONG'), M(608831231)]],
    ['深圳卫视', [GV('SHENZHEN'), B(45)]],
    ['天津卫视', [GV('TIANJIN'), B(42)]],
    ['山东卫视', [GV('SHANDONG'), B(43)]],
    ['湖北卫视', [GV('HUBEI'), M(947472496)]],
    ['安徽卫视', [GV('ANHUI'), B(40)]],
    ['辽宁卫视', [GV('LIAONING'), M(630291707)]],
    ['河南卫视', [GV('HENAN'), M(790187291)]],
    ['四川卫视', [GV('SICHUAN'), B(50)]],
    ['重庆卫视', [GV('CHONGQING'), M(738910914)]],
    ['黑龙江卫视', [GV('HEILONGJIANG'), M(738906901)]],
    ['吉林卫视', [GV('JILIN'), 'http://221.7.175.154:8445/tsfile/live/1014_1.m3u8?key=txiptv&playlive=1&authid=0']],
    ['河北卫视', [GV('HEBEI'), M(962042070)]],
    ['江西卫视', [GV('JIANGXI'), M(783847495)]],
    ['广西卫视', [GV('GUANGXI'), B(56)]],
    ['云南卫视', [GV('YUNNAN'), B(52)]],
    ['贵州卫视', [GV('GUIZHOU'), B(49)]],
    ['陕西卫视', [B(58)]],
    ['山西卫视', [GV('SHANXI'), B(59)]],
    ['海南卫视', [GV('HAINAN'), M(947472502)]],
    ['宁夏卫视', [M(738910535)]],
    ['青海卫视', [M(947472506)]],
    ['新疆卫视', [B(65)]],
    ['西藏卫视', [B(64)]],
    ['内蒙古卫视', [B(60), B(66)]],
    ['东南卫视', [GV('DONGNAN'), 'http://live.zohi.tv/video/s10001-fztv-3/index.m3u8']],
    ['甘肃卫视', [GV('GANSU')]]
  ];
  let body = '';
  for (const [n, us] of CCTV) { const nm = n + 'HD'; for (const u of us) body += mk(nm, '央视', u); }
  for (const [n, us] of VS) { const nm = hd ? n + 'HD' : n; for (const u of us) body += mk(nm, '卫视', u); }
  return body;
}

async function buildM3u(extraGroups) {
  const rows = ['#EXTM3U'];
  for (const it of L91_LIST) {
    const en = it[0], name = it[1], logo = it[2], group = it[3];
    if (!en) continue;
    rows.push('#EXTINF:-1 tvg-id="' + en + '" tvg-name="' + name + '" tvg-logo="' + logo + '" group-title="' + group + '",' + name);
    rows.push('https://cfg.m2027.icu/live91/s/' + encodeURIComponent(en));
  }
  return rows.join('\n') + '\n';
}

async function liveM3u(extra, env) {
  const name = extra ? 'all' : 'core';
  const kvKey = 'lm3u:v14:' + name;
  const staleKey = 'lm3u_stale:v14:' + name;
  const cacheKey = new Request('https://cfg.m2027.icu/__lm3u/v14/' + name);
  let stale = '';
  const primary = await kvRead(env, kvKey);
  if (m3uOk(primary.value)) return primary.value;
  const st = await kvRead(env, staleKey);
  if (st.ok && m3uOk(st.value)) stale = st.value;
  // 读 KV 失败且已有 stale：直接返回 stale，不再回源
  if (!primary.ok && stale) return stale;
  let body = '';
  try {
    body = await buildM3u(extra);
  } catch (e) { body = ''; }
  if (!body) {
    if (stale) return stale;
    try { const hit = await caches.default.match(cacheKey); if (hit) return await hit.text(); } catch (e) {}
    return '#EXTM3U\n';
  }
  if (env && env.CFGLOG) {
    const jobs = [
      env.CFGLOG.put(kvKey, body, { expirationTtl: LM3U_TTL }).catch(() => {})
    ];
    if (!stale) {
      jobs.push(env.CFGLOG.put(staleKey, body).catch(() => {}));
    }
    await Promise.allSettled(jobs);
  }
  try {
    await caches.default.put(cacheKey, new Response(body, {
      headers: { 'cache-control': 'max-age=1800', 'content-type': 'audio/x-mpegurl; charset=utf-8' }
    }));
  } catch (e) {}
  return body;
}
async function liveTxt(extra, env) {
  const m3u = await liveM3u(extra, env);
  const out = [];
  let group = '';
  let name = '';
  for (const line of m3u.split('\n')) {
    if (line.indexOf('#EXTINF') === 0) {
      const g = /group-title="([^"]*)"/.exec(line);
      const gv = g ? g[1] : '其他';
      const i = line.lastIndexOf(',');
      name = i >= 0 ? line.slice(i + 1).trim() : '';
      if (gv !== group) { if (out.length) out.push(''); out.push(gv + ',#genre#'); group = gv; }
    } else if (/^https?:/.test(line)) {
      out.push(name + ',' + line);
    }
  }
  return out.join('\n') + '\n';
}


/* ================= 1080P 精选（源自 suxuang 高清分组，实时拉取） ================= */
const L1080_SRC = 'https://raw.githubusercontent.com/suxuang/myIPTV/main/ipv4.m3u';
const L1080_GROUPS = ['央视高清', '卫视频道', '咪咕央视'];
const L1080_ENTRIES = [["浙江卫视","https://ali-m-l.cztv.com/channels/lantian/channel001/1080p.m3u8","1080P"],["浙江公共新闻","http://ali-m-l.cztv.com/channels/lantian/channel07/1080p.m3u8","1080P"],["浙江国际","https://ali-m-l.cztv.com/channels/lantian/channel010/1080p.m3u8","1080P"],["浙江少儿","https://ali-m-l.cztv.com/channels/lantian/channel008/1080p.m3u8","1080P"],["浙江教科","https://ali-m-l.cztv.com/channels/lantian/channel004/1080p.m3u8","1080P"],["浙江教科影视","http://ali-m-l.cztv.com/channels/lantian/channel04/1080p.m3u8","1080P"],["浙江新闻","https://ali-m-l.cztv.com/channels/lantian/channel007/1080p.m3u8?","1080P"],["浙江民生","https://ali-m-l.cztv.com/channels/lantian/channel006/1080p.m3u8?","1080P"],["浙江经济","https://ali-m-l.cztv.com/channels/lantian/channel003/1080p.m3u8?","1080P"],["浙江经济生活","https://ali-m-l.cztv.com/channels/lantian/channel003/1080p.m3u8","1080P"],["浙江钱江","https://ali-m-l.cztv.com/channels/lantian/channel002/1080p.m3u8?","1080P"],["浙江钱江都市","http://ali-xwl.cztv.com/live/channel021080Plxw.m3u8","1080P"],["浙江钱江频道","http://ali-m-l.cztv.com/channels/lantian/channel02/1080p.m3u8","1080P"],["RTDoc-Русский（俄语纪录）","https://rt-doc.rttv.com/dvr/rtdru/rtdru1080.m3u8","1080P"],["TraceSports","https://lightning-tracesport-samsungau.amagi.tv/playlist1080p.m3u8","1080P"],["WildEarth","https://wildearth-plex.amagi.tv/masterR1080p.m3u8","1080P"],["中国蓝新闻","http://ali-m-l.cztv.com/channels/lantian/channel009/1080p.m3u8","1080P"],["之江纪录","https://ali-m-l.cztv.com/channels/lantian/channel012/1080p.m3u8","1080P"],["CETV-3","http://ott.mobaibox.com/PLTV/3/224/3221227018/index.m3u8","高清频道"],["CGTN法语","http://espanol-liveali.cgtn.com/hls/LSveOGBaBw41Ea7ukkVAUdKQ220802LSTexu6xAuFH8VZNBLE1ZNEa220802cd.m3u8","高清频道"],["CGTN纪录","https://0472.org/hls/cgtnd.m3u8","高清频道"],["CGTN英语","https://0472.org/hls/cgtn.m3u8","高清频道"],["CGTN西语","https://0472.org/hls/cgtnx.m3u8","高清频道"],["CGTN记录","https://english-livetx.cgtn.com/hls/yypdjlctzb_hd.m3u8","高清频道"],["CGTN阿语","https://0472.org/hls/cgtna.m3u8","高清频道"],["CGTN","http://english-livetx.cgtn.com/hls/yypdyyctzb_hd.m3u8","高清频道"],["东南卫视","http://live.zohi.tv/video/s10001-fztv-3/index.m3u8","高清频道"],["东方卫视","http://bp-resource-dfl.bestv.cn/155/3/video.m3u8","高清频道"],["东方卫视4K","https://bp-resource-dfl.bestv.cn/148/3/video.m3u8","高清频道"],["人间卫视","https://5ddce30eb4b55.streamlock.net/bltvhd/bltv1/chunklist_w511254805.m3u8","高清频道"],["内蒙古卫视","http://play1-qk.nmtv.cn/live/1769652018126032.m3u8","高清频道"],["山西卫视","http://m3u8.channel.wsrtv.com.cn/cms/videos/nmip-media/channellive/channel7/playlist.m3u8","高清频道"],["延边卫视","https://srs.iyb983.cn/video/CYS/index.m3u8","高清频道"],["河北卫视","https://event.pull.hebtv.com/live/live101.m3u8","高清频道"],["湖南卫视","https://txmov2.a.kwimgs.com/bs3/video-hls/5199687338554291078_hlsb.m3u8","高清频道"],["青海卫视","https://hls-qhmh.lanzhousobey.cn/qhmh/mhds.m3u8","高清频道"],["黑龙江卫视","https://idclive.hljtv.com:4430/live/hljws_own.m3u8","高清频道"],["嘉兴新闻综合","http://live.zohi.tv/video/s10001-fztv-1/index.m3u8","高清频道"],["浙江休闲台","http://ali-m-l.cztv.com/channels/lantian/channel006/720p.m3u8","高清频道"],["浙江教育","http://ali-m-l.cztv.com/channels/lantian/channel04/720p.m3u8","高清频道"],["浙江数码时代","http://ali-m-l.cztv.com/channels/lantian/channel12/720p.m3u8","高清频道"],["浙江民生休闲","http://ali-vl.cztv.com/channels/lantian/channel006/360p.m3u8","高清频道"],["浙江留学","http://ali-vl.cztv.com/channels/lantian/channel009/360p.m3u8","高清频道"],["浙江经视","http://ali-m-l.cztv.com/channels/lantian/channel003/720p.m3u8","高清频道"],["浙江遂昌","http://l.cztvcloud.com/channels/lantian/SXsuichang1/720p.m3u8","高清频道"],["湖州公共民生","http://hzcm-live.media.hugd.com/1e6b554b9ab74513958c0e1ffe664d22/9acaa7634309494cb29a85eb12136607.m3u8?auth_key=2272900830-9a2389b8bf4e49d580d4ad807423d326-0-ea78a5c7a678c436263582d368f5009e","高清频道"],["湖州文化娱乐","http://hzcm-live.media.hugd.com/613c47f0ab0d4eaa98b21378d0db6ded/0051d31c9dd543a7825eea4e49675b2a.m3u8?auth_key=2277598059-0a5ebfa1c0dc4671b42a60810fc37039-0-fa625b7d1feab612062453c12e3c8887","高清频道"],["湖州新闻综合","http://hzcm-live.media.hugd.com/3f5fa7d64c7c46a38c6bd8ad35e836cc/65128273761b4731ae53729ea6dcf932.m3u8?auth_key=2277598215-9d21c15111244bea8d298c361d31a72e-0-d031198f58d44b0e91ba2e3f3b188865","高清频道"],["绍兴公共","http://live.shaoxing.com.cn/video/s10001-sxtv2/index.m3u8","高清频道"],["绍兴电视台公共","http://live.shaoxing.com.cn/video/s10001-sxtv2/index.m3u8?%E5%85%B3%E6%B3%A8%E5%BE%AE%E4%BF%A1%E5%85%AC%E4%BC%97%E5%8F%B7[%E6%99%B4%E5%9B%AD]","高清频道"],["东莞新闻综合","https://stream.sun0769.com/dgrtv1/mp4tv1_800/index.m3u8","高清频道"],["广州新闻","http://tencentplay.gztv.com/live/xinwen.m3u8?txSecret=d2c2db0b598c02ec1b5623728434d367&txTime=18d57929bd3","高清频道"],["广州综合","https://tencentplay.gztv.com/live/zonghes.m3u8?txSecret=439b0fd2cf766b363c93a59cbcbe1370&txTime=18d00acf488","高清频道"],["1987年春晚","https://txmov2.a.kwimgs.com/bs3/video-hls/5195746663405928031_hlsb.m3u8","高清频道"],["1988年春晚","https://txmov2.a.kwimgs.com/bs3/video-hls/5216575810935394655_hlsb.m3u8","高清频道"],["1989年春晚","https://txmov2.a.kwimgs.com/bs3/video-hls/5194620763762726260_hlsb.m3u8","高清频道"],["2024年春晚","https://p2.bdstatic.com/rtmp.liveshow.lss-user.baidubce.com/live/stream_bduid_6488563992_8982723413/merged_1707497046297_88536_25144_41936.m3u8","高清频道"],["Arirang","https://amdlive-ch01-ctnd-com.akamaized.net/arirang_1ch/smil:arirang_1ch.smil/chunklist_b3256000_sleng.m3u8","高清频道"],["BloombergAsia","https://epg.pw/stream/d2edf469b9079064a283f4b0811cbf6f2597ebbb3d08dcf77036a4b5a791b7cf.m3u8","高清频道"],["CNA","https://d2e1asnsl7br7b.cloudfront.net/7782e205e72f43aeb4a48ec97f66ebbe/index_5.m3u8","高清频道"],["NewTV动作电影","http://ott.mobaibox.com/PLTV/3/224/3221227606/index.m3u8","高清频道"],["Newsmax","http://nmxlive.akamaized.net/hls/live/529965/Live_1/index.m3u8","高清频道"],["RTArabic（阿语）","https://rt-arb.rttv.com/dvr/rtarab/playlist_4500Kb.m3u8","高清频道"],["RTBalkan（塞尔维亚语）","https://rt-srb.rttv.com/dvr/rtbalkan/playlist_4500Kb.m3u8","高清频道"],["RTDE（德语）","https://rt-ger.rttv.com/dvr/rtdeutsch/playlist_4500Kb.m3u8","高清频道"],["RTDocumentary（英语纪录）","https://rt-rtd.rttv.com/dvr/rtdoc/playlist_4500Kb.m3u8","高清频道"],["RTEspañol（西语）","https://rt-esp.rttv.com/dvr/rtesp/playlist_4500Kb.m3u8","高清频道"],["TVBS亚洲","http://38.64.72.148:80/hls/modn/list/4005/playlist.m3u8","高清频道"],["WionNews","https://d7x8z4yuq42qn.cloudfront.net/index_7.m3u8","高清频道"],["三明新闻综合","https://ls.qingting.fm/live/5022100/64k.m3u8","高清频道"],["上海第一财经","https://satellitepull.cnr.cn/live/wx32dycjgb/playlist.m3u8","高清频道"],["上虞文化影院","http://l.cztvcloud.com/channels/lantian/SXshangyu2/720p.m3u8","高清频道"],["上虞新商都","http://l.cztvcloud.com/channels/lantian/SXshangyu3/720p.m3u8","高清频道"],["上虞新闻综合","http://l.cztvcloud.com/channels/lantian/SXshangyu1/720p.m3u8?zzhed","高清频道"],["东丰","http://stream5.jlntv.cn/df/sd/live.m3u8?zjild","高清频道"],["东森超视","http://38.64.72.148:80/hls/modn/list/2013/chunklist1.m3u8","高清频道"],["东阳影视生活","http://l.cztvcloud.com/channels/lantian/SXdongyang1/720p.m3u8","高清频道"],["九台","http://stream10.jlntv.cn/jiutaitv/sd/live.m3u8?zjild","高清频道"],["九台综合","http://stream10.jlntv.cn/jiutaitv/sd/live.m3u8","高清频道"],["云和新闻综合","http://l.cztvcloud.com/channels/lantian/SXyunhe1/720p.m3u8?zzhed","高清频道"],["云霄综合","https://live.zzyxxw.com:2443/live/xwzh.m3u8","高清频道"],["井研综合","http://tvfile.jyrmt.cn/nmip-media/channellive/channel104452/playlist.m3u8","高清频道"],["亮剑","https://live.metshop.top/huya/30080238","高清频道"],["任丘综合","https://jwcdnqx.hebyun.com.cn/live/rqtv1/1500k/tzwj_video.m3u8","高清频道"],["余姚姚江文化","https://l.cztvcloud.com/channels/lantian/SXyuyao3/720p.m3u8","高清频道"],["余姚新闻综合","http://l.cztvcloud.com/channels/lantian/SXyuyao1/720p.m3u8","高清频道"],["余姚综合","https://l.cztvcloud.com/channels/lantian/SXyuyao1/720p.m3u8","高清频道"],["余杭未来E","http://l.cztvcloud.com/channels/lantian/SXyuhang3/720p.m3u8?zzhed","高清频道"],["余杭综合","http://l.cztvcloud.com/channels/lantian/SXyuhang1/720p.m3u8?zzhed","高清频道"],["使徒行者","https://live.metshop.top/huya/23734256","高清频道"],["倩女幽魂道道道","http://jsmov2.a.yximgs.com/bs3/video-hls/5216294367991385255_hlsb.m3u8","高清频道"],["兰溪新闻综合","http://l.cztvcloud.com/channels/lantian/SXlanxi1/720p.m3u8","高清频道"],["兴隆综合","https://jwcdnqx.hebyun.com.cn/live/xlzh/1500k/tzwj_video.m3u8","高清频道"],["兵团五师双河新闻综合","http://liveout.btzx.com.cn/62ds9e/4nxdih.m3u8?fbl=","高清频道"],["凤凰香港","https://epg.pw/stream/5f16dc7fc8aaaed3205516c63e4a8c24bca9dbba1181684244729cf574505b0e.m3u8","高清频道"],["剑阁综合","https://m3u8.channel.dzsm.com/nmip-media/channellive/channel105549/playlist.m3u8","高清频道"],["北京新闻","https://satellitepull.cnr.cn/live/wxbjxwgb/playlist.m3u8","高清频道"],["南京教科","http://nklive.nbs.cn/hls/75b3c462-b831-4de7-a34b-5d3221db2069/index.m3u8","高清频道"],["南京新闻综合","http://nklive.nbs.cn/hls/d511bc9d-a694-4453-b3a2-4fc842cc97a1/index.m3u8","高清频道"],["南国都市","http://tencentplay.gztv.com/live/nanguodushi.m3u8?txSecret=140110ae3d6c936a77f94c4f4d85b0d3&txTime=18d57929bd4","高清频道"],["南国都市4K","https://tencentplay.gztv.com/live/nanguodushi.m3u8?txSecret=550af55c0ea34ce492748481415b6dfa&txTime=1903e7b17de","高清频道"],["南宁影视娱乐","http://hls.nntv.cn/nnlive/YSYL_244.m3u8","高清频道"],["南宁都市生活","http://615bbf179ba53515dccad7b1da5d1ad9.livehwc3.cn/hls.nntv.cn/nnlive/WLSH_24.m3u8?sub_m3u8=true&edge_slice=true&user_session_id=2598844eaee8a4265e706fc14b3fc11d","高清频道"],["双辽","http://stream5.jlntv.cn/sl/sd/live.m3u8?zjild","高清频道"],["古县综合","https://l2fpdktp.live.sxmty.com/live/hls/e4c3b363cc4549788e2d983f403e07db/d99ce1eb686e41b9afc888110bd95aa7.m3u8?zshanxd","高清频道"],["句容党建","http://jrlive.jrntv.com/live/_definst_/dangjians/playlist.m3u8?%E5%85%B3%E6%B3%A8%E5%BE%AE%E4%BF%A1%E5%85%AC%E4%BC%97%E5%8F%B7[%E6%99%B4%E5%9B%AD]","高清频道"],["句容影院","http://jrlive.jrntv.com/live/_definst_/yingshis/chunklist_w1994429382.m3u8?zjiangsd","高清频道"],["句容生活","http://jrlive.jrntv.com/live/_definst_/shenghuos/playlist.m3u8?%E5%85%B3%E6%B3%A8%E5%BE%AE%E4%BF%A1%E5%85%AC%E4%BC%97%E5%8F%B7[%E6%99%B4%E5%9B%AD]","高清频道"],["台视新闻","http://38.64.72.148/hls/modn/list/4013/chunklist1.m3u8","高清频道"],["吉林乡村","https://satellitepull.cnr.cn/live/wxjlxcgb/playlist.m3u8","高清频道"],["名山综合","https://m3u8channel-bx.yunxya.com/nmip-media/channellive/channel104666/playlist.m3u8","高清频道"],["哈尔滨娱乐","https://stream.hrbtv.net/ylpd/sd/live.m3u8","高清频道"],["哈尔滨影视","http://stream.hrbtv.net/yspd/sd/live.m3u8?zheild","高清频道"],["哈尔滨生活","http://stream.hrbtv.net/shpd/sd/live.m3u8?zheild","高清频道"],["哈尔滨资讯","http://stream.hrbtv.net/zxpd/sd/live.m3u8","高清频道"],["哈尔滨都市咨询","http://stream.hrbtv.net/zxpd/sd/live.m3u8?zheild","高清频道"],["天祝综合","https://play.kankanlive.com/live/1656487214793905.m3u8","高清频道"],["太谷新闻综合","https://p2.vzan.com/slowlive/596867413819827251/live.m3u8?zbid=1725814272&tpid=1516989100&type=0","高清频道"],["夹江新闻综合","http://tvfile.jjrm.org.cn/nmip-media/channellive/channel106282/playlist.m3u8?zsicd","高清频道"],["定襄综合","http://lbyzztfe.live.sxmty.com/live/hls/645ff4c60e0a49f0a203abbd73dd8be9/0720e665f10f48e98c9639f4f492fb4a-1.m3u8?zshanxd","高清频道"],["嵊州新闻综合","http://l.cztvcloud.com/channels/lantian/SXshengzhou1/720p.m3u8?zzhed#http://l.cztvcloud.com/channels/lantian/SXshengzhou1/720p.m3u8","高清频道"],["嵊泗综合","http://l.cztvcloud.com/channels/lantian/SXshengsi1/720p.m3u8","高清频道"],["平泉综合","https://jwcdnqx.hebyun.com.cn/live/pqzh/1500k/tzwj_video.m3u8","高清频道"],["平湖新闻综合","http://l.cztvcloud.com/channels/lantian/SXpinghu1/720p.m3u8?zzhed","高清频道"],["平湖民生休闲","http://l.cztvcloud.com/channels/lantian/SXpinghu2/720p.m3u8","高清频道"],["平遥新闻综合","https://tntgjhjb.live.sxmty.com/live/hls/3a4585ac11ec4e1bb07b419101b370c3/baf63e2b313440c2a25d7859f9b73b05-1.m3u8?zshanxd","高清频道"],["广元公共","https://m3u8.channel.dzsm.com/nmip-media/channellive/channel101257/playlist.m3u8","高清频道"],["广元综合","https://m3u8.channel.dzsm.com/nmip-media/channellive/channel100999/playlist.m3u8","高清频道"],["广德生活","https://live.gdtv.ah.cn/live/newsTV.m3u8","高清频道"],["广西国际","https://hlscdn.liangtv.cn/live/0234c48e0bc24fe1b41b9999a253e581/1075ee38e04f490690f6a36a16e09c79.m3u8","高清频道"],["庆元新闻综合","http://l.cztvcloud.com/channels/lantian/SXqingyuan1/720p.m3u8?fbl=","高清频道"],["庆元综合","http://l.cztvcloud.com/channels/lantian/SXqingyuan1/720p.m3u8?zzhed?","高清频道"],["延边2","http://stream5.jlntv.cn/wq/playlist.m3u8","高清频道"],["开化国家公园","http://l.cztvcloud.com/channels/lantian/SXkaihua2/720p.m3u8zzhed","高清频道"],["开化新闻综合","http://l.cztvcloud.com/channels/lantian/SXkaihua1/720p.m3u8?zzhed","高清频道"],["德惠综合","http://stream11.jlntv.cn/dehuitv/sd/live.m3u8","高清频道"],["怀仁综合","https://1yp7hc5p.live.sxmty.com/live/hls/bff8529922344209985b6e49baa9555a/efa2543628fc4a7ea93d3d6c975f77dc-1.m3u8","高清频道"],["我是特种兵之利刃出鞘","https://live.metshop.top/yy/37999586","高清频道"],["敦化一套","http://stream8.jlntv.cn/dhtv/playlist.m3u8","高清频道"],["文山州公共","http://m3u8.channel.wsrtv.com.cn/cms/videos/nmip-media/channellive/channel8/playlist.m3u8","高清频道"],["文山州新闻综合","http://m3u8.channel.wsrtv.com.cn/cms/videos/nmip-media/channellive/channel7/playlist.m3u8?zyund","高清频道"],["文成新闻综合","http://l.cztvcloud.com/channels/lantian/SXwencheng1/720p.m3u8","高清频道"],["文成综合","http://l.cztvcloud.com/channels/lantian/SXwencheng1/720p.m3u8?zzhed","高清频道"],["新昌新闻综合","https://l.cztvcloud.com/channels/lantian/SXxinchang1/720p.m3u8","高清频道"],["新昌生活","http://l.cztvcloud.com/channels/lantian/SXxinchang2/720p.m3u8","高清频道"],["新沂新闻","http://live.xysrmt.cn/xwzh/sd/live.m3u8?zjiangsd\"","高清频道"],["新沂生活","http://live.xysrmt.cn/shpd/sd/live.m3u8?zjiangsd","高清频道"],["新闻综合","https://m3u8channel.yunxya.com/nmip-media/channellive/channel100028/playlist.m3u8","高清频道"],["旺苍新闻综合","http://channel.wcrmt.cn:80/nmip-media/channellive/channel105268/playlist.m3u8","高清频道"],["昌黎综合","https://jwcdnqx.hebyun.com.cn/live/clzhpd/1500k/tzwj_video.m3u8","高清频道"],["春晚2025","https://res.cctvnews.cctv.com/video/3005/record/cctv/merge1/133396667284143308839013005/8fbd6180bdef4da19f6155cf6b4652e1-4.m3u8","高清频道"],["晋江电视台","http://stream.jinjiang.tv/1/sd/live.m3u8?zfud","高清频道"],["普陀电视台","http://l.cztvcloud.com/channels/lantian/SXputuo1/720p.m3u8","高清频道"],["朝天综合","https://m3u8.channel.dzsm.com/nmip-media/channellive/channel104601/playlist.m3u8","高清频道"],["松阳综合","http://l.cztvcloud.com/channels/lantian/SXsongyang1/720p.m3u8?zzhed?","高清频道"],["柳河","http://stream5.jlntv.cn/lh/sd/live.m3u8?zjild","高清频道"],["桦甸","http://stream10.jlntv.cn/huadian/sd/live.m3u8?zjild","高清频道"],["梨园","https://dxtx.hntv.tv/live/lypd.m3u8?txSecret=10c771842a0be59e8b575d765173ec96&txTime=7B923E0A&wsSecret=41543190cdf375f1c73207222bb96542&wsTime=1769313549","高清频道"],["武义新闻综合","http://l.cztvcloud.com/channels/lantian/SXwuyi1/720p.m3u8","高清频道"],["武汉一台新闻综合","https://ls.qingting.fm/live/20198/64k.m3u8","高清频道"],["永嘉新闻综合","http://l.cztvcloud.com/channels/lantian/SXyongjia1/720p.m3u8","高清频道"],["永昌综合","https://play.kankanlive.com/live/1652755738635915.m3u8","高清频道"],["汪清","http://stream5.jlntv.cn/wq/sd/live.m3u8?zjild","高清频道"],["汪清综合","http://stream5.jlntv.cn/wq/sd/live.m3u8","高清频道"],["汶川新闻综合","http://file.ysxtv.cn/cms/videos/nmip-media/channellive/channel4/playlist.m3u8?zsicd#rtmp://tv.mcrm.org.cn:1935/channellive/tv01","高清频道"],["汾西综合","https://qmmqvzoz.live.sxmty.com/live/hls/f24f8a390c084386a564074c9260100c/be3fdf07606145739ab2c4b80fe0136a.m3u8?zshanxd","高清频道"],["沐川综合","http://file.ysxtv.cn/cms/videos/nmip-media/channellive/channel4/playlist.m3u8?zsicd","高清频道"],["河北4K","https://event.pull.hebtv.com:443/live/live101.m3u8","高清频道"],["河北农民","https://ls.qingting.fm/live/1650/64k.m3u8","高清频道"],["泸县新闻综合","http://lxfile.lxxcb.cn/nmip-media/channellive/channel103799/playlist.m3u8","高清频道"],["洞头综合","http://l.cztvcloud.com/channels/lantian/SXdongtou1/720p.m3u8","高清频道"],["海宁新闻综合","https://p2hs.vzan.com/slowlive/317913155078575177/live.m3u8","高清频道"],["清河经济综艺","https://jwcdnqx.hebyun.com.cn/live/qinghe1/1500k/tzwj_video.m3u8","高清频道"],["港台电视31","https://cdn5.163189.xyz/live/rthk31/stream.m3u8","高清频道"],["港台电视32","https://cdn5.163189.xyz/live/rthk32/stream.m3u8","高清频道"],["滦平新闻","http://jwplay.hebyun.com.cn/live/LPTV001/1500k/tzwj_video.m3u8","高清频道"],["灌阳新闻综合","https://ls.qingting.fm/live/5043/64k.m3u8","高清频道"],["特种兵之火凤凰","https://live.metshop.top/huya/29982636","高清频道"],["狂飙","https://live.metshop.top/yy/1355142167","高清频道"],["珲春新闻","http://stream8.jlntv.cn/hctv/sd/live.m3u8?zjild","高清频道"],["甘南县综合","https://stream.hrbtv.net/zxpd/sd/live.m3u8","高清频道"],["甘肃经济","https://satellitepull.cnr.cn/live/wxgshhzs/playlist.m3u8","高清频道"],["甘肃都市","https://satellitepull.cnr.cn/live/wxgsdstb/playlist.m3u8","高清频道"],["白山公共","http://stream8.jlntv.cn/baishan2/playlist.m3u8?zjild","高清频道"],["白银综合","http://play.kankanlive.com/live/1720408089419110.m3u8","高清频道"],["知否知否","https://live.metshop.top/yy/21881901","高清频道"],["磐石","http://stream5.jlntv.cn/ps/sd/live.m3u8?zjild","高清频道"],["祁门综合","http://zbbf2.ahbztv.com/live/416.m3u8?zanhd","高清频道"],["福州少儿","http://live.zohi.tv/video/s10001-fztv-4/index.m3u8","高清频道"],["福州生活","http://live.zohi.tv:80/video/s10001-fztv-3/index.m3u8","高清频道"],["福建新闻","http://satellitepull.cnr.cn/live/wx32fjxwgb/playlist.m3u8","高清频道"],["福建经济","http://satellitepull.cnr.cn/live/wx32fjdnjjgb/playlist.m3u8","高清频道"],["第一财经","http://satellitepull.cnr.cn/live/wx32dycjgb/playlist.m3u8","高清频道"],["精品体育","https://epg.pw/stream/866a097a0907c9832440f8df38272dd555abf05200dfbafcc137e214c9b30ca7.m3u8","高清频道"],["精灵宝可梦","https://live.metshop.top/huya/23749096","高清频道"],["纬来体育","https://epg.pw/stream/8855a9936e37e608a0ec8a014cce1673dee9c5d68d560da376cc92e5edef2b25.m3u8","高清频道"],["缙云新闻综合","http://l.cztvcloud.com/channels/lantian/SXjinyun1/720p.m3u8","高清频道"],["缙云综合","http://l.cztvcloud.com/channels/lantian/SXjinyun1/720p.m3u8?zzhed?","高清频道"],["舒兰新闻","http://stream8.jlntv.cn/shulan/sd/live.m3u8?zjild","高清频道"],["舒兰新闻综合","http://stream8.jlntv.cn/shulan/sd/live.m3u8?_upt=332db6421699196585","高清频道"],["苍南新闻综合","https://l.cztvcloud.com/channels/lantian/SXcangnan1/720p.m3u8","高清频道"],["苏州4K","https://live-auth.51kandianshi.com/szgd/csztv4k_hd.m3u8","高清频道"],["苏州4k","https://live-auth.51kandianshi.com/szgd/csztv1.m3u8","高清频道"],["苏州文化生活","https://live-auth.51kandianshi.com/szgd/csztv3.m3u8","高清频道"],["苏州生活资讯","https://live-auth.51kandianshi.com/szgd/csztv5.m3u8","高清频道"],["苏州社会经济","https://live-auth.51kandianshi.com/szgd/csztv2.m3u8","高清频道"],["荆门新闻综合","https://stream.jmtv.com.cn/xwzh/playlist.m3u8?_upt=3e28e7271664278691","高清频道"],["荥经综合","https://m3u8channel-yj.yunxya.com/nmip-media/channellive/channel101140/playlist.m3u8","高清频道"],["营山电视台","http://file.ysxtv.cn/cms/videos/nmip-media/channellive/channel4/playlist.m3u8?zsicd#http://file.ysxtv.cn/cms/videos/nmip-media/channellive/channel4/playlist.m3u8","高清频道"],["萧山新闻综合","https://l.cztvcloud.com/channels/lantian/SXxiaoshan1/720p.m3u8","高清频道"],["萧山生活","https://l.cztvcloud.com/channels/lantian/SXxiaoshan2/720p.m3u8","高清频道"],["萧山综合","http://l.cztvcloud.com/channels/lantian/SXxiaoshan1/720p.m3u8","高清频道"],["衢江新闻综合","http://l.cztvcloud.com/channels/lantian/SXqujiang1/720p.m3u8?zzhed","高清频道"],["诸暨新闻综合","https://l.cztvcloud.com/channels/lantian/SXzhuji3/720p.m3u8","高清频道"],["象山综合","http://play-sh13.quklive.com/live/1702360350551252.m3u8?auth_key=2037107484-800189c57a5a44d3b823b60cf84f6756-0-a6f6828a62d5c167cff5e68735fa0d39","高清频道"],["足球频道","https://epg.pw/stream/c7df950876e6a1ceb8be74ee86f9f702cebbbae29f1d15124ef8f86fd43161cf.m3u8","高清频道"],["辉南新闻","http://stream5.jlntv.cn/hn/sd/live.m3u8?zjild","高清频道"],["辉南新闻综合","http://stream5.jlntv.cn/hn/sd/live.m3u8","高清频道"],["辽宁都市","https://ls.qingting.fm/live/1099/64k.m3u8","高清频道"],["通化县","http://stream5.jlntv.cn/thx/sd/live.m3u8?zjild","高清频道"],["遂昌综合","http://l.cztvcloud.com/channels/lantian/SXsuichang1/720p.m3u8?zzhed","高清频道"],["邢台生活","https://jwcdnqx.hebyun.com.cn/live/xtcsshpd/1500k/tzwj_video.m3u8","高清频道"],["邢台综合","https://jwplay.hebyun.com.cn:443/live/xtsrmtzs/1500k/tzwj_video.m3u8","高清频道"],["邯郸公共","https://jwcdnqx.hebyun.com.cn/live/hdgg/1500k/tzwj_video.m3u8","高清频道"],["邯郸新闻","https://jwcdnqx.hebyun.com.cn/live/hdxwzh/1500k/tzwj_video.m3u8","高清频道"],["邯郸科技教育","https://jwcdnqx.hebyun.com.cn/live/hdkj/1500k/tzwj_video.m3u8","高清频道"],["都市剧场","https://satellitepull.cnr.cn/live/wxcqxwgb/playlist.m3u8","高清频道"],["铜陵新闻综合","https://ls.qingting.fm/live/21303/64k.m3u8","高清频道"],["镇江二套社会民生","http://zjtv-wshls.homecdn.com/live/2aa16.m3u8","高清频道"],["镇江新闻综合","http://cm-wshls.homecdn.com/live/2aa50.m3u8","高清频道"],["长子综合","https://www.wxhcgbds.com:8081/channelTv/WXTV_1.m3u8?zshanxd","高清频道"],["长白山电视台","http://stream8.jlntv.cn/cbstv/sd/live.m3u8?zjild","高清频道"],["长白朝语","http://hplayer1.juyun.tv:80/camera/11344136.m3u8","高清频道"],["雅安新闻综合","https://play.yunxya.com/channellive/xinwen.m3u8","高清频道"],["青川综合","http://qcfile.qcrmt.com/nmip-media/channellive/channel100933/playlist.m3u8","高清频道"],["青田电视台","http://l.cztvcloud.com/channels/lantian/SXqingtian1/720p.m3u8","高清频道"],["靖宇","http://stream8.jlntv.cn/jytv/sd/live.m3u8?zjild","高清频道"],["韩国EBS少儿","http://ebsonairios.ebs.co.kr/ebsutablet500k/tablet500k/playlist.m3u8","高清频道"],["韩国电影1","https://stream.ads.ottera.tv/playlist.m3u8?network_id=595","高清频道"],["韩国电影2","https://stream.ads.ottera.tv/playlist.m3u8?network_id=743","高清频道"],["音乐现场","https://satellitepull.cnr.cn/live/wx32nmgyygb/playlist.m3u8","高清频道"],["黑龙江少儿","https://ls.qingting.fm/live/4972/64k.m3u8","高清频道"],["黑龙江新闻","https://ls.qingting.fm/live/4974/64k.m3u8","高清频道"],["龙井","http://stream8.jlntv.cn/ljtv/sd/live.m3u8?zjild","高清频道"],["龙泉新闻综合","http://l.cztvcloud.com/channels/lantian/SXlongquan1/720p.m3u8","高清频道"],["龙游新闻综合","https://l.cztvcloud.com/channels/lantian/SXlongyou1/720p.m3u8","高清频道"],["龙游生活娱乐","https://l.cztvcloud.com/channels/lantian/SXlongyou2/720p.m3u8","高清频道"],["龙门飞甲","http://jsmov2.a.yximgs.com/bs3/video-hls/5203346449046555193_hlsb.m3u8","高清频道"]];
async function live1080() {
  const rows = ['#EXTM3U'];
  for (const [nm, u, g] of L1080_ENTRIES) {
    rows.push('#EXTINF:-1 tvg-name="' + nm + '" group-title="' + g + '",' + nm);
    rows.push(u);
  }
  return rows.join('\n') + '\n';
}
function groupCatalogSites(sites) {
  if (!Array.isArray(sites)) return sites;
  const isLamp = (s) => s && s.name && String(s.name).indexOf('💡') >= 0;
  const isScan = (s) => s && s.name && String(s.name).indexOf('💡') < 0 && String(s.name).indexOf('免扫') >= 0;
  const lamps = sites.filter(isLamp);
  const scans = sites.filter(isScan);
  if (!lamps.length && !scans.length) return sites;
  const out = [];
  let placed = false;
  for (const s of sites) {
    if (isLamp(s) || isScan(s)) {
      if (!placed) { out.push(...lamps, ...scans); placed = true; }
      continue;
    }
    out.push(s);
  }
  return out;
}
async function mergeExtras(env, text) {
  try {
    if (!env || !env.DB) return text;
    let d = null;
    try { d = JSON.parse(text); } catch (e) { return text; }
    if (!d || typeof d !== 'object') return text;
    let changed = false;
    try {
      const row = await env.DB.prepare("SELECT v FROM meta WHERE k='extra_sites'").first();
      if (row && row.v) {
        const ex = JSON.parse(row.v);
        if (Array.isArray(ex) && ex.length) {
          if (!Array.isArray(d.sites)) d.sites = [];
          for (let i = ex.length - 1; i >= 0; i--) {
            const it = ex[i];
            if (!it || !it.key) continue;
            if (it.__del) {
              for (let k = d.sites.length - 1; k >= 0; k--) if (d.sites[k] && d.sites[k].key === it.key) d.sites.splice(k, 1);
              continue;
            }
            const idx = d.sites.findIndex((x) => x && x.key === it.key);
            if (idx >= 0) {
              const base = d.sites[idx];
              const merged = Object.assign({}, base, it);
              if (!merged.jar && base.jar) merged.jar = base.jar;
              d.sites[idx] = merged;
            } else d.sites.unshift(it);
          }
          changed = true;
        }
      }
    } catch (e) {}
    try {
      const row3 = await env.DB.prepare("SELECT v FROM meta WHERE k='site_order'").first();
      if (row3 && row3.v) {
        const ord = JSON.parse(row3.v);
        if (Array.isArray(ord) && ord.length && Array.isArray(d.sites)) {
          const smap = {};
          for (const s of d.sites) if (s && s.key) smap[s.key] = s;
          const out = [];
          const used = {};
          for (const k of ord) { const s = smap[k]; if (s && !used[k]) { out.push(s); used[k] = 1; } }
          for (const s of d.sites) if (!s || !s.key || !used[s.key]) out.push(s);
          d.sites = out;
          changed = true;
        }
      }
    } catch (e) {}
    try {
      if (Array.isArray(d.sites)) {
        const grouped = groupCatalogSites(d.sites);
        if (grouped.some((s, i) => s !== d.sites[i])) { d.sites = grouped; changed = true; }
      }
    } catch (e) {}
    try {
      const row2 = await env.DB.prepare("SELECT v FROM meta WHERE k='extra_lives'").first();
      if (row2 && row2.v) {
        const lv = JSON.parse(row2.v);
        if (Array.isArray(lv) && lv.length) {
          if (!Array.isArray(d.lives)) d.lives = [];
          for (let i = lv.length - 1; i >= 0; i--) {
            const it = lv[i];
            if (!it || !it.url) continue;
            if (it.__del) {
              for (let k = d.lives.length - 1; k >= 0; k--) if (d.lives[k] && d.lives[k].url === it.url) d.lives.splice(k, 1);
              continue;
            }
            const idx = d.lives.findIndex((x) => x && x.url === it.url);
            if (idx >= 0) d.lives[idx] = Object.assign({}, d.lives[idx], it);
            else d.lives.push(it);
          }
          changed = true;
        }
      }
    } catch (e) {}
    try {
      if (Array.isArray(d.lives)) {
        const before = d.lives.length;
        const seenL = new Set();
        d.lives = d.lives.filter((l) => {
          if (!l || !l.url) return false;
          if (seenL.has(l.url)) return false;
          seenL.add(l.url); return true;
        });
        if (d.lives.length !== before) changed = true;
      }
    } catch (e) {}
    try {
      if (env.CFGLOG) {
        const gv = await env.CFGLOG.get('site_groups');
        if (gv) {
          const gm = JSON.parse(gv);
          if (gm && typeof gm === 'object' && Array.isArray(d.sites)) {
            for (const s of d.sites) {
              if (s && s.key && gm[s.key]) s.group = String(gm[s.key]).slice(0, 20);
            }
            changed = true;
          }
        }
      }
    } catch (e) {}
    return changed ? JSON.stringify(d) : text;
  } catch (e) { return text; }
}

// ===== 站点名称后缀更新日期 =====
async function stampDates(env, text) {
  try {
    if (!env || !env.DB) return text;
    const on = await env.DB.prepare("SELECT v FROM meta WHERE k='site_date_on'").first();
    if (on && on.v === '0') return text;
    const row = await env.DB.prepare("SELECT v FROM meta WHERE k='site_dates'").first();
    if (!row || !row.v) return text;
    const dates = JSON.parse(row.v);
    const d = JSON.parse(text);
    if (!d || !Array.isArray(d.sites)) return text;
    let ch = false;
    for (const s of d.sites) {
      if (!s || !s.name) continue;
      if (/\s[·・]\s(\d{2}-\d{2}|内置|外部)$/.test(s.name)) continue;
      const blob = [s.api, s.ext, s.jar].join(' ');
      let f = null;
      const m1 = blob.match(/\/py\/([A-Za-z0-9_.\-]+\.py)/);
      if (m1) f = 'py/' + m1[1];
      else {
        const m2 = blob.match(/main\/((?:pkg|js)\/[A-Za-z0-9_.\-]+\.(?:py|js|json|m3u))/);
        if (m2) f = m2[1];
      }
      const dt = f && dates[f];
      if (dt) { s.name = s.name + ' · ' + dt.slice(5); ch = true; continue; }
      const m3 = blob.match(/(?:^|[^0-9])(20[2-3][0-9])(0[1-9]|1[0-2])([0-2][0-9])/);
      if (m3) { s.name = s.name + ' · ' + m3[2] + '-' + m3[3]; ch = true; continue; }
      if (String(s.api || '').indexOf('csp_') === 0) { s.name = s.name + ' · 内置'; ch = true; continue; }
      if (String(s.api || '').indexOf('http') === 0) { s.name = s.name + ' · 外部'; ch = true; }
    }
    return ch ? JSON.stringify(d) : text;
  } catch (e) { return text; }
}

// ===== 港澳台频道体检 =====
async function probeLite(u, ms) {
  const ac = new AbortController();
  const tm = setTimeout(() => ac.abort(), ms || 12000);
  try {
    const r = await fetch(u, { headers: { 'User-Agent': 'okhttp/3.12.0' }, signal: ac.signal });
    if (r.status !== 200) { try { r.body && r.body.cancel(); } catch (e) {} return false; }
    const t = await r.text();
    try { r.body && r.body.cancel(); } catch (e) {}
    if (t.indexOf('#EXTM3U') < 0) return false;
    for (const x of t.split('\n')) { const s = x.trim(); if (s && s[0] !== '#') return true; }
    return false;
  } catch (e) { return false; } finally { clearTimeout(tm); }
}

async function twCheck(env) {
  try {
    const m3u = (await env.CFGLOG.get('live_all')) || '';
    const lines = m3u.split('\n');
    const items = [];
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].indexOf('group-title="港澳台"') >= 0) {
        const n = lines[i].split(',').pop().trim();
        const u = (lines[i + 1] || '').trim();
        if (u.indexOf('http') === 0) items.push({ n: n, u: u });
      }
    }
    if (!items.length) return;
    let idx = parseInt((await env.CFGLOG.get('tw_idx')) || '0', 10);
    if (!(idx >= 0)) idx = 0;
    const PER = 22;
    const batch = [];
    for (let i = 0; i < Math.min(PER, items.length); i++) batch.push(items[(idx + i) % items.length]);
    let res = [];
    for (let i = 0; i < batch.length; i += 6) {
      const part = batch.slice(i, i + 6);
      const rr = await Promise.all(part.map(async (x) => {
        const gw = /^https?:\/\/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/.test(x.u) ? 1 : 0;
        const ok = await probeLite(x.u, 12000);
        return { n: x.n, ok: ok, gw: gw, ts: Date.now() };
      }));
      res = res.concat(rr);
    }
    let hist = {};
    try {
      const old = JSON.parse((await env.CFGLOG.get('tw_status')) || '{}');
      (old.list || []).forEach((x) => { hist[x.n] = x; });
    } catch (e) {}
    res.forEach((x) => { hist[x.n] = x; });
    const list = Object.keys(hist).map((k) => hist[k]).sort((a, b) => (a.ok === b.ok ? 0 : a.ok ? -1 : 1));
    await env.CFGLOG.put('tw_status', JSON.stringify({ ts: Date.now(), total: items.length, list: list }));
    await env.CFGLOG.put('tw_idx', String((idx + PER) % items.length));
  } catch (e) {}
}

// ===== 全局扫描：核心台线路巡检 =====
async function probeUrl(u, ms) {
  const ac = new AbortController();
  const tm = setTimeout(() => ac.abort(), ms || 9000);
  try {
    const r = await fetch(u, { headers: { 'User-Agent': 'okhttp/3.12.0' }, signal: ac.signal });
    if (r.status !== 200) { try { r.body && r.body.cancel(); } catch (e) {} return false; }
    const t = await r.text();
    if (t.indexOf('#EXTM3U') >= 0) {
      let seg = '';
      for (const x of t.split('\n')) { const s = x.trim(); if (s && s[0] !== '#') { seg = s; break; } }
      if (!seg) return false;
      let su = seg;
      if (!/^https?:\/\//.test(su)) { try { su = new URL(seg, u).href; } catch (e) { return false; } }
      const r2 = await fetch(su, { headers: { 'User-Agent': 'okhttp/3.12.0' }, signal: ac.signal });
      try { r2.body && r2.body.cancel(); } catch (e) {}
      return r2.status === 200 || r2.status === 206;
    }
    return t.length > 0;
  } catch (e) { return false; } finally { clearTimeout(tm); }
}

function core7List() {
  const txt = core7Body('plain');
  const chans = [];
  let cur = '';
  for (const l of txt.split('\n')) {
    if (l.startsWith('#EXTINF')) {
      const m = l.match(/tvg-name="([^"]+)"/);
      cur = m ? m[1] : '';
    } else if (l && l[0] !== '#' && cur) {
      chans.push([cur, l]);
      cur = '';
    }
  }
  const grp = new Map();
  for (const [n, u] of chans) {
    if (!grp.has(n)) grp.set(n, []);
    grp.get(n).push(u);
  }
  return grp;
}

async function scanCore(env, part) {
  const grp = core7List();
  const names = [...grp.keys()];
  const PER = 4;
  const parts = Math.max(1, Math.ceil(names.length / PER));
  const p = ((part % parts) + parts) % parts;
  const slice = names.slice(p * PER, (p + 1) * PER);
  let old = null;
  try { const v = await env.CFGLOG.get('live_pick'); if (v) old = JSON.parse(v); } catch (e) {}
  const map = (old && old.map) || {};
  let candPool = {};
  try { const v = await env.CFGLOG.get('cand_pool'); if (v) candPool = JSON.parse(v); } catch (e) {}
  const queue = slice.slice();
  const run = async () => {
    while (queue.length) {
      const n = queue.shift();
      const list = (grp.get(n) || []).slice(0, 2);
      let ok = false;
      for (const u of list) {
        if (await probeUrl(u)) { map[n] = u; ok = true; break; }
      }
      if (!ok) {
        const extra = (candPool[n] || []).map((x) => x.u).filter((u) => list.indexOf(u) < 0).slice(0, 2);
        for (const u of extra) {
          if (await probeUrl(u)) { map[n] = u; ok = true; break; }
        }
      }
    }
  };
  await Promise.all(Array.from({ length: 3 }, run));
  for (const k of Object.keys(map)) if (!grp.has(k)) delete map[k];
  const okN = names.filter((n) => map[n]).length;
  const ts = Date.now();
  try { await env.CFGLOG.put('live_pick', JSON.stringify({ ts, map })); } catch (e) {}
  try { await env.CFGLOG.put('scan_last', JSON.stringify({ ts, ok: okN, total: names.length })); } catch (e) {}
  return { ok: okN, total: names.length, part: p, parts };
}

function core7ByPick(pick) {
  const txt = core7Body('plain');
  const map = (pick && pick.map) || {};
  const blocks = [];
  let b = null;
  for (const l of txt.split('\n')) {
    if (l.startsWith('#EXTINF')) {
      const m = l.match(/tvg-name="([^"]+)"/);
      b = { name: m ? m[1] : '', lines: [l] };
      blocks.push(b);
    } else if (l && l[0] !== '#' && b) {
      b.lines.push(l); b = null;
    }
  }
  let body = '#EXTM3U\n';
  for (const bl of blocks) {
    if (!bl.name) continue;
    const u = map[bl.name];
    if (u) {
      const g = bl.name.indexOf('卫视') >= 0 ? '卫视' : '央视';
      body += '#EXTINF:-1 tvg-name="' + bl.name + '" group-title="' + g + '",' + bl.name + '\n' + u + '\n';
    } else {
      body += bl.lines.join('\n') + '\n';
    }
  }
  return body;
}

// ===== 公网源自动搜集 =====
function normChannel(raw) {
  let s = String(raw || '').trim();
  if (!s) return '';
  s = s.replace(/[\s\u3000]/g, '');
  s = s.replace(/[（(][^)）]*[)）]/g, '');
  s = s.replace(/(高清|超清|蓝光|标清|FHD|UHD|HD|SD|1080P|720P|4K)/gi, '');
  let m = s.match(/CCTV[-\s]?(\d{1,2})(\+)?/i);
  if (m) { const n = +m[1]; if (n >= 1 && n <= 17) return 'CCTV-' + n + (m[2] ? '+' : '') + 'HD'; }
  if (/CCTV5\+|CCTV体育赛事/i.test(s)) return 'CCTV-5+HD';
  const cn = ['一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六','十七'];
  let m2 = s.match(/央视(?:综合|财经|综艺|中文国际|体育赛事|体育|电影|军事农业|农业农村|电视剧|纪录|科教|戏曲|社会与法|新闻|少儿|音乐)?(十[一二三四五六七]|[一二三四五六七八九十])/);
  if (m2) { const i = cn.indexOf(m2[1]); if (i >= 0) return 'CCTV-' + (i + 1) + 'HD'; }
  const vs = ['湖南','浙江','东方','江苏','北京','广东','深圳','天津','山东','湖北','安徽','辽宁','河南','四川','重庆','黑龙江','吉林','河北','江西','广西','云南','贵州','陕西','山西','海南','宁夏','青海','新疆','西藏','内蒙古','东南','甘肃'];
  for (const v of vs) { if (s.indexOf(v + '卫视') >= 0) return v + '卫视'; }
  return '';
}

function parseSource(text) {
  const out = [];
  if (text.indexOf('#EXTINF') >= 0) {
    let cur = '';
    for (const l of text.split('\n')) {
      const s = l.trim();
      if (!s) continue;
      if (s.startsWith('#EXTINF')) {
        const n = s.match(/tvg-name="([^"]*)"/);
        const m = s.match(/,(.+)$/);
        cur = (n && n[1]) ? n[1] : (m ? m[1] : '');
      } else if (s[0] !== '#' && cur) {
        if (/^https?:\/\//i.test(s)) out.push([cur, s]);
        cur = '';
      }
    }
  } else {
    for (const l of text.split('\n')) {
      const s = l.trim();
      if (!s || s[0] === '#' || s.indexOf('#genre#') >= 0) continue;
      const i = s.indexOf(',http');
      if (i < 0) continue;
      out.push([s.slice(0, i), s.slice(i + 1)]);
    }
  }
  return out;
}

async function harvest(env) {
  let rot = null;
  try { const v = await env.CFGLOG.get('src_rot'); if (v) rot = JSON.parse(v); } catch (e) {}
  if (!rot || !Array.isArray(rot.list) || !rot.list.length) return { skip: 'no_src' };
  const idx = (rot.idx || 0) % rot.list.length;
  const src = rot.list[idx];
  rot.idx = (idx + 1) % rot.list.length;
  try { await env.CFGLOG.put('src_rot', JSON.stringify(rot)); } catch (e) {}
  let buf = null;
  try {
    const ac = new AbortController();
    const tm = setTimeout(() => ac.abort(), 20000);
    const r = await fetch(src, { headers: { 'User-Agent': 'okhttp/3.12.0' }, signal: ac.signal });
    clearTimeout(tm);
    if (!r.ok) return { src, fail: r.status };
    buf = await r.arrayBuffer();
  } catch (e) { return { src, err: String(e).slice(0, 50) }; }
  if (!buf || buf.byteLength > 4 * 1024 * 1024) return { src, big: buf ? buf.byteLength : 0 };
  let text = '';
  try { text = new TextDecoder('utf-8').decode(buf); } catch (e) { text = ''; }
  if (!text || text.indexOf('\ufffd') >= 0) { try { text = new TextDecoder('gbk').decode(buf); } catch (e) {} }
  const pairs = parseSource(text);
  let pool = {};
  try { const v = await env.CFGLOG.get('cand_pool'); if (v) pool = JSON.parse(v); } catch (e) {}
  let added = 0;
  for (const pr of pairs) {
    const c = normChannel(pr[0]);
    if (!c) continue;
    const arr = pool[c] || (pool[c] = []);
    if (arr.some((x) => x.u === pr[1])) continue;
    arr.push({ u: pr[1], ts: Date.now() });
    if (arr.length > 12) arr.splice(1, arr.length - 12);
    added++;
  }
  try { await env.CFGLOG.put('cand_pool', JSON.stringify(pool)); } catch (e) {}
  const names = Object.keys(pool);
  return { src: src.slice(0, 60), added, chans: names.length };
}

async function testCands(env, n) {
  let pool = {};
  try { const v = await env.CFGLOG.get('cand_pool'); if (v) pool = JSON.parse(v); } catch (e) {}
  let pick = { ts: 0, map: {} };
  try { const v = await env.CFGLOG.get('live_pick'); if (v) pick = JSON.parse(v); } catch (e) {}
  const have = pick.map || {};
  let cur = {};
  try { const v = await env.CFGLOG.get('cand_cur'); if (v) cur = JSON.parse(v); } catch (e) {}
  const names = Object.keys(pool);
  let gi = 0;
  try { const v = await env.CFGLOG.get('cand_gi'); if (v) gi = parseInt(v, 10) || 0; } catch (e) {}
  const start = gi % Math.max(1, names.length);
  const batch = [];
  for (let k = 0; k < names.length && batch.length < n; k++) {
    const name = names[(start + k) % names.length];
    const arr = pool[name] || [];
    if (!arr.length) continue;
    let i = cur[name] || 0;
    if (i >= arr.length) i = 0;
    const it = arr[i];
    cur[name] = i + 1;
    if (have[name] === it.u) continue;
    if (batch.some((x) => x[1] === it.u)) continue;
    batch.push([name, it.u]);
  }
  try { await env.CFGLOG.put('cand_cur', JSON.stringify(cur)); } catch (e) {}
  try { await env.CFGLOG.put('cand_gi', String((start + Math.max(1, batch.length)) % Math.max(1, names.length))); } catch (e) {}
  const detail = [];
  let okN = 0;
  const q2 = batch.slice();
  const run2 = async () => {
    while (q2.length) {
      const t = q2.shift();
      const ok = await probeUrl(t[1], 6000);
      detail.push([t[0], ok ? 1 : 0, String(t[1]).slice(0, 48)]);
      if (ok) { have[t[0]] = t[1]; okN++; }
    }
  };
  await Promise.all(Array.from({ length: 4 }, run2));
  pick.map = have;
  pick.ts = Date.now();
  try { await env.CFGLOG.put('live_pick', JSON.stringify(pick)); } catch (e) {}
  return { tested: batch.length, ok: okN, chans: names.length, detail: detail };
}

// ===== 轮播影院：房间池轮测 =====
async function rotScan(env, n) {
  let rooms = [];
  try { const v = await env.CFGLOG.get('rot_rooms'); if (v) rooms = JSON.parse(v); } catch (e) {}
  if (!Array.isArray(rooms) || !rooms.length) return { skip: 1 };
  let ok = [];
  try { const v = await env.CFGLOG.get('rot_ok'); if (v) ok = JSON.parse(v); } catch (e) {}
  if (!Array.isArray(ok)) ok = [];
  let idx = 0;
  try { const v = await env.CFGLOG.get('rot_idx'); if (v) idx = parseInt(v, 10) || 0; } catch (e) {}
  const batch = [];
  for (let i = 0; i < n && i < rooms.length; i++) {
    const r = rooms[(idx + i) % rooms.length];
    if (r && r[2]) batch.push(r);
  }
  idx = (idx + batch.length) % rooms.length;
  try { await env.CFGLOG.put('rot_idx', String(idx)); } catch (e) {}
  const seen = new Set(ok.map((x) => x && x.u));
  let addN = 0;
  for (const r of batch) {
    const u = 'https://live.metshop.top/' + r[1] + '/' + r[2];
    if (seen.has(u)) continue;
    if (await probeUrl(u, 6000)) { ok.push({ n: String(r[0] || r[2]), u: u, ts: Date.now() }); seen.add(u); addN++; }
  }
  if (ok.length > 200) ok = ok.slice(-200);
  try { await env.CFGLOG.put('rot_ok', JSON.stringify(ok)); } catch (e) {}
  return { tested: batch.length, add: addN, total: ok.length };
}

function rotBody(ok, existing) {
  if (!Array.isArray(ok) || !ok.length) return '';
  let body = '';
  for (const x of ok) {
    if (!x || !x.u) continue;
    if (existing && existing.indexOf(x.u) >= 0) continue;
    body += '#EXTINF:-1 tvg-name="' + x.n + '" group-title="轮播影院",' + x.n + '\n' + x.u + '\n';
  }
  return body;
}


// ===== B 站 DASH MPD（Cookie 只存 D1 meta，不写入公开配置；MPD 由电视端 py 上传 KV） =====
let __biliCkCache = { v: '', ts: 0 };
async function biliCookie(env) {
  const now = Date.now();
  if (__biliCkCache.v && now - __biliCkCache.ts < 60000) return __biliCkCache.v;
  try {
    const row = await env.DB.prepare("select v from meta where k='bili_cookie_private'").first();
    let ck = row && row.v ? String(row.v) : '';
    if (ck && ck.indexOf('buvid3=') < 0) ck += '; buvid3=F07F9503-56DE-CA3E-C065-02C10469EA6070626infoc';
    if (ck) __biliCkCache = { v: ck, ts: now };
    return ck;
  } catch (e) { return ''; }
}
async function biliCardOk(env, url) {
  let mode = 'card';
  try { const r = await env.DB.prepare("SELECT v FROM meta WHERE k = 'mode'").first(); if (r && r.v) mode = r.v; } catch (e) {}
  if (mode !== 'card') return true;
  const raw = String(url.searchParams.get('t') || url.searchParams.get('code') || '').trim().toUpperCase();
  if (!raw) return false;
  let lookupCode = raw, row = null;
  try { row = await env.DB.prepare('SELECT data FROM cards WHERE code = ?').bind(raw).first(); } catch (e) {}
  if (!row && typeof CARD_ALIAS !== 'undefined' && CARD_ALIAS[raw]) {
    lookupCode = CARD_ALIAS[raw];
    try { row = await env.DB.prepare('SELECT data FROM cards WHERE code = ?').bind(lookupCode).first(); } catch (e) {}
  }
  if (!row) return false;
  try {
    const c = JSON.parse(row.data);
    if (!c || c.tv || c.on === false || c.ban || (c.exp && c.exp < Date.now())) return false;
    return true;
  } catch (e) { return false; }
}
async function biliCookieRoute(env, request, url) {
  if (!(await biliCardOk(env, url))) return new Response('forbidden', { status: 403, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
  const ck = await biliCookie(env);
  return new Response(ck, { status: ck ? 200 : 404, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'access-control-allow-origin': '*' } });
}
async function biliMpdRoute(request, env, url) {
  const baseHdr = { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'access-control-allow-origin': '*' };
  const id = String(url.searchParams.get('id') || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48);
  if (!id) return new Response('bad id', { status: 400, headers: baseHdr });
  if (!(await biliCardOk(env, url))) return new Response('forbidden', { status: 403, headers: baseHdr });
  if (request.method === 'POST' || request.method === 'PUT') {
    const body = await request.text();
    if (body.length < 100 || body.length > 500000) return new Response('bad mpd size', { status: 400, headers: baseHdr });
    try {
      await env.DB.prepare("INSERT OR REPLACE INTO meta(k,v) VALUES(?,?)").bind('bm:' + id, body).run();
    } catch (e) { return new Response('db error', { status: 500, headers: baseHdr }); }
    const t = String(url.searchParams.get('t') || '').trim();
    const out = 'https://cfg.m2027.icu/bili/mpd.mpd?id=' + id + (t ? '&t=' + encodeURIComponent(t) : '');
    return new Response(out, { status: 200, headers: baseHdr });
  }
  let v = '';
  try {
    const row = await env.DB.prepare('SELECT v FROM meta WHERE k = ?').bind('bm:' + id).first();
    v = (row && row.v) || '';
  } catch (e) { v = ''; }
  if (!v) return new Response('mpd not found', { status: 404, headers: baseHdr });
  return new Response(v, { status: 200, headers: Object.assign({}, baseHdr, { 'content-type': 'application/dash+xml; charset=utf-8' }) });
}

async function apkReport(request, env, url) {
  const cors = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST, GET, OPTIONS', 'access-control-allow-headers': 'content-type' };
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  let d = {};
  try {
    if (request.method === 'POST') {
      const txt = await request.text();
      if (txt && txt.length < 20000) { try { d = JSON.parse(txt); } catch (e) { d = {}; } }
    }
  } catch (e) {}
  if (!d || typeof d !== 'object') d = {};
  if (request.method === 'GET' || request.method === 'HEAD') {
    for (const [k, v] of url.searchParams) if (!(k in d)) d[k] = v;
  }
  const clean = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, n);
  const ts = Date.now();
  const item = {
    at: ts,
    type: clean(d.type || 'issue', 24),
    msg: clean(d.msg, 300),
    channel: clean(d.channel, 80),
    url: clean(d.url, 320),
    extra: clean(d.extra, 200),
    dev: clean(d.dev, 60),
    ver: clean(d.ver, 40),
    android: clean(d.android, 30),
    ip: clean(request.headers.get('cf-connecting-ip') || '', 80)
  };
  try {
    if (env && env.DB) {
      const isHb = item.type === 'heartbeat';
      const key = (isHb ? 'apkhb:' : 'apkreport:') + String(ts).padStart(15, '0') + ':' + Math.random().toString(36).slice(2, 8);
      await env.DB.prepare('INSERT INTO meta(k,v) VALUES(?,?)').bind(key, JSON.stringify(item)).run();
      if (Math.random() < 0.15) {
        try {
          const oldRows = (await env.DB.prepare("SELECT k FROM meta WHERE k LIKE 'apkreport:%' ORDER BY k DESC LIMIT 50 OFFSET 300").all()).results || [];
          for (const r of oldRows) await env.DB.prepare('DELETE FROM meta WHERE k = ?').bind(r.k).run();
        } catch (e) {}
        try {
          const oldHb = (await env.DB.prepare("SELECT k FROM meta WHERE k LIKE 'apkhb:%' ORDER BY k DESC LIMIT 30 OFFSET 30").all()).results || [];
          for (const r of oldHb) await env.DB.prepare('DELETE FROM meta WHERE k = ?').bind(r.k).run();
        } catch (e) {}
      }
    }
  } catch (e) {}
  return Response.json({ ok: true, at: ts }, { headers: Object.assign({ 'cache-control': 'no-store' }, cors) });
}


// ===== TAO安全管家：好应用分享（APK 上传到 KV，随机链接取回） =====
/* TAO 分享密钥只放 Worker Secret（TAO_SHARE_KEY），不再写入公开仓库 */
function taoShareJson(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'access-control-allow-origin': '*' }
  });
}
function taoShareEq(a, b) {
  const x = String(a || ''), y = String(b || '');
  let diff = x.length ^ y.length;
  const n = Math.max(x.length, y.length);
  for (let i = 0; i < n; i++) diff |= (x.charCodeAt(i) || 0) ^ (y.charCodeAt(i) || 0);
  return diff === 0;
}
function taoShareAuth(request, env) {
  const key = String((env && env.TAO_SHARE_KEY) || '').trim();
  if (!key) return false;
  return taoShareEq(request.headers.get('x-tao-share-key') || '', key);
}
async function handleTaoShare(request, env, url) {
  if (!env.CFGLOG) return taoShareJson({ ok: false, error: 'kv_not_bound' }, 500);
  try {
    if (url.pathname === '/taosec/share' && request.method === 'POST') {
      if (!taoShareAuth(request, env)) return taoShareJson({ ok: false, error: 'unauthorized' }, 401);
      const maxBytes = 24 * 1024 * 1024;
      const len = Number(request.headers.get('content-length') || 0);
      if (!len || len <= 0) return taoShareJson({ ok: false, error: 'empty' }, 400);
      if (len > maxBytes) return taoShareJson({ ok: false, error: 'too_large' }, 413);
      let buf;
      try { buf = await request.arrayBuffer(); } catch (e) { return taoShareJson({ ok: false, error: 'read_failed' }, 400); }
      if (!buf || buf.byteLength <= 0 || buf.byteLength > maxBytes) return taoShareJson({ ok: false, error: 'too_large' }, 413);
      let fname = '';
      try { fname = decodeURIComponent(request.headers.get('x-file-name') || 'app.apk'); } catch (e) { fname = request.headers.get('x-file-name') || 'app.apk'; }
      fname = String(fname).replace(/[\\/:*?"<>|\r\n]/g, '_').slice(-120) || 'app.apk';
      let label = '';
      try { label = decodeURIComponent(request.headers.get('x-apk-label') || ''); } catch (e) { label = ''; }
      label = String(label).slice(0, 100);
      const pkg = String(request.headers.get('x-apk-pkg') || '').slice(0, 120);
      const ver = String(request.headers.get('x-apk-version') || '').slice(0, 60);
      const sha = String(request.headers.get('x-sha256') || '').slice(0, 64);
      const ts = Date.now();
      const rnd = Array.from(crypto.getRandomValues(new Uint8Array(6))).map(b => b.toString(16).padStart(2, '0')).join('');
      const id = ts.toString(36) + '-' + rnd;
      try {
        await env.CFGLOG.put('tao:apk:' + id, buf, { metadata: { name: fname, label, pkg, ver, sha, size: buf.byteLength, ts } });
        const meta = { id, name: fname, label, pkg, ver, sha, size: buf.byteLength, ts, url: 'https://cfg.m2027.icu/taosec/get/' + id };
        await env.CFGLOG.put('tao:meta:' + id, JSON.stringify(meta));
        return taoShareJson({ ok: true, id, url: meta.url, size: meta.size });
      } catch (e) {
        return taoShareJson({ ok: false, error: 'storage_unavailable', msg: '存储暂时不可用，请稍后重试' }, 503);
      }
    }
    if (url.pathname === '/taosec/list' && request.method === 'GET') {
      if (!taoShareAuth(request, env)) return taoShareJson({ ok: false, error: 'unauthorized' }, 401);
      const r = await env.CFGLOG.list({ prefix: 'tao:meta:', limit: 60 });
      const arr = [];
      for (const k of (r.keys || [])) {
        const v = await env.CFGLOG.get(k.name, 'json').catch(() => null);
        if (v) arr.push(v);
      }
      arr.sort((a, b) => (b.ts || 0) - (a.ts || 0));
      return taoShareJson({ ok: true, list: arr });
    }
    if (url.pathname.startsWith('/taosec/get/') && request.method === 'GET') {
      const id = url.pathname.slice('/taosec/get/'.length).replace(/[^a-zA-Z0-9-]/g, '');
      if (!id) return new Response('not found', { status: 404 });
      let meta = null;
      try { meta = await env.CFGLOG.get('tao:meta:' + id, 'json'); } catch (e) {}
      let buf = null;
      try { buf = await env.CFGLOG.get('tao:apk:' + id, 'arrayBuffer'); } catch (e) {}
      if (!buf) return new Response('not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
      const name = (meta && meta.name) ? String(meta.name) : (id + '.apk');
      const ascii = name.replace(/[^\x20-\x7e]/g, '_').replace(/["\\]/g, '_');
      return new Response(buf, {
        headers: {
          'content-type': 'application/vnd.android.package-archive',
          'content-length': String(buf.byteLength),
          'content-disposition': 'attachment; filename="' + ascii + '"; filename*=UTF-8\'\'' + encodeURIComponent(name),
          'cache-control': 'public, max-age=31536000, immutable',
          'access-control-allow-origin': '*'
        }
      });
    }
    return new Response('not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  } catch (e) {
    return taoShareJson({ ok: false, error: String(e && e.message || e).slice(0, 160) }, 500);
  }
}


// ===== 巷尾烟花播放器远程诊断（只读上报 + 后台查看） =====
function playDiagOut(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store, max-age=0', 'access-control-allow-origin': '*' }
  });
}
function playDiagAnalyze(r) {
  const out = [];
  const add = (code, text, level) => { if (!out.some(x => x.code === code)) out.push({ code, text, level: level || 'warn' }); };
  const fps = Number(r.fps || 0), w = Number(r.width || 0), drops = Number(r.droppedFrames || 0);
  if (r.engine === 'mpv') {
    if (/copy/i.test(String(r.hwdec || '')) || String(r.hwdec || '').indexOf('mediacodec-copy') >= 0) add('mpv_copy', 'mpv 正在用 mediacodec-copy 复制帧，电视 4K 容易卡成幻灯片，建议改走硬件直出内核');
    if (r.softwareDecode === true) add('software_decode', '正在用软件解码，4K 容易变成幻灯片，建议恢复硬件解码');
    if (w > 0 && w < 1280 && r.state === 'playing') add('zero_or_small_size', '播放信息里的视频宽高异常（' + (r.width || 0) + 'x' + (r.height || 0) + '），可能是解码器没有正确输出画面');
    if (w === 0 && r.state === 'playing') add('zero_size', 'mpv 报告视频宽高为 0x0，解码输出可能异常');
    if (fps > 0 && fps < 24 && w >= 1920) add('low_fps', '实际输出只有 ' + fps.toFixed(1) + ' 帧，低于 24 帧，画面会卡成幻灯片');
    if (drops > 30) add('many_drops', '已丢帧 ' + drops + ' 帧，解码或渲染跟不上');
  }
  if (r.engine === 'media3') {
    const dec = String(r.decoder || '').toLowerCase();
    if (dec && /(c2\.android|ffmpeg|software|sw)/.test(dec) && !/mediacodec|amlogic|hisilicon|rockchip|mali/i.test(dec)) add('software_decoder', 'Media3 在用软件解码器 ' + dec + '，4K 会卡成幻灯片，需要硬件直出或切 VLC');
    if (w >= 2560 && fps > 0 && fps < 24) add('low_fps', '4K 实际输出只有 ' + fps.toFixed(1) + ' 帧，画面会卡');
    if (drops > 30) add('many_drops', '已丢帧 ' + drops + ' 帧');
  }
  if (r.engine === 'vlc' || r.engine === 'media3' || r.engine === 'mpv') {
    if (r.audioOk === false && r.state === 'playing') add('no_audio', '状态显示正在播放但没有实际音频输出，请检查音频解码/下混或切 VLC');
    if (r.audioCodec && r.audioOutput === 'none') add('no_audio_out', '音轨是 ' + r.audioCodec + '，但没有检测到音频输出');
  }
  if (r.error) add('play_error', '播放报错：' + String(r.error).slice(0, 120));
  if (r.dolbyVision === false && /杜比视界|dolby|dovi|dvhe|dvh1/i.test(String(r.title || '') + ' ' + String(r.codec || ''))) add('dolby_badge_miss', '片源带杜比特征但角标没有识别出来');
  return out;
}
const PLAY_DEVICE_ALIASES = {
  'xw_43bc6b22438a453f': 'M200',
};
let playReportsTableReady = false;
async function ensurePlayReportsTable(env) {
  if (playReportsTableReady) return;
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS play_reports (id TEXT PRIMARY KEY, report TEXT NOT NULL, updated_at INTEGER NOT NULL)').run();
  playReportsTableReady = true;
}
async function handlePlayReport(request, env) {
  if (request.method === 'OPTIONS') return playDiagOut({ ok: true });
  if (request.method !== 'POST') return playDiagOut({ ok: false, error: 'method_not_allowed' }, 405);
  if (!env || !env.DB) return playDiagOut({ ok: false, error: 'db_not_bound' }, 500);
  const cl = Number(request.headers.get('content-length') || 0);
  if (cl > 32768) return playDiagOut({ ok: false, error: 'too_large' }, 413);
  let b = null;
  try { b = await request.json(); } catch (e) { return playDiagOut({ ok: false, error: 'bad_json' }, 400); }
  if (!b || typeof b !== 'object') return playDiagOut({ ok: false, error: 'bad_body' }, 400);
  const cut = (v, n) => String(v == null ? '' : v).slice(0, n || 160);
  const num = (v) => Number.isFinite(Number(v)) ? Number(v) : 0;
  const id = (cut(b.deviceId, 64).replace(/[^a-zA-Z0-9_-]/g, '')) || 'unknown';
  const aliasName = PLAY_DEVICE_ALIASES[id] || '';
  const now = Date.now();
  const report = {
    deviceId: id,
    deviceName: aliasName || cut(b.deviceName, 80),
    model: cut(b.model, 80),
    brand: cut(b.brand, 40),
    android: cut(b.android, 30),
    tv: b.tv === true,
    appVersion: cut(b.appVersion, 30),
    engine: cut(b.engine, 20),
    state: cut(b.state, 20),
    title: cut(b.title, 160),
    urlHost: cut(b.urlHost, 120),
    codec: cut(b.codec, 80),
    width: num(b.width),
    height: num(b.height),
    fps: num(b.fps),
    droppedFrames: num(b.droppedFrames),
    bufferSec: num(b.bufferSec),
    hwdec: cut(b.hwdec, 80),
    decoder: cut(b.decoder, 120),
    softwareDecode: b.softwareDecode === true,
    audioCodec: cut(b.audioCodec, 80),
    audioChannels: cut(b.audioChannels, 30),
    audioOutput: cut(b.audioOutput, 80),
    audioOk: typeof b.audioOk === 'boolean' ? b.audioOk : null,
    audioState: cut(b.audioState, 60),
    dolbyVision: b.dolbyVision === true,
    dolbyAtmos: b.dolbyAtmos === true,
    dolbyBadge: cut(b.dolbyBadge, 80),
    error: cut(b.error, 240),
    ts: num(b.ts) || now,
    receivedAt: now
  };
  report.issues = playDiagAnalyze(report);
  try {
    await ensurePlayReportsTable(env);
    await env.DB.prepare('INSERT INTO play_reports (id, report, updated_at) VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET report = excluded.report, updated_at = excluded.updated_at').bind(id, JSON.stringify(report), now).run();
  } catch (e) {
    return playDiagOut({ ok: false, error: 'report_store_failed', detail: String((e && e.message) || e).slice(0, 160) }, 500);
  }
  return playDiagOut({ ok: true, issues: report.issues, ts: now });
}
async function adminLiveOk(request, env, url) {
  return await adminAuthOk(request, env) && adminSameOrigin(request, url);
}
async function handlePlayAdmin(request, env, url) {
  const diagKey = String((env && env.PLAY_DIAG_KEY) || '');
  const okAdmin = await adminAuthOk(request, env);
  const okDiag = !!diagKey && await adminKeyEqual(request.headers.get('x-play-key') || '', diagKey);
  if (!okAdmin && !okDiag) return playDiagOut({ ok: false, error: 'forbidden' }, 403);
  if (!env || (!env.CFGLOG && !env.DB)) return playDiagOut({ ok: false, error: 'storage_not_bound' }, 500);
  let limit = parseInt(url.searchParams.get('limit') || '10', 10) || 10;
  limit = Math.max(1, Math.min(30, limit));
  const byId = {};
  if (env.CFGLOG) {
    let idx = {};
    try { idx = (await env.CFGLOG.get('play:devices', 'json')) || {}; } catch (e) { idx = {}; }
    const ids = Object.keys(idx).sort((a, c) => (idx[c].ts || 0) - (idx[a].ts || 0)).slice(0, limit);
    for (const id of ids) {
      let r = null;
      try { r = await env.CFGLOG.get('play:report:' + id, 'json'); } catch (e) { r = null; }
      if (r) {
        const rk = r.deviceId || id;
        if (PLAY_DEVICE_ALIASES[rk]) r.deviceName = PLAY_DEVICE_ALIASES[rk];
        byId[rk] = r;
      }
    }
  }
  try {
    if (env.DB) {
      await ensurePlayReportsTable(env);
      const rs = await env.DB.prepare('SELECT report FROM play_reports ORDER BY updated_at DESC LIMIT ?').bind(limit).all();
      for (const row of (rs && rs.results) || []) {
        try {
          const r = JSON.parse(row.report);
          const k = r.deviceId || '';
          if (PLAY_DEVICE_ALIASES[k]) r.deviceName = PLAY_DEVICE_ALIASES[k];
          if (k && (!byId[k] || (r.receivedAt || 0) > (byId[k].receivedAt || 0))) byId[k] = r;
        } catch (e) {}
      }
    }
  } catch (e) {}
  const reports = Object.values(byId).sort((a, c) => (c.receivedAt || 0) - (a.receivedAt || 0)).slice(0, limit);
  return playDiagOut({ ok: true, ts: Date.now(), count: reports.length, reports });
}

async function injectPrivateCookies(env, body) {
  let ck = '';
  try {
    const r = await env.DB.prepare("SELECT v FROM meta WHERE k = 'quark_cookie_private'").first();
    if (r && r.v) ck = String(r.v);
  } catch (e) {}
  if (!ck) return body;
  try {
    const o = JSON.parse(body);
    let changed = false;
    for (const s of (o.sites || [])) {
      if (!s || s.key !== 'py_313') continue;
      let ext = {};
      if (typeof s.ext === 'string' && s.ext.trim()) {
        try { ext = JSON.parse(s.ext); } catch (e) { ext = {}; }
      } else if (s.ext && typeof s.ext === 'object') {
        ext = Object.assign({}, s.ext);
      }
      if (!ext || typeof ext !== 'object') ext = {};
      ext.quarkck = ck;
      s.ext = typeof s.ext === 'string' ? JSON.stringify(ext) : ext;
      changed = true;
    }
    return changed ? JSON.stringify(o) : body;
  } catch (e) { return body; }
}

// 魔都采集代理：官方域名在国内网络时快时慢，改走自家域名并做边缘缓存与列表瘦身。
const MODU_CMS_HOSTS = ['https://www.mdzyapi.com', 'https://caiji.moduapi.cc'];
function moduPicUrl(u) {
  const s = String(u || '');
  const m = s.match(/^https?:\/\/(?:www\.)?mdzypic\.com(\/[^\s"']+)$/i);
  return m ? ('https://cfg.m2027.icu/cmsmoduimg' + m[1]) : s;
}
function moduSlimList(list) {
  const keys = ['vod_id', 'vod_name', 'vod_pic', 'vod_remarks', 'vod_time', 'type_id', 'type_name', 'vod_year', 'vod_area', 'vod_actor', 'vod_director', 'vod_score', 'vod_sub', 'vod_class', 'vod_letter', 'vod_en'];
  return list.map(function (it) {
    if (!it || typeof it !== 'object') return it;
    const o = {};
    for (const k of keys) if (it[k] !== undefined) o[k] = it[k];
    if (o.vod_pic) o.vod_pic = moduPicUrl(o.vod_pic);
    return o;
  });
}
async function moduCmsRoute(request, url) {
  if (request.method !== 'GET') return new Response('Method Not Allowed', { status: 405, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
  const rest = url.pathname.slice('/cmsmodu'.length);
  if (!/^\/api\.php\/provide\/vod(?:\/|$)/.test(rest)) return new Response('bad cms path', { status: 400, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
  const ac = String(url.searchParams.get('ac') || '').toLowerCase();
  const ids = String(url.searchParams.get('ids') || '').trim();
  const isDetail = ac === 'detail' || !!ids;
  const upstreamPath = rest + (url.search || '');
  let j = null;
  let lastErr = '';
  for (const host of MODU_CMS_HOSTS) {
    for (let attempt = 0; attempt < 2 && !j; attempt++) {
      try {
        const r = await fetch(host + upstreamPath, {
          headers: { 'user-agent': 'okhttp/5.4.0', 'accept': 'application/json,text/plain,*/*', 'referer': host + '/' },
          cf: { cacheTtl: isDetail ? 30 : 60, cacheEverything: true },
          signal: AbortSignal.timeout(12000)
        });
        if (!r.ok) { lastErr = 'HTTP ' + r.status; try { await r.arrayBuffer(); } catch (e) {} continue; }
        const t = await r.text();
        try { j = JSON.parse(t); } catch (e) { lastErr = 'bad json'; }
      } catch (e) { lastErr = String((e && e.message) || e); }
    }
    if (j) break;
  }
  if (!j) {
    return new Response(JSON.stringify({ code: 0, msg: '魔都接口暂时不可用', list: [] }), {
      status: 502,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store, max-age=0', 'access-control-allow-origin': '*' }
    });
  }
  if (Array.isArray(j.class)) {
    // 父级分类（电影/连续剧/综艺/体育）在源站下没有直属节目，点开是空的；压平成全部有内容的子分类。
    const parentIds = new Set((j.class || []).map(function (c) { return c && c.type_pid ? String(c.type_pid) : ''; }).filter(Boolean));
    j.class = j.class.filter(function (c) { return c && !parentIds.has(String(c.type_id)); }).map(function (c) { return Object.assign({}, c, { type_pid: 0 }); });
  }
  if (Array.isArray(j.list)) {
    if (ac === 'videolist' && !ids) {
      j.list = moduSlimList(j.list);
    } else {
      j.list = j.list.map(function (it) {
        if (it && typeof it === 'object') {
          for (const f of ['vod_pic', 'vod_pic_thumb', 'vod_pic_slide', 'vod_pic_screenshot']) {
            if (it[f]) it[f] = moduPicUrl(it[f]);
          }
        }
        return it;
      });
    }
  }
  return new Response(JSON.stringify(j), {
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store, max-age=0', 'access-control-allow-origin': '*', 'x-cms-proxy': 'modu' }
  });
}
async function moduImgRoute(request, env, ctx, url) {
  const p = url.pathname.slice('/cmsmoduimg'.length);
  if (!/^\/upload\/[A-Za-z0-9_\-./]+\.(?:jpg|jpeg|png|webp)$/i.test(p)) {
    return new Response('bad image path', { status: 400, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
  }
  let cache = null;
  let cacheKey = null;
  try {
    if (typeof caches !== 'undefined' && caches.default) {
      cache = caches.default;
      cacheKey = new Request(url.origin + url.pathname, { method: 'GET' });
      const hit = await cache.match(cacheKey);
      if (hit) return hit;
    }
  } catch (e) {}
  let lastStatus = 0;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const r = await fetch('https://www.mdzypic.com' + p, {
        headers: {
          'user-agent': 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
          'accept': 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
          'referer': 'https://www.mdzyapi.com/'
        },
        cf: { cacheTtl: 86400, cacheEverything: true },
        signal: AbortSignal.timeout(12000)
      });
      if (r.ok && r.body) {
        const h = new Headers();
        h.set('content-type', r.headers.get('content-type') || 'image/jpeg');
        h.set('cache-control', 'public, max-age=604800, immutable');
        h.set('access-control-allow-origin', '*');
        const resp = new Response(r.body, { status: 200, headers: h });
        try { if (cache && cacheKey && ctx) ctx.waitUntil(cache.put(cacheKey, resp.clone())); } catch (e) {}
        return resp;
      }
      lastStatus = r.status;
      try { await r.arrayBuffer(); } catch (e) {}
    } catch (e) { lastStatus = 0; }
  }
  return new Response('image upstream unavailable (' + lastStatus + ')', { status: 502, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
}

// === QUARK DAV START ===
const QUARK_DAV_BASE = '/dav/quark';
const QUARK_DAV_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) quark-cloud-drive/2.5.20 Chrome/100.0.4896.160 Electron/18.3.5.4-b478491100 Safari/537.36 Channel/now';

function quarkDavEsc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function quarkDavMime(name, fmt) {
  if (fmt && /^[\w.+-]+\/[\w.+-]+$/.test(String(fmt))) return String(fmt);
  const ext = (String(name || '').match(/\.([A-Za-z0-9]{1,8})$/) || [])[1];
  const m = { mp4: 'video/mp4', m4v: 'video/mp4', mkv: 'video/x-matroska', avi: 'video/x-msvideo', ts: 'video/mp2t', mov: 'video/quicktime', wmv: 'video/x-ms-wmv', webm: 'video/webm', flv: 'video/x-flv', rmvb: 'video/vnd.rn-realvideo', mp3: 'audio/mpeg', m4a: 'audio/mp4', flac: 'audio/flac', wav: 'audio/wav', aac: 'audio/aac', ogg: 'audio/ogg', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp', nfo: 'text/plain; charset=utf-8', srt: 'text/plain; charset=utf-8', ass: 'text/plain; charset=utf-8', vtt: 'text/vtt; charset=utf-8', pdf: 'application/pdf', zip: 'application/zip' };
  return (ext && m[ext.toLowerCase()]) || 'application/octet-stream';
}
async function quarkDavAuthOk(request, env) {
  let a = null;
  try {
    const raw = await env.CFGLOG.get('quark_dav_auth');
    if (raw) a = JSON.parse(raw);
  } catch (e) { a = null; }
  if (!a || !a.u || !a.p) return false;
  const h = request.headers.get('authorization') || '';
  const m = /^Basic\s+([A-Za-z0-9+/=]+)$/i.exec(h.trim());
  if (!m) return false;
  let s = '';
  try { s = atob(m[1]); } catch (e) { return false; }
  const k = s.indexOf(':');
  if (k < 0) return false;
  return s.slice(0, k) === String(a.u) && s.slice(k + 1) === String(a.p);
}
let quarkDavCkCache = null;
const quarkDavListCache = new Map();
const quarkDavDlCache = new Map();
async function quarkDavCookie(env, force) {
  if (!force && quarkDavCkCache && Date.now() - quarkDavCkCache.t < 5 * 60 * 1000) return quarkDavCkCache.ck;
  try {
    if (force) throw new Error('skip');
    const kv = await env.CFGLOG.get('quark_dav_ck');
    if (kv) {
      const o = JSON.parse(kv);
      if (o && o.ck && Date.now() - Number(o.t || 0) < 10 * 60 * 1000) {
        quarkDavCkCache = { ck: String(o.ck), t: Date.now() };
        return quarkDavCkCache.ck;
      }
    }
  } catch (e) {}
  let ck = '';
  try {
    const r = await env.DB.prepare("SELECT v FROM meta WHERE k = 'quark_cookie_private'").first();
    if (r && r.v) ck = String(r.v);
  } catch (e) { ck = ''; }
  if (!ck) return '';
  try {
    const r = await fetch('https://drive-pc.quark.cn/1/clouddrive/devices/ever_login?pr=ucpro&fr=pc&uc_param_str=&device_platform=PC_APP&_t=' + Date.now(), {
      headers: { 'User-Agent': QUARK_DAV_UA, 'Cookie': ck, 'Referer': 'https://pan.quark.cn/' }
    });
    if (r.status !== 401) {
      let sc = '';
      try { if (typeof r.headers.getSetCookie === 'function') sc = (r.headers.getSetCookie() || []).join('; '); } catch (e) {}
      if (!sc) { try { r.headers.forEach((v, k) => { if (String(k).toLowerCase() === 'set-cookie') sc += '; ' + v; }); } catch (e) {} }
      if (!sc) sc = r.headers.get('set-cookie') || '';
      const m = /__puus=([^;]+)/i.exec(sc);
      if (m) {
        if (/__puus=/.test(ck)) ck = ck.replace(/__puus=[^;]*/i, '__puus=' + m[1]);
        else ck = ck + '; __puus=' + m[1];
        quarkDavCkCache = { ck: ck, t: Date.now() };
        try { await env.CFGLOG.put('quark_dav_ck', JSON.stringify({ ck: ck, t: Date.now() }), { expirationTtl: 600 }); } catch (e) {}
      }
    }
  } catch (e) {}
  return ck;
}
function quarkDavHeaders(ck, extra) {
  const h = new Headers();
  h.set('User-Agent', QUARK_DAV_UA);
  h.set('Cookie', ck);
  h.set('Referer', 'https://pan.quark.cn/');
  if (extra) for (const k in extra) { try { h.set(k, extra[k]); } catch (e) {} }
  return h;
}
async function quarkDavList(env, ck, fid) {
  const cached = quarkDavListCache.get(String(fid));
  if (cached && Date.now() - cached.t < 60000) return cached.list;
  try {
    const kv = await env.CFGLOG.get('qdl_' + fid);
    if (kv) {
      const arr = JSON.parse(kv);
      if (Array.isArray(arr)) {
        quarkDavListCache.set(String(fid), { t: Date.now(), list: arr });
        return arr;
      }
    }
  } catch (e) {}
  const out = [];
  for (let page = 1; page <= 10; page++) {
    const u = 'https://drive-pc.quark.cn/1/clouddrive/file/sort?pr=ucpro&fr=pc&uc_param_str=&pdir_fid=' + encodeURIComponent(fid) +
      '&_page=' + page + '&_size=200&_fetch_total=1&_fetch_sub_dirs=0&_sort=file_type:asc,updated_at:desc&fetch_all_file=1&fetch_risk_file_name=1';
    const r = await fetch(u, { headers: quarkDavHeaders(ck), cf: { cacheTtl: 0, cacheEverything: false } });
    let j = null;
    try { j = await r.json(); } catch (e) { j = null; }
    if (!j || Number(j.status) === 401 || Number(j.code) === 401) throw new Error('夸克登录已失效，请重新获取 cookie');
    const list = (j && j.data && Array.isArray(j.data.list)) ? j.data.list : [];
    out.push.apply(out, list);
    if (list.length < 200) break;
  }
  if (quarkDavListCache.size > 120) quarkDavListCache.clear();
  quarkDavListCache.set(String(fid), { t: Date.now(), list: out });
  try {
    const js = JSON.stringify(out);
    if (js.length < 200000) await env.CFGLOG.put('qdl_' + fid, js, { expirationTtl: 300 });
  } catch (e) {}
  return out;
}
function quarkDavSegs(pathname) {
  let rest = pathname.slice(QUARK_DAV_BASE.length);
  rest = rest.replace(/^\/+/, '').replace(/\/+$/, '');
  if (!rest) return [];
  const out = [];
  for (const x of rest.split('/')) {
    if (!x) continue;
    let s = x;
    try { s = decodeURIComponent(x); } catch (e) { s = x; }
    if (!s || s === '.' || s === '..') continue;
    out.push(s);
  }
  return out;
}
function quarkDavHref(segs, isDir) {
  const p = segs.map(x => encodeURIComponent(x)).join('/');
  if (!p) return QUARK_DAV_BASE + '/';
  return QUARK_DAV_BASE + '/' + p + (isDir ? '/' : '');
}
async function quarkDavResolve(env, ck, segs) {
  if (!segs.length) return { dir: true, file_name: '夸克网盘', fid: '0', updated_at: Date.now(), created_at: Date.now() };
  let fid = '0';
  let item = null;
  for (let i = 0; i < segs.length; i++) {
    const list = await quarkDavList(env, ck, fid);
    item = list.find(x => String(x.file_name || '') === segs[i]) || null;
    if (!item) return null;
    if (i < segs.length - 1 && !item.dir) return null;
    fid = item.fid;
  }
  return item;
}
function quarkDavEntry(segs, item, isDir) {
  const href = quarkDavHref(segs, isDir);
  const name = item.file_name || '夸克网盘';
  const mtime = Number(item.updated_at || item.created_at || Date.now());
  const ctime = Number(item.created_at || mtime);
  const d = new Date(Number.isFinite(mtime) ? mtime : Date.now());
  const cd = new Date(Number.isFinite(ctime) ? ctime : Date.now());
  const size = Math.max(0, Number(item.size || 0));
  let p = '<D:displayname>' + quarkDavEsc(name) + '</D:displayname>' +
    '<D:getlastmodified>' + d.toUTCString() + '</D:getlastmodified>' +
    '<D:creationdate>' + cd.toISOString() + '</D:creationdate>' +
    '<D:resourcetype>' + (isDir ? '<D:collection/>' : '') + '</D:resourcetype>';
  if (isDir) {
    p += '<D:getcontenttype>httpd/unix-directory</D:getcontenttype>';
  } else {
    p += '<D:getcontentlength>' + size + '</D:getcontentlength>' +
      '<D:getcontenttype>' + quarkDavEsc(quarkDavMime(name, item.format_type)) + '</D:getcontenttype>' +
      '<D:getetag>"' + quarkDavEsc(item.fid || '') + '-' + size + '-' + Math.floor(mtime) + '"</D:getetag>';
  }
  return '<D:response><D:href>' + quarkDavEsc(href) + '</D:href><D:propstat><D:prop>' + p + '</D:prop><D:status>HTTP/1.1 200 OK</D:status></D:propstat></D:response>';
}
function quarkDavRange(header, size) {
  if (!header || !size || size <= 0) return null;
  const m = /^bytes=(\d*)-(\d*)$/.exec(String(header).trim());
  if (!m) return null;
  if (!m[1] && !m[2]) return null;
  if (!m[1]) {
    const n = parseInt(m[2], 10);
    if (!Number.isFinite(n) || n <= 0) return null;
    return [Math.max(0, size - n), size - 1];
  }
  const start = parseInt(m[1], 10);
  let end = m[2] ? parseInt(m[2], 10) : size - 1;
  if (!Number.isFinite(start) || start < 0 || start >= size) return null;
  if (!Number.isFinite(end)) end = size - 1;
  end = Math.min(end, size - 1);
  if (end < start) return null;
  return [start, end];
}
async function quarkDavDownloadUrl(env, ck, item) {
  const dc = quarkDavDlCache.get(String(item.fid));
  if (dc && Date.now() - dc.t < 120000) return dc.url;
  try {
    const kv = await env.CFGLOG.get('qdd_' + item.fid);
    if (kv && /^https?:\/\//.test(kv)) {
      quarkDavDlCache.set(String(item.fid), { t: Date.now(), url: kv });
      return kv;
    }
  } catch (e) {}
  const r = await fetch('https://drive-pc.quark.cn/1/clouddrive/file/download?pr=ucpro&fr=pc&uc_param_str=', {
    method: 'POST',
    headers: quarkDavHeaders(ck, { 'Content-Type': 'application/json' }),
    body: JSON.stringify({ fids: [item.fid] }),
    cf: { cacheTtl: 0, cacheEverything: false }
  });
  let j = null;
  try { j = await r.json(); } catch (e) { j = null; }
  if (!j || Number(j.status) === 401 || Number(j.code) === 401) throw new Error('夸克登录已失效');
  const a = (j && j.data && Array.isArray(j.data)) ? j.data[0] : null;
  const url = a && (a.download_url || a.preview_url);
  if (!url) throw new Error('夸克没有返回下载地址');
  if (quarkDavDlCache.size > 60) quarkDavDlCache.clear();
  quarkDavDlCache.set(String(item.fid), { t: Date.now(), url: String(url) });
  try { await env.CFGLOG.put('qdd_' + item.fid, String(url), { expirationTtl: 120 }); } catch (e) {}
  return String(url);
}
async function quarkDavRoute(request, env, url) {
  const noStore = { 'cache-control': 'no-store', 'access-control-allow-origin': '*' };
  const method = String(request.method || 'GET').toUpperCase();
  // OPTIONS 不暴露目录内容，免认证以兼容只做能力探测再发凭据的客户端
  if (method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: Object.assign({ 'DAV': '1', 'MS-Author-Via': 'DAV', 'Allow': 'OPTIONS, GET, HEAD, PROPFIND', 'Accept-Ranges': 'bytes' }, noStore) });
  }
  let authed = false;
  try { authed = await quarkDavAuthOk(request, env); } catch (e) { authed = false; }
  if (!authed) {
    return new Response('Unauthorized', { status: 401, headers: Object.assign({ 'WWW-Authenticate': 'Basic realm="QuarkDav", charset="UTF-8"' }, noStore) });
  }
  if (method === 'PROPFIND' || method === 'GET' || method === 'HEAD') {
    try {
      let ck = await quarkDavCookie(env);
      if (!ck) return new Response('Quark cookie missing', { status: 503, headers: noStore });
      const segs = quarkDavSegs(url.pathname);
      let item = null;
      try { item = await quarkDavResolve(env, ck, segs); } catch (e) {
        return new Response(String(e && e.message || e), { status: 502, headers: noStore });
      }
      if (!item) return new Response('Not Found', { status: 404, headers: noStore });
      const isDir = item.dir === true || Number(item.file_type) === 0;
      if (method === 'PROPFIND') {
        const depth = String(request.headers.get('depth') || '1').trim().toLowerCase();
        let body = '<?xml version="1.0" encoding="utf-8"?><D:multistatus xmlns:D="DAV:">';
        body += quarkDavEntry(segs, item, isDir);
        if (isDir && depth !== '0') {
          let children = [];
          try { children = await quarkDavList(env, ck, item.fid); } catch (e) {
            return new Response(String(e && e.message || e), { status: 502, headers: noStore });
          }
          for (const ch of children) {
            const cdir = ch.dir === true || Number(ch.file_type) === 0;
            body += quarkDavEntry(segs.concat([String(ch.file_name || '')]), ch, cdir);
          }
        }
        body += '</D:multistatus>';
        return new Response(body, { status: 207, headers: Object.assign({ 'content-type': 'application/xml; charset=utf-8', 'DAV': '1', 'MS-Author-Via': 'DAV' }, noStore) });
      }
      if (isDir) return new Response('Method Not Allowed', { status: 405, headers: Object.assign({ 'Allow': 'OPTIONS, PROPFIND' }, noStore) });
      const name = item.file_name || segs[segs.length - 1] || 'file';
      const mime = quarkDavMime(name, item.format_type);
      const size = Math.max(0, Number(item.size || 0));
      const rangeHeader = request.headers.get('range') || '';
      const range = quarkDavRange(rangeHeader, size);
      if (method === 'HEAD') {
        const h = new Headers(Object.assign({ 'content-type': mime, 'accept-ranges': 'bytes', 'last-modified': new Date(Number(item.updated_at || Date.now())).toUTCString() }, noStore));
        if (range) {
          h.set('content-range', 'bytes ' + range[0] + '-' + range[1] + '/' + size);
          h.set('content-length', String(range[1] - range[0] + 1));
          return new Response(null, { status: 206, headers: h });
        }
        h.set('content-length', String(size));
        return new Response(null, { status: 200, headers: h });
      }
      let dl = '';
      try { dl = await quarkDavDownloadUrl(env, ck, item); } catch (e) {
        return new Response(String(e && e.message || e), { status: 502, headers: noStore });
      }
      let up = null;
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const hdr = quarkDavHeaders(ck, rangeHeader ? { 'Range': rangeHeader } : null);
          up = await fetch(dl, { headers: hdr, redirect: 'follow', cf: { cacheTtl: 0, cacheEverything: false } });
        } catch (e) { up = null; }
        if (up && (up.status === 412 || up.status === 403) && attempt === 0) {
          try { quarkDavDlCache.delete(String(item.fid)); await env.CFGLOG.delete('qdd_' + item.fid); } catch (e) {}
          try {
            ck = await quarkDavCookie(env, true);
            dl = await quarkDavDownloadUrl(env, ck, item);
            continue;
          } catch (e) {}
        }
        break;
      }
      if (up && (up.status === 200 || up.status === 206)) {
        const h = new Headers();
        h.set('content-type', up.headers.get('content-type') || mime);
        const cl = up.headers.get('content-length');
        if (cl) h.set('content-length', cl);
        else if (size) h.set('content-length', String(size));
        const cr = up.headers.get('content-range');
        if (cr) h.set('content-range', cr);
        h.set('accept-ranges', 'bytes');
        h.set('cache-control', 'no-store');
        h.set('access-control-allow-origin', '*');
        h.set('last-modified', new Date(Number(item.updated_at || Date.now())).toUTCString());
        return new Response(up.body, { status: up.status, headers: h });
      }
      if (up && up.status === 416) {
        return new Response(null, { status: 416, headers: Object.assign({ 'content-range': 'bytes */' + size }, noStore) });
      }
      return new Response('Quark upstream ' + (up ? up.status : 'error'), { status: 502, headers: noStore });
    } catch (e) {
      return new Response('quark dav error: ' + String(e && e.message || e), { status: 502, headers: noStore });
    }
  }
  if (method === 'PROPPATCH' || method === 'PUT' || method === 'DELETE' || method === 'MKCOL' || method === 'COPY' || method === 'MOVE' || method === 'LOCK' || method === 'UNLOCK') {
    return new Response('Read Only', { status: 403, headers: noStore });
  }
  return new Response('Method Not Allowed', { status: 405, headers: Object.assign({ 'Allow': 'OPTIONS, GET, HEAD, PROPFIND' }, noStore) });
}
// === QUARK DAV END ===

export default {

  async scheduled(event, env, ctx) {
    const cron = String((event && event.cron) || '');
    if (cron === '0 * * * *') {
      try { await dispatchSync(env); } catch (e) {}
      return;
    }
    if (cron === '*/10 * * * *') {
      try {
        let autoheal = true;
        if (env && env.CFGLOG) {
          const v = await env.CFGLOG.get('site_autoheal_on');
          if (v === '0') autoheal = false;
        }
        if (autoheal) await dispatchAutoheal(env);
      } catch (e) {}
      try {
        const st = new Date((event && event.scheduledTime) || Date.now());
        if (st.getUTCMinutes() !== 10) return;
        await warmPyScripts(env);
      } catch (e) {}
      return;
    }
    try {
      const c = await loadConfig();
      const j = JSON.parse(c.text);
      const m = String(j.updateTime || '').match(/(\\d{4})-(\\d{2})-(\\d{2}) (\\d{2}):(\\d{2})/);
      if (!m) return;
      const t = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4] - 8, +m[5]);
      const ageH = (Date.now() - t) / 3600000;
      if (ageH > 12 && env && env.GH_TOKEN) {
        await fetch('https://api.github.com/repos/mytv2026/ysc-config/actions/workflows/sync.yml/dispatches', {
          method: 'POST',
          headers: { 'Authorization': 'Bearer ' + env.GH_TOKEN, 'Accept': 'application/vnd.github+json', 'User-Agent': 'ysc-config-worker', 'Content-Type': 'application/json' },
          body: JSON.stringify({ ref: 'main' })
        });
      }
    } catch (e) {}
    try {
      let on = '0';
      try { const v = await env.CFGLOG.get('scan_on'); if (v !== null && v !== undefined && v !== '') on = String(v); } catch (e) {}
      if (on !== '1') {
        try { const r = await env.DB.prepare("SELECT v FROM meta WHERE k='scan_on'").first(); if (r) on = String(r.v); } catch (e) {}
      }
      if (on === '1') {
        const tick = Math.floor(Date.now() / 1800000);
        const ph = ((tick % 3) + 3) % 3;
        if (ph === 0) {
          try { await harvest(env); } catch (e) {}
          try { await testCands(env, 10); } catch (e) {}
        } else if (ph === 1) {
          try { await scanCore(env, tick % 13); } catch (e) {}
          try { await testCands(env, 8); } catch (e) {}
        } else {
          try { await rotScan(env, 4); } catch (e) {}
          try { await twCheck(env); } catch (e) {}
        }
      }
    } catch (e) {}
  },
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const __guard = await guardRequest(request, env, ctx, url);
    if (__guard) return __guard;
    if (url.pathname === '/dav/quark' || url.pathname.startsWith('/dav/quark/')) return await quarkDavRoute(request, env, url);
    if (url.pathname === '/api/xw/activate' || url.pathname === '/api/xw/check') {
      return await xwLicenseRoute(request, env, url);
    }
    if (url.pathname.startsWith('/api/xw/remote/')) {
      return await xwRemoteRoute(request, env, url);
    }
    // 已关闭的测试入口：主分支与历史提交快照统一 410，避免旧快照继续泄露配置
    let __testPath = url.pathname.replace(/\/\.\//g, '/').replace(/\/+/g, '/');
    try { __testPath = decodeURIComponent(__testPath); } catch (e) {}
    if (/^\/gh\/mytv2026\/ysc-config\/(?:main|master|[0-9a-f]{7,40})\/doubao_(?:beta|beta2|tv_test|test)\.json$/i.test(__testPath)
        || __testPath === '/beta' || __testPath === '/beta/') {
      return new Response('test entry closed', {
        status: 410,
        headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store, max-age=0', 'access-control-allow-origin': '*' }
      });
    }
    // 魔都采集：接口与封面走自家代理，避免直连上游时快时慢造成空白页
    if (url.pathname === '/cmsmodu' || url.pathname.indexOf('/cmsmodu/') === 0) {
      return await moduCmsRoute(request, url);
    }
    if (url.pathname.indexOf('/cmsmoduimg/') === 0) {
      return await moduImgRoute(request, env, ctx, url);
    }
    // 极影 HTTPS 代理：上游只有 HTTP，这里转成 HTTPS 给电视端用
    if (url.pathname.startsWith('/cms/')) {
      const upPath = url.pathname.slice(4);
      if (!/^\/api\.php\//.test(upPath)) {
        return new Response('bad cms path', { status: 400, headers: { 'content-type': 'text/plain; charset=utf-8' } });
      }
      try {
        const up = 'http://cmsyun2.qijiyun.vip' + upPath + url.search;
        const r = await fetch(up, {
          headers: { 'user-agent': 'okhttp/3.12.11' },
          cf: { cacheTtl: 30, cacheEverything: true },
          signal: AbortSignal.timeout(15000)
        });
        return new Response(r.body, {
          status: r.status,
          headers: {
            'content-type': upPath.indexOf('/api.php/') === 0 ? 'application/json; charset=utf-8' : (r.headers.get('content-type') || 'application/octet-stream'),
            'access-control-allow-origin': '*',
            'cache-control': 'no-store, max-age=0'
          }
        });
      } catch (e) {
        return new Response('cms upstream error', { status: 502, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
      }
    }
    if (url.pathname === '/bili/cookie') { return await biliCookieRoute(env, request, url); }
    if (url.pathname === '/bili/mpd' || url.pathname === '/bili/mpd.mpd') { return await biliMpdRoute(request, env, url); }
    if (url.pathname === '/dc' || url.pathname === '/dc.json') {
      const code = String(url.searchParams.get('t') || url.searchParams.get('code') || '').trim().toUpperCase();
      const list = [];
      if (code) {
        let niuerLine = false, superLine = false;
        try {
          const allow = String((await env.CFGLOG.get('line_niuer_cards')) || '').toUpperCase().split(/[,\s]+/).filter(Boolean);
          niuerLine = allow.includes(code) || allow.includes('*');
        } catch (e) {}
        try {
          const allowS = String((await env.CFGLOG.get('line_super_cards')) || '').toUpperCase().split(/[,\s]+/).filter(Boolean);
          superLine = allowS.includes(code) || allowS.includes('*');
        } catch (e) {}
        if (superLine) {
          let n = 0;
          try { const ln = await env.CFGLOG.get('line_super'); if (ln) n = (JSON.parse(ln).sites || []).length; } catch (e) {}
          list.push({ name: '超级大包（自建 ' + (n || 627) + ' 站）', url: 'https://cfg.m2027.icu/line/super' });
        } else if (niuerLine) {
          let n = 0;
          try { const ln = await env.CFGLOG.get('line_niuer'); if (ln) n = (JSON.parse(ln).sites || []).length; } catch (e) {}
          list.push({ name: '牛二融合（自建 ' + (n || 216) + ' 站）', url: 'https://cfg.m2027.icu/line/niuer' });
        } else {
          list.push({ name: 'mino影视（自建 153 站）', url: 'https://cfg.m2027.icu?t=' + encodeURIComponent(code) });
        }
      }
      return new Response(JSON.stringify({ urls: list }), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'access-control-allow-origin': '*' } });
    }
    if (url.pathname.indexOf('/line/') === 0) {
      const ln = url.pathname.slice(6).toLowerCase();
      if (!/^[a-z0-9_-]{1,40}$/.test(ln)) return new Response('bad line', { status: 400, headers: { 'content-type': 'text/plain; charset=utf-8' } });
      let lv = await env.CFGLOG.get('line_' + ln);
      let src = 'kv';
      if (!lv) {
        const fb = { niuer: 'lines/niuer.json', super: 'lines/super.json', wangerxiao: 'line_wangerxiao.json', ouge111: 'lines/ouge111.json' };
        if (fb[ln]) {
          try {
            const r = await fetch('https://raw.githubusercontent.com/mytv2026/ysc-config/main/' + fb[ln], { cf: { cacheTtl: 300, cacheEverything: true }, headers: { 'user-agent': 'ysc-config-worker' } });
            if (r.ok) { const t = await r.text(); if (t && t.trim().startsWith('{')) { lv = t; src = 'repo'; } }
          } catch (e) {}
        }
      }
      if (!lv) return new Response('line not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
      return new Response(lv, { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store, max-age=0', 'access-control-allow-origin': '*', 'x-line': ln, 'x-line-src': src } });
    }
    if (url.pathname === '/live/tw/status') {
      const v = await env.CFGLOG.get('tw_status');
      return new Response(v || '{}', { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
    }
    if (url.pathname === '/admin/live/tw/run') {
      if (!(await adminLiveOk(request, env, url))) return new Response('forbidden', { status: 403 });
      await twCheck(env);
      const v = await env.CFGLOG.get('tw_status');
      return new Response(v || '{}', { headers: { 'content-type': 'application/json; charset=utf-8' } });
    }
    if (url.pathname === '/admin/live/src/list') {
      if (!(await adminLiveOk(request, env, url))) return new Response('forbidden', { status: 403 });
      let rot = null;
      try { const v = await env.CFGLOG.get('src_rot'); if (v) rot = JSON.parse(v); } catch (e) {}
      return Response.json({ ok: true, list: (rot && rot.list) || [], idx: (rot && rot.idx) || 0 });
    }
    if (url.pathname === '/admin/live/src/add' || url.pathname === '/admin/live/src/del') {
      if (!(await adminLiveOk(request, env, url))) return new Response('forbidden', { status: 403 });
      let b = null;
      try { b = await request.json(); } catch (e) { b = null; }
      let rot = null;
      try { const v = await env.CFGLOG.get('src_rot'); if (v) rot = JSON.parse(v); } catch (e) {}
      if (!rot || !Array.isArray(rot.list)) rot = { list: [], idx: 0 };
      const list = rot.list.filter((x) => typeof x === 'string');
      if (url.pathname === '/admin/live/src/add') {
        const sets = (b && Array.isArray(b.urls)) ? b.urls : [b && b.url];
        for (const u of sets) { if (typeof u === 'string' && /^https?:\/\//i.test(u) && list.indexOf(u) < 0) list.push(u); }
      } else {
        const rm = (b && b.url) || '';
        rot.list = list.filter((x) => x !== rm);
        rot.idx = 0;
        try { await env.CFGLOG.put('src_rot', JSON.stringify(rot)); } catch (e) { return Response.json({ ok: false, error: 'storage_unavailable' }, { status: 503 }); }
        return Response.json({ ok: true, list: rot.list });
      }
      rot.list = list;
      try { await env.CFGLOG.put('src_rot', JSON.stringify(rot)); } catch (e) { return Response.json({ ok: false, error: 'storage_unavailable' }, { status: 503 }); }
      return Response.json({ ok: true, list: rot.list });
    }
    if (url.pathname === '/admin/live/pool') {
      if (!(await adminLiveOk(request, env, url))) return new Response('forbidden', { status: 403 });
      let pool = {};
      try { const v = await env.CFGLOG.get('cand_pool'); if (v) pool = JSON.parse(v); } catch (e) {}
      const nm = url.searchParams.get('name') || '';
      if (nm) return Response.json({ ok: true, name: nm, list: pool[nm] || [] });
      const out = {};
      for (const k of Object.keys(pool)) out[k] = (pool[k] || []).length;
      return Response.json({ ok: true, counts: out });
    }
    if (url.pathname === '/admin/live/harvest/run') {
      if (!(await adminLiveOk(request, env, url))) return new Response('forbidden', { status: 403 });
      let n = parseInt(url.searchParams.get('n') || '1', 10) || 1;
      if (n > 6) n = 6;
      const out = [];
      for (let i = 0; i < n; i++) { try { out.push(await harvest(env)); } catch (e) { out.push({ err: String(e).slice(0, 40) }); } }
      let t = null;
      try { t = await testCands(env, Math.min(6, n * 3)); } catch (e) { t = { err: String(e).slice(0, 40) }; }
      return Response.json({ ok: true, harvest: out, test: t });
    }
    if (url.pathname === '/admin/live/scan/run') {
      if (!(await adminLiveOk(request, env, url))) return new Response('forbidden', { status: 403 });
      let part = 0;
      try { part = parseInt(url.searchParams.get('part') || '0', 10) || 0; } catch (e) { part = 0; }
      const r = await scanCore(env, part);
      let pick = null;
      try { const v = await env.CFGLOG.get('live_pick'); pick = v ? JSON.parse(v) : null; } catch (e) {}
      return Response.json({ ok: true, part: r.part, parts: r.parts, okN: r.ok, total: r.total, pick: pick });
    }
    if (url.pathname.startsWith('/taosec/')) return await handleTaoShare(request, env, url);
    if (url.pathname === '/play/report') return await handlePlayReport(request, env);
    if (url.pathname === '/play/admin' || url.pathname === '/play/latest') return await handlePlayAdmin(request, env, url);
    if (url.pathname === '/report' || url.pathname === '/report/') return apkReport(request, env, url);
    if (url.pathname === '/admin' || url.pathname.startsWith('/admin/')) {
      // 日常后台：新版（源码在 mytv2026/ysc-admin），配色和图标沿用老后台
      return adminWorker.fetch(request, env, ctx);
    }
    if (url.pathname === '/admin2' || url.pathname.startsWith('/admin2/')) {
      // 新版管理台（试跑用，别给日常入口）：源码在 mytv2026/ysc-admin
      return adminWorker.fetch(new Request(request.url.replace('/admin2', '/admin'), request), env, ctx);
    }
    if (url.pathname === '/autoheal/status') {
      let on = true;
      try {
        if (env.CFGLOG) {
          const v = await env.CFGLOG.get('site_autoheal_on');
          if (v === '0') on = false;
        }
      } catch (e) {}
      return Response.json({ ok: true, on: on }, { headers: { 'cache-control': 'no-store', 'access-control-allow-origin': '*' } });
    }
    if (url.pathname === '/health') {
      const c = await loadConfig();
      let sites = 0, updated = '';
      try { const j = JSON.parse(c.text); sites = (j.sites || []).length; updated = j.updateTime || ''; } catch (e) {}
      return Response.json({ ok: true, sites, updated, source: c.source }, { headers: { 'x-build': 'guazi-easyjar-20261218' } });
    }
    if (url.pathname === '/live/yang.m3u' || url.pathname === '/live/yonsm.m3u') {
      const yk = url.pathname === '/live/yang.m3u' ? 'live_yang' : 'live_yonsm';
      let ybody = '';
      try { ybody = (await env.CFGLOG.get(yk)) || ''; } catch (e) { ybody = ''; }
      if (!ybody) ybody = '#EXTM3U\n';
      return new Response(ybody, { headers: { 'content-type': 'audio/x-mpegurl; charset=utf-8', 'access-control-allow-origin': '*', 'cache-control': 'no-cache' } });
    }
    if (url.pathname === '/live/iptvcn.m3u') {
      let ibody = '';
      try { ibody = (await env.CFGLOG.get('live_iptvcn')) || ''; } catch (e) { ibody = ''; }
      if (!ibody) ibody = '#EXTM3U\n';
      return new Response(ibody, { headers: { 'content-type': 'audio/x-mpegurl; charset=utf-8', 'access-control-allow-origin': '*', 'cache-control': 'no-cache' } });
    }
    if (url.pathname.indexOf('/hy/') === 0) {
      const room = url.pathname.slice(4).replace(/[^0-9]/g, '');
      if (!room) return new Response('bad room', { status: 400 });
      let loc = '';
      let off = false;
      try {
        const ar = await fetch('https://mp.huya.com/cache.php?m=Live&do=profileRoom&roomid=' + room, {
          headers: { 'user-agent': 'Mozilla/5.0 (Linux; Android 12) AppleWebKit/537.36', 'referer': 'https://www.huya.com/' }
        });
        const aj = await ar.json();
        if (aj && aj.status === 200 && aj.data) {
          off = aj.data.liveStatus && aj.data.liveStatus !== 'ON';
          const bl = (aj.data.stream && aj.data.stream.baseSteamInfoList) || [];
          const b = bl.find((x) => x && x.sCdnType === 'HS') || bl.find((x) => x && x.iIsMaster === 1) || bl[0];
          if (b && b.sFlvUrl && b.sStreamName) {
            loc = String(b.sFlvUrl).replace(/^http:/, 'https:') + '/' + b.sStreamName + '.' + (b.sFlvUrlSuffix || 'flv') + '?' + (b.sFlvAntiCode || '');
          }
        }
      } catch (e) {}
      if (loc) return new Response(null, { status: 302, headers: { location: loc, 'cache-control': 'no-store', 'access-control-allow-origin': '*' } });
      if (off) return new Response('主播未开播', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'access-control-allow-origin': '*' } });
      let hr = null;
      try {
        hr = await fetch('https://baheyi.pages.dev/huya/' + room, {
          redirect: 'manual',
          headers: { 'user-agent': request.headers.get('user-agent') || 'okhttp/5.4.0', 'referer': 'https://www.huya.com/' }
        });
      } catch (e) { return new Response('upstream error', { status: 502, headers: { 'cache-control': 'no-store' } }); }
      const loc2 = hr.headers.get('location');
      if (loc2) return new Response(null, { status: 302, headers: { location: loc2, 'cache-control': 'no-store', 'access-control-allow-origin': '*' } });
      return new Response(hr.body, { status: hr.status, headers: { 'content-type': hr.headers.get('content-type') || 'application/octet-stream', 'cache-control': 'no-store', 'access-control-allow-origin': '*' } });
    }
    if (url.pathname === '/live/hy.m3u') {
      let hbody = '';
      try { hbody = (await env.CFGLOG.get('live_hy')) || ''; } catch (e) { hbody = ''; }
      if (!hbody) hbody = '#EXTM3U\n';
      return new Response(hbody, { headers: { 'content-type': 'audio/x-mpegurl; charset=utf-8', 'access-control-allow-origin': '*', 'cache-control': 'no-store' } });
    }
    if (url.pathname === '/live/xfy.m3u' || url.pathname === '/live/xfy4g.m3u' || url.pathname === '/live/xfytw.m3u') {
      let xbody = '';
      const xkey = url.pathname === '/live/xfy4g.m3u' ? 'live_4g' : (url.pathname === '/live/xfytw.m3u' ? 'live_tw_all' : 'live_xfy');
      try { xbody = (await env.CFGLOG.get(xkey)) || ''; } catch (e) { xbody = ''; }
      if (!xbody) xbody = '#EXTM3U\n';
      return new Response(xbody, { headers: { 'content-type': 'audio/x-mpegurl; charset=utf-8', 'access-control-allow-origin': '*', 'cache-control': 'no-store' } });
    }
    if (url.pathname === '/live1080.m3u') {
      let body = '';
      try { body = (await env.CFGLOG.get('live_all')) || ''; } catch (e) { body = ''; }
      if (!body) body = await live1080();
      body += core7Body('plain');
      let rok = [];
      try { const v = await env.CFGLOG.get('rot_ok'); if (v) rok = JSON.parse(v); } catch (e) {}
      body += rotBody(rok, body);
      return new Response(body, { headers: { 'content-type': 'audio/x-mpegurl; charset=utf-8', 'cache-control': 'public, max-age=600', 'access-control-allow-origin': '*' } });
    }
    if (url.pathname === '/live91.m3u' || url.pathname === '/live91-all.m3u') {
      let body = await liveM3u(url.pathname.endsWith('all.m3u'), env);
      body += core7Body('hd');
      try { if (ctx) ctx.waitUntil(prewarm91(env, ctx)); } catch (e) {}
      return new Response(body, { headers: { 'content-type': 'audio/x-mpegurl; charset=utf-8', 'cache-control': 'public, max-age=1800', 'access-control-allow-origin': '*' } });
    }
    if (url.pathname === '/live91.txt' || url.pathname === '/live91-all.txt') {
      const body = await liveTxt(url.pathname.endsWith('all.txt'), env);
      return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=600', 'access-control-allow-origin': '*' } });
    }
    if (url.pathname === '/cctv/t') {
      if (!(await adminAuthOk(request, env))) return new Response('Not Found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
      const tu = url.searchParams.get('u');
      if (!tu || !/^https?:\/\//i.test(tu)) return new Response('no u');
      try {
        const r = await fetch(tu, { headers: { 'User-Agent': (url.searchParams.get('ua') || 'okhttp/3.12.0') } });
        const t = await r.text();
        return new Response('status=' + r.status + ' url=' + r.url + ' len=' + t.length);
      } catch (e) { return new Response('err ' + e.message); }
    }
    if (url.pathname === '/hb/t') {
      if (!(await adminAuthOk(request, env))) return new Response('Not Found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
      let msg = '';
      for (const host of ['61.136.172.236:9901', '183.11.239.36:808']) {
        try {
          const t0 = Date.now();
          const r = await fetch('http://' + host + '/tsfile/live/0001_1.m3u8', { headers: { 'User-Agent': 'okhttp/3.12.0' } });
          const body = await r.text();
          msg += host + ':' + r.status + ':' + body.length + 'B:' + (Date.now() - t0) + 'ms | ';
        } catch (e) { msg += host + ':ERR:' + e.message + ' | '; }
      }
      return new Response(msg, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    }
    if (url.pathname.indexOf('/cctv/z/') === 0) {
      const zk = decodeURIComponent(url.pathname.slice(8));
      const zc = CCTV_CH[zk];
      if (!zc) return new Response('no channel', { status: 404 });
      let zu = null;
      try { zu = await cyPlayUrl(zc[0], zc[1], 'fhd'); } catch (e) { zu = null; }
      if (!zu) return new Response('upstream fail', { status: 502 });
      return Response.redirect(zu, 302);
    }
    if (url.pathname === '/img' || url.pathname === '/img/' || url.pathname === '/img.php') {
      return new Response('', { status: 302, headers: { location: 'https://img27.icu/', 'cache-control': 'public, max-age=3600' } });
    }
    if (url.pathname.indexOf('/cctv/y/') === 0 || url.pathname.indexOf('/cctv/p/') === 0) {
      return new Response('route removed', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
    }
    if (url.pathname.indexOf('/cctv/y/') === 0) {
      const yk = decodeURIComponent(url.pathname.slice(8));
      const ch = CCTV_CH[yk];
      if (!ch) return new Response('no channel', { status: 404 });
      let u = null;
      try { u = await cyPlayUrl(ch[0], ch[1], 'fhd'); } catch (e) { return new Response('cyerr:' + e.message, { status: 502 }); }
      if (!u) return new Response('cynull', { status: 502 });
      let txt = '';
      let okResp = null;
      const tryHosts = ['hlslive-tx-cdn.ysp.cctv.cn', 'live-dtocnc-cdn.ysp.cctv.cn', 'outlivecloud-cdn.ysp.cctv.cn'];
      const curHost = (u.match(/^https?:\/\/([^/]+)/) || [])[1] || '';
      const hosts = [curHost].concat(tryHosts.filter(h => h !== curHost));
      for (const h of hosts) {
        const cand = u.replace('//' + curHost + '/', '//' + h + '/');
        try {
          const r = await fetch(cand, { headers: { 'User-Agent': 'okhttp/3.12.0' } });
          if (r.ok) { okResp = await r.text(); u = cand; break; }
        } catch (e) {}
      }
      if (okResp === null) return new Response('all cdn fail', { status: 502 });
      txt = okResp;
      const ybase = u.slice(0, u.lastIndexOf('/') + 1);
      const ylines = txt.split('\n').map(function (l) {
        const t = l.trim();
        if (!t || t[0] === '#') return l;
        return /^https?:/i.test(t) ? t : ybase + t;
      });
      return new Response(ylines.join('\n'), { headers: { 'content-type': 'application/vnd.apple.mpegurl', 'cache-control': 'no-store', 'access-control-allow-origin': '*' } });
    }
    if (url.pathname.indexOf('/cctv/p/') === 0) {
      const ck = decodeURIComponent(url.pathname.slice(8));
      const ch = CCTV_CH[ck];
      if (!ch) return new Response('no channel', { status: 404 });
      let u = null;
      try { u = await cyPlayUrl(ch[0], ch[1], 'fhd'); } catch (e) { u = null; }
      if (!u) return new Response('upstream fail', { status: 502 });
      const base = u.slice(0, u.lastIndexOf('/') + 1);
      let txt = '';
      try {
        const r = await fetch(u, { headers: { 'User-Agent': CY_UA } });
        if (!r.ok) return new Response('upstream ' + r.status, { status: 502 });
        txt = await r.text();
      } catch (e) { return new Response('upstream err', { status: 502 }); }
      const lines = txt.split('\n').map(l => {
        const t = l.trim();
        if (!t || t[0] === '#') return l;
        const abs = /^https?:/i.test(t) ? t : base + t;
        return 'https://cfg.m2027.icu/cctv/g?u=' + encodeURIComponent(abs);
      });
      return new Response(lines.join('\n'), { headers: { 'content-type': 'application/vnd.apple.mpegurl', 'cache-control': 'no-store', 'access-control-allow-origin': '*' } });
    }
    if (url.pathname === '/cctv/g') {
      const gu = url.searchParams.get('u');
      if (!gu || !/^https?:\/\/[^/]*(cctv\.cn|cctv\.com)\//i.test(gu)) return new Response('bad', { status: 400 });
      try {
        const r = await fetch(gu, { headers: { 'User-Agent': CY_UA } });
        const h = new Headers();
        h.set('content-type', r.headers.get('content-type') || 'video/mp2t');
        h.set('cache-control', 'public, max-age=300');
        h.set('access-control-allow-origin', '*');
        return new Response(r.body, { status: r.status, headers: h });
      } catch (e) { return new Response('err', { status: 502 }); }
    }
    if (url.pathname.indexOf('/cctv/s/') === 0) {
      const ck = decodeURIComponent(url.pathname.slice(8));
      if (!/^[A-Za-z0-9]+$/.test(ck)) return new Response('bad', { status: 400 });
      let target = null;
      const ch = CCTV_CH[ck];
      if (ch) { try { target = await cyPlayUrl(ch[0], ch[1], 'fhd'); } catch (e) { target = null; } }
      if (!target) {
        let alias = ck;
        for (const k in CY_ALIAS) { if (CY_ALIAS[k] === ck) { alias = k; break; } }
        try { target = await pickLive(env, alias, null); } catch (e) { target = null; }
      }
      if (!target) return new Response('line offline', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8', 'access-control-allow-origin': '*' } });
      return new Response(null, { status: 302, headers: { location: target, 'cache-control': 'no-store', 'access-control-allow-origin': '*' } });
    }
    if (url.pathname.indexOf('/live91/s/') === 0) {
      const ename = decodeURIComponent(url.pathname.slice(10));
      if (!/^[A-Za-z0-9_-]+$/.test(ename)) return new Response('bad', { status: 400 });
      const fq = url.searchParams.get('i');
      const target = fq === null ? await finalLive(env, ename, request.cf) : await pickLive(env, ename, parseInt(fq, 10), request.cf);
      if (!target) return new Response('line offline', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8', 'access-control-allow-origin': '*' } });
      return new Response(null, { status: 302, headers: { location: target, 'cache-control': 'no-store', 'access-control-allow-origin': '*' } });
    }
    if (/^\/gh\/mytv2026\/ysc-config\/main\/doubao_(?:hybrid(?:_v3|_v4)?|suspect_v5|universal3b?)\.json$/.test(url.pathname)) {
      return new Response('gone', { status: 410, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'access-control-allow-origin': '*' } });
    }
    if (url.pathname.startsWith('/dl/')) {
      const dn = url.pathname.slice(4);
      if (!/^[A-Za-z0-9_.-]+$/.test(dn)) return new Response('bad', { status: 400, headers: { 'cache-control': 'no-store' } });
      if (dn === 'xiangwei_pro_v10e_30001.apk') {
        return new Response(null, { status: 302, headers: { location: 'https://aka.doubaocdn.com/s/EIufZ2Vauv', 'cache-control': 'no-store', 'access-control-allow-origin': '*' } });
      }
      let ab = null;
      try { ab = await env.CFGLOG.get('dl:' + dn, 'arrayBuffer'); } catch (e) { ab = null; }
      if (!ab) return new Response('not found', { status: 404, headers: { 'cache-control': 'no-store', 'access-control-allow-origin': '*' } });
      return new Response(ab, {
        status: 200,
        headers: {
          'content-type': 'application/vnd.android.package-archive',
          'content-length': String(ab.byteLength),
          'content-disposition': 'attachment; filename="' + dn + '"',
          'cache-control': 'public, max-age=86400',
          'access-control-allow-origin': '*'
        }
      });
    }
    if (url.pathname.startsWith('/gh/')) {
      let rest = __testPath.slice(4);
      const semi = rest.indexOf(';md5;');
      if (semi > 0) rest = rest.slice(0, semi);
      if (!/^[A-Za-z0-9_.\-\/%]+$/.test(rest)) return new Response('bad', { status: 400 });
      if (rest.indexOf('%') >= 0) return new Response('bad', { status: 400 });
      if (rest.indexOf('..') >= 0 || /[\x00-\x1f]/.test(rest)) return new Response('bad', { status: 400 });
      if (/^mytv2026\/ysc-config\/(?:main|master|[0-9a-f]{7,40})\/doubao[^/]*\.json$/i.test(rest)) {
        return new Response('gone', { status: 410, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store, max-age=0', 'access-control-allow-origin': '*' } });
      }
      if (/^mytv2026\/ysc-config\/(?:main|master|[0-9a-f]{7,40})\/tryline[0-9]*\.json$/i.test(rest)) {
        return new Response('gone', { status: 410, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store, max-age=0', 'access-control-allow-origin': '*' } });
      }
      const isUpdateManifest = rest === 'mytv2026/mytv-update/main/latest.txt';
      const isXiangweiUpdate = /^mytv2026\/ysc-config\/(?:main|master|[0-9a-f]{7,40})\/pkg\/xiangwei_update_mpv\.json$/i.test(rest);
      const isXiangweiLive = /^mytv2026\/ysc-config\/(?:main|master|[0-9a-f]{7,40})\/pkg\/xiangwei_live_config\.json$/i.test(rest);
      const isXiangweiTable = /^mytv2026\/ysc-config\/(?:main|master|[0-9a-f]{7,40})\/pkg\/xiangwei_mytv_full_20261225(?:_v[23456])?\.json\.gz$/i.test(rest);
      const isXiangweiNoCache = isXiangweiUpdate || isXiangweiLive || isXiangweiTable;
      if (isUpdateManifest) {
        try {
          const kvManifest = await env.CFGLOG.get('update:latest');
          if (kvManifest) return new Response(kvManifest, { status: 200, headers: { 'content-type': 'text/plain; charset=utf-8', 'access-control-allow-origin': '*', 'cache-control': 'no-store' } });
        } catch (e) {}
      }
      if (isXiangweiUpdate) {
        return new Response(JSON.stringify({
          version: '3.1.12.80',
          url: 'https://aka.doubaocdn.com/s/Eq69QJOYdE',
          notes: '3.1.12.80：以 3.1.12.79 为基线重做专属 EXO/Media3 内核，接入 Nextlib FFmpeg 音频渲染，补齐 TrueHD / DTS-HD 等音频解码与 8 声道下混；共享预读限速提升到 660Mbps，兼容飞牛 Emby、免扫4K、网盘代理、WebDAV 及 HLS/DASH 无扩展名片源；双 DEX 加固。覆盖安装即可。'
        }), {
          status: 200,
          headers: { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*', 'cache-control': 'no-store, max-age=0' }
        });
      }
      if (isXiangweiLive) {
        return new Response(JSON.stringify({
          version: 15,
          default: "https://cfg.m2027.icu/gh/mytv2026/ysc-config/main/pkg/xiangwei_mytv_full_20261225_v6.json.gz",
          sources: [
            { name: "我的电视直播｜全频道（含91高清）", url: "https://cfg.m2027.icu/gh/mytv2026/ysc-config/main/pkg/xiangwei_mytv_full_20261225_v6.json.gz", enabled: true },
            { name: "频道库｜4000+线路（央视/卫视/地方归位）", url: "https://cfg.m2027.icu/gh/mytv2026/ysc-config/main/pkg/xw_src_pindao4000_20261225.m3u", enabled: true },
            { name: "巷尾烟花直播｜全频道（含3元高清）", url: "https://cfg.m2027.icu/gh/mytv2026/ysc-config/main/pkg/xw_src_quanpindao_20261225.m3u", enabled: true },
            { name: "直播｜吉视/CGTN（备用）", url: "https://cfg.m2027.icu/gh/mytv2026/ysc-config/main/pkg/xw_src_jishi_cgtn_20261225.m3u", enabled: true },
            { name: "直播｜港澳台全量（576条）", url: "https://cfg.m2027.icu/gh/mytv2026/ysc-config/main/pkg/xw_src_gangao_quan_20261225.m3u", enabled: true },
            { name: "直播｜港澳台精选（新锋云）", url: "https://cfg.m2027.icu/gh/mytv2026/ysc-config/main/pkg/xw_src_gangao_jingxuan_20261225.m3u", enabled: true },
            { name: "直播｜酒店源（实测74台）", url: "https://cfg.m2027.icu/gh/mytv2026/ysc-config/main/pkg/xw_src_hotel_20261226.m3u", enabled: true },
            { name: "直播｜经典老电影与剧场（10台）", url: "https://cfg.m2027.icu/gh/mytv2026/ysc-config/main/pkg/xw_src_classic_movies_20261226.m3u", enabled: true }
          ]
        }), {
          status: 200,
          headers: { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*', 'cache-control': 'no-store, max-age=0' }
        });
      }
      const urls = [];
      const m = rest.match(/^([^/]+)\/([^/]+)\/(main|master)\/(.+)$/);
      if (isUpdateManifest) {
        const bust = '?t=' + Date.now();
        urls.push('https://raw.githubusercontent.com/' + rest + bust);
        urls.push('https://ghfast.top/https://raw.githubusercontent.com/' + rest + bust);
      } else if (isXiangweiNoCache) {
        const bust = '?t=' + Date.now();
        if (m) urls.push(`https://github.com/${m[1]}/${m[2]}/raw/refs/heads/${m[3]}/${m[4]}${bust}`);
        urls.push('https://raw.githubusercontent.com/' + rest + bust);
        urls.push('https://ghfast.top/https://raw.githubusercontent.com/' + rest + bust);
      } else {
        if (m) urls.push(`https://cdn.jsdelivr.net/gh/${m[1]}/${m[2]}@${m[3]}/${m[4]}`);
        urls.push('https://ghfast.top/https://raw.githubusercontent.com/' + rest);
        urls.push('https://raw.githubusercontent.com/' + rest);
      }
      const noStore = isUpdateManifest || isXiangweiNoCache;
      let ghCacheKey = null;
      if (!noStore) {
        try {
          ghCacheKey = new Request('https://cfg.m2027.icu/__ghv3/' + rest);
          const hit = await caches.default.match(ghCacheKey);
          if (hit) {
            const hh = new Headers(hit.headers);
            hh.set('x-gh-cache', 'hit');
            return new Response(hit.body, { status: hit.status, headers: hh });
          }
        } catch (e) { ghCacheKey = null; }
      }
      const heavyFile = /\.(?:jar|zip|apk|jpg|jpeg|png|webp|gif|bmp|mp4|mkv|iso|gz)$/i.test(rest.split('?')[0]);
      const up2 = heavyFile ? await ghFetchSequential(urls, noStore) : await ghFetchRace(urls, noStore);
      if (up2) {
        const ct = ghNormalizeCT(rest, up2.ct);
        let bodyOut = up2.ab;
        let cleanedM3u = false;
        if (/\.m3u$/i.test(rest.split('?')[0])) {
          try {
            const cleaned = xwCleanM3uText(new TextDecoder().decode(up2.ab));
            bodyOut = cleaned.text;
            cleanedM3u = cleaned.removed > 0;
          } catch (e) {}
        }
        const cc = noStore ? 'no-store' : (cleanedM3u ? 'public, max-age=600' : 'public, max-age=86400');
        const resp = new Response(bodyOut, {
          status: 200,
          headers: {
            'content-type': ct,
            'access-control-allow-origin': '*',
            'cache-control': cc,
            'x-gh-cache': 'miss'
          }
        });
        if (ghCacheKey && ctx && ctx.waitUntil) {
          try { ctx.waitUntil(caches.default.put(ghCacheKey, resp.clone()).catch(() => {})); } catch (e) {}
        }
        return resp;
      }
      return new Response('not found', {
        status: 404,
        headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'access-control-allow-origin': '*' }
      });
    }
    if (url.pathname.startsWith('/py/') || url.pathname.startsWith('/data/files/py/')) {
      const name = url.pathname.replace(/^\/data\/files\/py\//, '').replace(/^\/py\//, '');
      if (!/^[A-Za-z0-9_.-]+$/.test(name)) {
        return new Response('# bad script name\n', {
          status: 400,
          headers: { 'content-type': 'text/plain; charset=utf-8', 'access-control-allow-origin': '*' }
        });
      }
      let body = '';
      let source = 'kv';
      if (name === 'fy_sep.py') {
        const fixed = await pyKvGet(env, 'py:fy_sep2.py');
        if (pyOk(fixed)) body = fixed;
      }
      if (!pyOk(body)) body = await pyKvGet(env, 'py:' + name);
      if (!pyOk(body) && name === 'mino.py') body = await pyKvGet(env, 'py_mino');
      if (!pyOk(body)) {
        body = await pyFetch(name);
        source = 'origin';
        if (pyOk(body)) await pyPut(env, name, body);
      }
      if (!pyOk(body)) {
        body = await pyKvGet(env, 'py_stale:' + name);
        if (pyOk(body)) source = 'stale';
      }
      if (!pyOk(body)) {
        try {
          const ckey = new Request('https://cfg.m2027.icu/__pycache/' + name);
          const hit = await caches.default.match(ckey);
          if (hit) {
            const t = await hit.text();
            if (pyOk(t)) { body = t; source = 'cache'; }
          }
        } catch (e) {}
      }
      if (!pyOk(body)) { body = PY_PLACEHOLDER; source = 'placeholder'; }
      const headers = {
        'content-type': 'text/plain; charset=utf-8',
        'access-control-allow-origin': '*',
        'cache-control': source === 'kv' ? 'public, max-age=300, stale-while-revalidate=86400' : 'public, max-age=60',
        'x-py-source': source
      };
      if (source === 'stale' || source === 'cache') headers['x-py-stale'] = '1';
      if (source === 'cache') headers['x-py-cache'] = '1';
      if (source === 'placeholder') headers['x-py-placeholder'] = '1';
      return new Response(body, { status: 200, headers });
    }
    if (/^\/py-[a-z0-9-]+\.json$/.test(url.pathname) || url.pathname === '/py-test.json' || url.pathname === '/py-config.json') {
      return new Response('test entry closed', { status: 410, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store, max-age=0', 'access-control-allow-origin': '*' } });
    }
    if (url.pathname === '/live/core7.m3u') {
      let pick = null;
      try { const v = await env.CFGLOG.get('live_pick'); if (v) pick = JSON.parse(v); } catch (e) {}
      const body = (pick && pick.ts && Date.now() - pick.ts < 7 * 86400000) ? core7ByPick(pick) : core7Body('plain');
      return new Response(body, {
        headers: {
          'content-type': 'application/vnd.apple.mpegurl; charset=utf-8',
          'access-control-allow-origin': '*',
          'cache-control': 'public, max-age=600'
        }
      });
    }
    if (url.pathname === '/live/core6.m3u') {
      let body = '';
      let ts = 0;
      try { const v = await env.CFGLOG.getWithMetadata('live_core6'); body = (v && v.value) || ''; ts = (v && v.metadata && v.metadata.ts) || 0; } catch (e) {}
      const now = Math.floor(Date.now() / 1000);
      if (!body || now - ts > 3600 || url.searchParams.get('r') === '1') {
        let got = '';
        const ups = [
          'https://raw.githubusercontent.com/fanmingming/live/main/tv/m3u/ipv6.m3u',
          'https://cdn.jsdelivr.net/gh/fanmingming/live@main/tv/m3u/ipv6.m3u'
        ];
        for (const u of ups) {
          if (got) break;
          try {
            const up = await fetch(u, { cf: { cacheTtl: 300 } });
            if (up.ok) { const t = await up.text(); if (t.indexOf('#EXTM3U') >= 0) got = t; }
          } catch (e) {}
        }
        if (got) { body = got; try { await env.CFGLOG.put('live_core6', body, { metadata: { ts: now } }); } catch (e) {} }
      }
      if (!body) body = '#EXTM3U\n';
      return new Response(body, {
        headers: {
          'content-type': 'application/vnd.apple.mpegurl; charset=utf-8',
          'access-control-allow-origin': '*',
          'cache-control': 'public, max-age=600'
        }
      });
    }
    if (url.pathname === '/live/test.m3u') {
      const T = [
        ['测-C3-ksjgj', 'http://ksjgj.cn:8888/udp/239.49.8.74:8000'],
        ['测-C3-220电信', 'http://220.167.170.193:4000/udp/239.120.2.32:5141'],
        ['测-C3-igz', 'http://u.igeizhe.com:2000/udp/238.1.78.170:7232'],
        ['测-C3-4000联通', 'http://tv.4000689877.com:4000/udp/239.253.232.191:8000'],
        ['测-C3-zp联通', 'http://tv.zhangzp.top:4022/udp/239.125.2.52:4120'],
        ['测-C3-swtyc', 'http://swtyc.f3322.org:8880/udp/239.69.1.122:10370'],
        ['测-C3-xk8', 'http://www.xk8.top:8001/udp/239.69.1.122:10370'],
        ['测-C3-dwphic', 'http://www.dwphic.com:9999/udp/239.69.1.122:10370'],
        ['测-C5-171移动', 'http://171.8.168.109:8800/udp/239.16.10.132:2000'],
        ['测-湖南-118电信', 'http://118.122.34.143:8888/udp/239.93.16.193:9630'],
        ['测-湖南-60联通', 'http://60.223.72.65:8001/udp/226.0.2.143:9056'],
        ['测-湖南-shjy', 'http://shjy.530070.xyz:8000/udp/239.77.1.5:5146'],
        ['测-C1-183移动', 'http://183.222.206.14:18097/udp/239.93.0.184:5140']
      ];
      let body = '#EXTM3U\n';
      for (const [n, u] of T) body += `#EXTINF:-1 tvg-name="${n}" group-title="线路测试",${n}\n${u}\n`;
      return new Response(body, {
        headers: {
          'content-type': 'application/vnd.apple.mpegurl; charset=utf-8',
          'access-control-allow-origin': '*',
          'cache-control': 'no-store, max-age=0'
        }
      });
    }
    if (url.pathname === '/live/91udp.m3u') {
      let body = '';
      let ts = 0;
      try { const v = await env.CFGLOG.getWithMetadata('live91udp'); body = (v && v.value) || ''; ts = (v && v.metadata && v.metadata.ts) || 0; } catch (e) {}
      const now = Math.floor(Date.now() / 1000);
      if (!body || now - ts > 900 || url.searchParams.get('r') === '1') {
        try { body = await build91udp(); await env.CFGLOG.put('live91udp', body, { metadata: { ts: now } }); } catch (e) { if (!body) body = '#EXTM3U\n'; }
      }
      return new Response(body, {
        headers: {
          'content-type': 'application/vnd.apple.mpegurl; charset=utf-8',
          'access-control-allow-origin': '*',
          'cache-control': 'public, max-age=300'
        }
      });
    }
    if (url.pathname === '/live/clean.m3u') {
      let t = '';
      try { t = (await env.CFGLOG.get('live_clean')) || ''; } catch (e) { t = ''; }
      if (!t) t = '#EXTM3U\n';
      return new Response(t, {
        headers: {
          'content-type': 'application/vnd.apple.mpegurl; charset=utf-8',
          'access-control-allow-origin': '*',
          'cache-control': 'public, max-age=600'
        }
      });
    }
    if (url.pathname === '/logo.png' || url.pathname === '/logo.jpg') {
      const hdr = { 'cache-control': 'no-store, max-age=0', 'access-control-allow-origin': '*' };
      try {
        const custom = await env.CFGLOG.get('logo_img');
        if (custom) {
          const ct = (await env.CFGLOG.get('logo_type')) || 'image/png';
          return new Response(b64Bytes(custom), { headers: Object.assign({ 'content-type': ct }, hdr) });
        }
      } catch (e) {}
      return new Response(logoBytes(), { headers: Object.assign({ 'content-type': 'image/png' }, hdr) });
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method Not Allowed', { status: 405 });
    if (url.pathname === '/total' || url.pathname === '/total/') {
      return new Response('Not Found', { status: 404, headers: { 'cache-control': 'no-store, max-age=0' } });
    }
    const __ua = request.headers.get('user-agent') || '';
    const __browser = /Mozilla\//i.test(__ua)
      && /(Chrome\/|Safari\/|Firefox\/|Edg\/|OPR\/|MiuiBrowser|UCBrowser|Quark|MicroMessenger|HuaweiBrowser|HeyTapBrowser)/i.test(__ua)
      && !/(okhttp|dalvik|exoplayer|mediaplayer|tvbox|vlc|lavf|mxplayer|ijkplayer)/i.test(__ua);
    if (__browser && (url.pathname === '/' || url.pathname === '/index.html' || url.pathname === '/full' || url.pathname === '/full/' || url.pathname === '/lite' || url.pathname === '/lite/' || url.pathname === '/test' || url.pathname === '/test/' || url.pathname.indexOf('/__cfgv14/') === 0)) {
      return new Response(BROWSER_PAGE, {
        status: 403,
        headers: {
          'content-type': 'text/html; charset=utf-8',
          'cache-control': 'no-store, no-cache, must-revalidate',
          'vary': 'User-Agent'
        }
      });
    }
    const gate = await cardGate(env, request, url);
    if (gate) return gate;
    const liteMode = url.pathname === '/lite' || url.pathname === '/lite/' || url.searchParams.get('lite') === '1';
    if (liteMode) {
      const lt = await loadLite();
      if (!lt) return new Response('lite config unavailable', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
      let lbody = stampLogo(lt, await logoVer(env));
      lbody = lbody.replace(/https:\/\/raw\.githubusercontent\.com\//g, 'https://cfg.m2027.icu/gh/');
      lbody = lbody.replace(/https:\/\/cfg\.m2027\.icu\/img(?![a-z0-9_\-])/gi, 'https://img27.icu');
      return new Response(lbody, {
        headers: {
          'content-type': 'application/json; charset=utf-8',
          'cache-control': 'no-store, max-age=0',
          'access-control-allow-origin': '*',
          'x-config-mode': 'lite'
        }
      });
    }
    const testMode = url.pathname === '/test' || url.pathname === '/test/';
    if (testMode) {
      const tcode = String(url.searchParams.get('t') || url.searchParams.get('code') || '').trim().toUpperCase();
      let tc = null;
      try {
        const row = await env.DB.prepare('SELECT data FROM cards WHERE code = ?').bind(tcode).first();
        if (row) tc = JSON.parse(row.data);
      } catch (e) {}
      if (!tc || String(tc.cfgName || '') !== '测试版9jar') {
        return new Response('test access denied', { status: 403, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
      }
      const uniMode = url.searchParams.get('u');
      const cfgFile = uniMode === '2' ? 'doubao_universal2.json' : (uniMode === '1' ? 'doubao_universal.json' : 'doubao_test.json');
      const tt = await loadTest(cfgFile);
      if (!tt) return new Response('test config unavailable', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
      let tbody = stampLogo(tt, await logoVer(env));
      tbody = tbody.replace(/https:\/\/raw\.githubusercontent\.com\//g, 'https://cfg.m2027.icu/gh/');
      tbody = tbody.replace(/https:\/\/cfg\.m2027\.icu\/img(?![a-z0-9_\-])/gi, 'https://img27.icu');
      try { const o = JSON.parse(tbody); o.name = uniMode === '2' ? 'mino影视｜测试版1jar_v2' : (uniMode === '1' ? 'mino影视｜测试版1jar' : 'mino影视｜测试版9jar'); tbody = JSON.stringify(o); } catch (e) {}
      return new Response(tbody, {
        headers: {
          'content-type': 'application/json; charset=utf-8',
          'cache-control': 'no-store, max-age=0',
          'access-control-allow-origin': '*',
          'x-config-mode': uniMode === '2' ? 'test1jar_v2' : (uniMode === '1' ? 'test1jar' : 'test9jar')
        }
      });
    }
    // 混合测试版：同一张卡，独立配置，不影响主配置
    if (url.pathname === '/beta' || url.pathname === '/beta/') {
      let bt = '';
      try { bt = await loadTest('doubao_beta.json'); } catch (e) { bt = ''; }
      if (!bt) {
        return new Response('beta config unavailable', {
          status: 503,
          headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'access-control-allow-origin': '*' }
        });
      }
      let bbody = stampLogo(bt, await logoVer(env));
      bbody = bbody.replace(/https:\/\/raw\.githubusercontent\.com\//g, 'https://cfg.m2027.icu/gh/');
      bbody = bbody.replace(/https:\/\/cfg\.m2027\.icu\/img(?![a-z0-9_\-])/gi, 'https://img27.icu');
      try { const o = JSON.parse(bbody); o.name = 'mino影视｜测试版·PY+jar'; bbody = JSON.stringify(o); } catch (e) {}
      return new Response(bbody, {
        headers: {
          'content-type': 'application/json; charset=utf-8',
          'cache-control': 'no-store, max-age=0',
          'access-control-allow-origin': '*',
          'x-config-mode': 'beta'
        }
      });
    }

    let ccNow = '';
    let cfgKey = '';
    let cfgStaleKey = '';
    let cfgStale = '';
    let cfgRobot = false;
    try {
      ccNow = String(url.searchParams.get('t') || url.searchParams.get('code') || '').trim().toUpperCase();
      if (ccNow) {
        cfgKey = CFG_KEY_PREFIX + ccNow;
        cfgStaleKey = CFG_STALE_PREFIX + ccNow;
        const ua0 = request.headers.get('user-agent') || '';
        cfgRobot = /curl|wget|python|headless|postman|scrapy|httpie/i.test(ua0);
        const primary = await kvRead(env, cfgKey);
        if (primary.value && cfgOk(primary.value)) {
          if (cfgRobot) return robotReject();
          return cfgResponse(primary.value, 'kv');
        }
        const st = await kvRead(env, cfgStaleKey);
        if (st.ok && cfgOk(st.value)) cfgStale = st.value;
        // 旧缓存先秒回，后台异步刷新，避免缓存过期时让电视端等回源
        if (primary.ok && cfgStale && ctx && ctx.waitUntil) {
          if (cfgRobot) return robotReject();
          ctx.waitUntil(refreshCfgCache(env, ccNow));
          return cfgResponse(cfgStale, 'kv-stale', true);
        }
        // 读 KV 失败时不再直接返回旧缓存，优先从 GitHub 拉最新配置
        // KV 不可用、stale 也没有时，才用 Cache API 做最后兜底
        if (!primary.ok && !cfgStale) {
          try {
            const h0 = await caches.default.match(new Request('https://cfg.m2027.icu/__' + CFG_CACHE_PREFIX + ccNow));
            if (h0) {
              if (cfgRobot) return robotReject();
              return h0;
            }
          } catch (e) {}
        }
      }
    } catch (e) { ccNow = ''; cfgKey = ''; cfgStaleKey = ''; cfgStale = ''; }
    let c = null;
    if (ccNow) {
      try {
        const cl = String((await env.CFGLOG.get('cardline_' + ccNow)) || '').trim().toLowerCase();
        if (/^[a-z0-9_-]{1,40}$/.test(cl)) {
          const lv = await env.CFGLOG.get('line_' + cl);
          if (lv && cfgOk(lv)) c = { text: lv, source: 'line:' + cl };
        }
      } catch (e) {}
    }
    if (!c) c = await loadConfig(env);
    if (c.source === 'fallback') c = await loadConfig(env);
    if (c.source === 'fallback') {
      if (cfgStale) return cfgResponse(cfgStale, 'kv-stale', true);
      if (ccNow) {
        try {
          const last = await caches.default.match(new Request('https://cfg.m2027.icu/__' + CFG_LAST_PREFIX + ccNow));
          if (last) return new Response(last.body, {
            headers: {
              'content-type': 'application/json; charset=utf-8',
              'cache-control': 'public, max-age=300',
              'access-control-allow-origin': '*',
              'x-config-stale': '1'
            }
          });
        } catch (e) {}
      }
    }
    const built = await buildCfgBody(env, c, ccNow);
    const body = built.body;
    const updated = built.updated;
    if (ctx && ctx.waitUntil) ctx.waitUntil(selfHeal(c.text, env));
    if (cfgKey && cfgStaleKey && c.source !== 'fallback') {
      const writes = putCfgCache(env, ccNow, body, updated, c.source);
      if (ctx && ctx.waitUntil) ctx.waitUntil(writes);
      else await writes;
    }
    return new Response(body, {
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store, max-age=0',
        'access-control-allow-origin': '*',
        'x-config-source': c.source,
        'x-config-updated': updated,
        'x-config-cache': 'swr16'
      }
    });
  }
};