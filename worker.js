import adminWorker from './admin.js';
const REMOTE = 'https://raw.githubusercontent.com/mytv2026/ysc-config/main/doubao.json';
const MIRRORS = [
  REMOTE,
  'https://ghfast.top/https://raw.githubusercontent.com/mytv2026/ysc-config/main/doubao.json',
  'https://cdn.jsdelivr.net/gh/mytv2026/ysc-config@main/doubao.json'
];
const FALLBACK = "{\"spider\":\"http://oss4liview.moji.com/thd_file/2026/12/06/1a22b4445703d74d897dfc2b747172cc.jpg;md5;3d05302028877115c7469a681efba898\",\"parses\":[{\"name\":\"王\",\"type\":1,\"url\":\"http://122.228.84.103:7777/api/?key=4Dk5tdayvY6NZufEMG&url=\"},{\"name\":\"二\",\"type\":1,\"url\":\"http://110.42.7.182:880/api/?key=7e84f07dc78fbb3406d64a1ab7d966b3&url=\"},{\"name\":\"小\",\"type\":1,\"url\":\"http://43.136.176.188:91/api/?key=4ef232e96172b0bda78d393c695fe7c4&url=\"},{\"name\":\"帅\",\"type\":1,\"url\":\"http://pan.qiaoji8.com/tvbox/neibu.php?url=\"}],\"doh\":[{\"name\":\"Google\",\"url\":\"https://dns.google/dns-query\",\"ips\":[\"8.8.4.4\",\"8.8.8.8\"]},{\"name\":\"Cloudflare\",\"url\":\"https://cloudflare-dns.com/dns-query\",\"ips\":[\"1.1.1.1\",\"1.0.0.1\",\"2606:4700:4700::1111\",\"2606:4700:4700::1001\"]},{\"name\":\"AdGuard\",\"url\":\"https://dns.adguard.com/dns-query\",\"ips\":[\"94.140.14.140\",\"94.140.14.141\"]},{\"name\":\"DNSWatch\",\"url\":\"https://resolver2.dns.watch/dns-query\",\"ips\":[\"84.200.69.80\",\"84.200.70.40\"]},{\"name\":\"Quad9\",\"url\":\"https://dns.quad9.net/dns-quer\",\"ips\":[\"9.9.9.9\",\"149.112.112.112\"]}],\"rules\":[{\"name\":\"proxy\",\"hosts\":[\"hlsztemgsplive.miguvideo.com=hlsztemgsplive.188766.xyz\",\"cache.ott.fifalive.itv.cmvideo.cn=fifalive.188766.xyz\",\"iptv.huuc.edu.cn=huucv6.188766.xyz\",\"raw.githubusercontent.com\",\"googlevideo.com\",\"cdn.v82u1l.com\",\"cdn.iz8qkg.com\",\"cdn.kin6c1.com\",\"c.biggggg.com\",\"c.olddddd.com\",\"haiwaikan.com\",\"www.histar.tv\",\"youtube.com\",\"uhibo.com\",\".*boku.*\",\".*nivod.*\",\".*ulivetv.*\"]},{\"name\":\"海外看\",\"hosts\":[\"haiwaikan\"],\"regex\":[\"10.0099\",\"10.3333\",\"16.0599\",\"8.1748\",\"12.33\",\"10.85\"]},{\"name\":\"火山嗅探\",\"hosts\":[\"huoshan.com\"],\"regex\":[\"item_id=\"]},{\"name\":\"抖音嗅探\",\"hosts\":[\"douyin.com\"],\"regex\":[\"is_play_url=\"]},{\"name\":\"農民嗅探\",\"hosts\":[\"toutiaovod.com\"],\"regex\":[\"video/tos/cn\"]},{\"name\":\"新视觉嗅探\",\"hosts\":[\"muzhi-video.bj.bcebos.com\"],\"regex\":[\"202403/\"]},{\"name\":\"七新嗅探\",\"hosts\":[\"api.52wyb.com\"],\"regex\":[\"m3u8?pt=m3u8\"]},{\"name\":\"夜市點擊\",\"hosts\":[\"yeslivetv.com\"],\"script\":[\"document.getElementsByClassName('vjs-big-play-button')[0].click()\"]},{\"name\":\"毛驢點擊\",\"hosts\":[\"www.maolvys.com\"],\"script\":[\"document.getElementsByClassName('swal-button swal-button--confirm')[0].click()\"]}],\"ads\":[\"mozai.4gtv.tv\",\"pv.vipwm.cc\",\"static-mozai.4gtv.tv\"],\"headers\":[{\"host\":\"hlsztemgsplive.miguvideo.com\",\"header\":{\"User-Agent\":\"bingcha/1.1 (mianfeifenxiang) \"}}],\"name\":\"豆包配置\",\"logo\":\"https://cfg.m2027.icu/logo.png?v=20261207c\",\"version\":\"202612071540\",\"updateTime\":\"2026-12-07 15:40 (北京时间)\",\"lives\":[{\"name\":\"Kimentanm\",\"type\":0,\"url\":\"https://down.nigx.cn/raw.githubusercontent.com/Kimentanm/aptv/master/m3u/iptv.m3u\",\"playerType\":2},{\"name\":\"范明明（需V6）\",\"type\":0,\"url\":\"https://nos.netease.com/ysf/3d75a78a0fc7ede372c03598d6d10367.m3u\",\"playerType\":2},{\"name\":\"虎牙一起看\",\"type\":0,\"url\":\"https://sub.ottiptv.cc/huyayqk.m3u\",\"playerType\":2,\"timeout\":10,\"ua\":\"okHttp/Mod-1.5.0.0\"},{\"name\":\"斗鱼一起看\",\"type\":0,\"url\":\"https://sub.ottiptv.cc/douyuyqk.m3u\",\"playerType\":2,\"timeout\":10,\"ua\":\"okHttp/Mod-1.5.0.0\"},{\"name\":\"YY轮播\",\"type\":0,\"url\":\"https://sub.ottiptv.cc/yylunbo.m3u\",\"playerType\":2,\"timeout\":10,\"ua\":\"okHttp/Mod-1.5.0.0\"}],\"sites\":[{\"key\":\"Douban\",\"name\":\"🐮【免费分享】🐮\",\"type\":3,\"api\":\"csp_NewDouBanGuard\",\"indexs\":1,\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":\"https://cdn.waimaimingtang.com/file/images/bwc/20260414181247-ae51abfbfe.txt\"},{\"key\":\"瓜子影视\",\"name\":\"🥇瓜子｜影视\",\"type\":3,\"api\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/py/GZYS.py\",\"changeable\":1},{\"key\":\"独播影视\",\"name\":\"独播库｜初忆\",\"type\":3,\"api\":\"csp_Duboku\",\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"师兄\",\"name\":\"大师兄影视｜初忆\",\"type\":3,\"api\":\"csp_AppV7\",\"ext\":{\"host\":\"http://app2.dsx.ac/ndsx.php\",\"version\":\"4.0.6\",\"version_number\":\"4006\",\"pk_id\":\"com.qdsj.zxt.hzjc\",\"build_time\":\"1790053427039\",\"sign_md5\":\"56a4bb80bd67422e9c5b48f003d445c8\",\"apk_length\":\"59954699\",\"platform\":\"\",\"platform_version\":\"TP1A.220624.014\",\"user_agent\":\"Dart/3.11(dart:io)\",\"private_key\":\"MIICdgIBADANBgkqhkiG9w0BAQEFAASCAmAwggJcAgEAAoGBAO9omsi+ys7fmBH3w1d0DfvRAQlj0wLB1BI3Xsb9WSiu4lEc1Me+XubnzTxaQPCBbnuZURerRrO981n9GhsQkDcWmtW+X1mpCllOWt8bbnWwKPsHqemRFxncDWE/d0nA9yrZn6nLVy/J7DJ3cVJlIs9bNLArqEiR8KVrAf1PNSLXAgMBAAECgYBGPn3z2q8s5cP7uaOSHFYiBZ/1PlniXDa6JY7ked9YJX/35qqz9LJps6evRpf5OTDOiRyXAkUbZedqBu5K9KArSGVyxp/Vym4b0siEVeM8qq9Gbf74lHPH+L+X/NmXemydwZHR1lU9PiLJVMsh8o6aAazkB8ijZcsNMyYZUSH36QJBAPvHq511Uz45lx5BtVSZClcUnqPRFSmNnRdjATikDzFTObemnGJU3eL/7VIPWtjEj9LvGP/WyX6gyo1zKc8BRtUCQQDza9oFnSmMHPkvrll/zMxcy3FeOTW0hctBhdIMbBmjJJyhlfTmBOvxwm8I91F05ydkSZ1yLuLhAjLxbjqs2fD7AkB/KOHQvW+UTqu22ULGfiCNyFkyrSc9/EqphBQa0ijmJX1R9nCm7Ou/eLgYKK8eKW/l/WGn3IeZT4XdGJu185QdAkBthqmivQRktuSoP5qlllCdsCxiaPtxLoI2CTBpxnoCngab7g0zMiO3s/Sh5CYSo69lwHnHVrFe7M5fM2nTPHzhAkEAiJETUvYFwCVKNGTYMzUg7v3QblqYXB+IhzcU37sHZOn6a46V5eJDadavIvuEmoxJHWTybi+1ZkN7LeUUg4ylCw==\"},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"荐片\",\"name\":\"荐片影视｜初忆\",\"api\":\"csp_JianPian\",\"type\":3,\"ext\":{\"site\":[\"https://www.whhyn.com\",\"https://www.zxfmj.com\"]},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"韩剧\",\"name\":\"韩剧TV｜初忆\",\"type\":3,\"api\":\"csp_XBPQ\",\"ext\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/json/韩剧看看.json\",\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"袋鼠影视初忆\",\"name\":\"袋鼠影视｜初忆\",\"type\":3,\"api\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/py/dsystv.py\"},{\"key\":\"py_166\",\"name\":\"[直]哔哩直播\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_166.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"biliys\",\"name\":\"🅱哔哩┃影视🅱\",\"type\":3,\"api\":\"csp_BiliYsGuard\",\"searchable\":1,\"quickSearch\":1,\"filterable\":1},{\"key\":\"bilibili\",\"name\":\" 🅱‍哔哩┃合集🅱‍\",\"type\":3,\"api\":\"csp_BiliGuard\",\"searchable\":1,\"quickSearch\":1,\"filterable\":1,\"changeable\":0,\"style\":{\"type\":\"rect\",\"ratio\":1.433},\"ext\":{\"json\":\"https://support-chat.rongcloud.cn/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBYkE9IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--47a8ff0e68559a89a9a75b37d09a2b0854dc5a8a/bili001.txt\"}},{\"key\":\"bilixiqu\",\"name\":\" 🅱‍哔哩┃戏曲🅱‍\",\"type\":3,\"api\":\"csp_BiliGuard\",\"searchable\":1,\"quickSearch\":1,\"filterable\":1,\"changeable\":0,\"style\":{\"type\":\"rect\",\"ratio\":1.433},\"ext\":{\"json\":\"https://storage.7x24cc.com/storage-server/presigned/ss1/a6-online-fileupload/newMediaImage/183E562_773_xiqu_20251130182006749newMediaImage.txt\"}},{\"key\":\"biliych\",\"name\":\" 🅱‍哔哩┃歌曲🅱‍\",\"type\":3,\"api\":\"csp_BiliGuard\",\"searchable\":1,\"quickSearch\":1,\"filterable\":1,\"changeable\":0,\"style\":{\"type\":\"rect\",\"ratio\":1.433},\"ext\":{\"json\":\"https://support-chat.rongcloud.cn/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBYkU9IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--3083f43a14e6b59f4bfe248478a3a8765b34bfdd/bilisong.txt\"}},{\"key\":\"编程\",\"name\":\"🧒编程┃哔哩\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/儿童编程.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"武术\",\"name\":\"🧒武术┃哔哩\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/儿童武术.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"csp_BBB\",\"name\":\"🅱️套餐┃哔哩\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/哔哩套餐1.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"csp_111BB\",\"name\":\"🅱️套餐2┃哔哩\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/哔哩套餐2.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"歌曲\",\"name\":\"🌈歌曲┃哔哩\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/歌曲MV.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"美食\",\"name\":\"🌈美食┃哔哩\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/美食.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"演唱\",\"name\":\"🅰️演唱┃哔哩\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/演唱会.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"戏曲\",\"name\":\"🅰️戏曲┃哔哩\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/戏曲合集.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"哔哩哔哩听书\",\"name\":\"🅰哔哩┃听书\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"changeable\":0,\"ext\":{\"n\":\"哔哩听书\",\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\"},\"style\":{\"type\":\"rect\",\"ratio\":1.618},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"py_301\",\"name\":\"[直]91电视直播\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_301.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_311\",\"name\":\"[直]网络直播\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_311.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_201\",\"name\":\"[音]酷我音乐\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_201.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_184\",\"name\":\"[短]河马短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_184.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_189\",\"name\":\"[短]石榴短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_189.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_193\",\"name\":\"[短]蚕驰短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_193.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_078\",\"name\":\"[影]抖音\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_078.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_304\",\"name\":\"[影]糖豆\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_304.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_303\",\"name\":\"[影]移动4K\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_303.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"Doubanaaaa\",\"name\":\"🐮【更新日期:20261206】🐮\",\"type\":3,\"api\":\"csp_NewDouBanGuard\",\"indexs\":1,\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":\"https://cdn.waimaimingtang.com/file/images/bwc/20260414181247-ae51abfbfe.txt\"},{\"key\":\"Wexconfig\",\"name\":\"🐮配置┃中心🐮\",\"type\":3,\"api\":\"csp_PanConfigGuard\",\"searchable\":0,\"changeable\":0,\"indexs\":0,\"style\":{\"type\":\"list\"}},{\"key\":\"MyPan\",\"name\":\"🐮我的┃网盘🐮\",\"type\":3,\"api\":\"csp_MyPanGuard\",\"searchable\":0,\"changeable\":0,\"indexs\":0,\"style\":{\"type\":\"list\"}},{\"key\":\"花卷\",\"name\":\"💓花卷┃4K💓‍\",\"type\":3,\"api\":\"csp_AiNewHuaJuanGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"玩偶\",\"name\":\"💓‍玩偶┃4K💓‍\",\"type\":3,\"api\":\"csp_AiNewWoggGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"AiNewGuanYing\",\"name\":\"💓‍观影┃4K💓‍\",\"type\":3,\"api\":\"csp_AiNewGuanYingGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"AiQwMkv\",\"name\":\"💓‍七味┃4K💓‍\",\"type\":3,\"api\":\"csp_AiQwMkvGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"AiNewPianKu\",\"name\":\"💓盘库┃4K💓\",\"type\":3,\"api\":\"csp_AiNewPianKuGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"AiNewHuBan\",\"name\":\"💓虎斑┃4K💓\",\"type\":3,\"api\":\"csp_AiNewHuBanGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"AiNewMuOu\",\"name\":\"💓木偶┃4K💓\",\"type\":3,\"api\":\"csp_AiNewMuOuGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"AiNewDuoDuo\",\"name\":\"💓多多┃4K💓\",\"type\":3,\"api\":\"csp_AiNewDuoDuoGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"AiNewJuTou\",\"name\":\"💓剧透┃4K💓\",\"type\":3,\"api\":\"csp_AiNewJuTouGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"AiNewLibvio\",\"name\":\"💓立播┃4K💓\",\"type\":3,\"api\":\"csp_AiNewLibvioGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"WexAiWenCai\",\"name\":\"💥文才┃秒播💥\",\"type\":3,\"api\":\"csp_WexAiWenCaiGuard\",\"searchable\":1,\"quickSearch\":1,\"changeable\":0},{\"key\":\"config\",\"name\":\"🐲配置｜中心\",\"type\":3,\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1117/18/45678ed1358a44f98727c98d82eca819.jpg;md5;b18f7557c71aadb6940634372f8be59a\",\"api\":\"csp_Config\",\"searchable\":0},{\"key\":\"csp_wogg1\",\"name\":\"🐲玩偶｜4K弹幕\",\"type\":3,\"changeable\":\"0\",\"api\":\"csp_Duopan\",\"filterable\":1,\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1117/18/45678ed1358a44f98727c98d82eca819.jpg;md5;b18f7557c71aadb6940634372f8be59a\",\"ext\":{\"site_urls\":[\"https://woog.nxog.eu.org\",\"https://ogwo.nxog.eu.org\",\"https://woog.nxog.fun\",\"https://woog.430520.xyz\",\"https://ogk0.nxog.eu.org\"],\"url_key\":\"wogg1\",\"threadinfo\":{\"chunksize\":477,\"threads\":16}}},{\"key\":\"夸快夸快\",\"name\":\"❤八零｜4K弹幕\",\"type\":3,\"api\":\"csp_PanWebShare\",\"searchable\":1,\"quickSearch\":1,\"filterable\":1,\"changeable\":1,\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/d095937888fa4f15887302c42bb4d0c4.png;md5;e46c1929e35b2d71a2156fdc5f720ec9\",\"ext\":{\"site\":[\"https://ogkk.nxog.eu.org\",\"https://ogk0.nxog.eu.org\",\"https://ogkk.nxog.fun\",\"https://ogkk.430520.xyz\",\"https://ogwo.nxog.eu.org\"]}},{\"key\":\"热播影视\",\"name\":\"💡热播｜影视\",\"type\":3,\"api\":\"csp_AppRJ\",\"searchable\":1,\"quickSearch\":1,\"filterable\":0,\"ext\":{\"url\":\"http://v.rbotv.cn\"},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"农民影视\",\"name\":\"💡农民｜影视\",\"type\":3,\"api\":\"csp_Wwys\",\"ext\":\"https://vip.wwgz.cn:5200\",\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"三六零\",\"name\":\"💡三六｜视频\",\"type\":3,\"api\":\"csp_SP360\",\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"骚火影视\",\"name\":\"💡骚火｜影视\",\"type\":3,\"api\":\"csp_SaoHuo\",\"playerType\":2,\"ext\":\"https://shdy5.us\",\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"金牌影视\",\"name\":\"💡金牌｜影视\",\"type\":3,\"api\":\"csp_Jpys\",\"ext\":\"https://m.sizhengxt.com,https://m.jiabaide.cn\",\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"瓜子1影视\",\"name\":\"💡瓜子｜影视\",\"type\":3,\"api\":\"csp_Gz360\",\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"移动\",\"name\":\"💡移动｜影视\",\"type\":3,\"api\":\"csp_Yidong4K\",\"searchable\":1,\"quickSearch\":1,\"filterable\":1,\"timeout\":60,\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"柠檬\",\"name\":\"💡柠檬｜影视\",\"type\":3,\"api\":\"csp_Nmvod\",\"playerType\":2,\"jar\":\"https://ncstatic.clewm.net/rsrc/2025/0915/15/e210975c2c794cbc8bb1839b54ac213e.png;md5;939FFBC2941A28CA533F2653FA4B449E\",\"ext\":\"7lj763gg402i7942503g839jg74h8h88highi40799jh6i6k454419l0l5184k0g549h0kg2i01i838i2h42g891lgg1\"},{\"key\":\"一起影视\",\"name\":\"💡一起┃影视\",\"type\":3,\"api\":\"csp_AppYQK\",\"searchable\":1,\"quickSearch\":1,\"filterable\":0,\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"咕噜\",\"name\":\"💡咕噜┃影视\",\"type\":3,\"api\":\"csp_Gulu\",\"searchable\":1,\"quickSearch\":1,\"filterable\":1,\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"布布\",\"name\":\"💡布布┃影视\",\"type\":3,\"api\":\"csp_YunDuo\",\"searchable\":1,\"quickSearch\":1,\"filterable\":1,\"ext\":{\"host\":\"https://323433ssdfd.top\",\"finger\":\"WF-2c064bc5b3400788f31b848849bc3a60f835423ba2dfe69d7ea93974c216e4f2\",\"aid\":\"com.web.player\",\"sk\":\"WEB-50a8e9c84a1dc05669a692ded99a2dac46527229e607a7be15db88dbc59059d1\",\"client\":\"8f3d2a1c7b6e5d4c9a0b1f2e3d4c5b6a\",\"sign\":\"ddtvf65f3a83d6d9ad6f\"},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"球类\",\"name\":\"⚽️球类┃合集\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/球类合集.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"球星\",\"name\":\"⚽️球星┃合集\",\"type\":3,\"api\":\"csp_Bili\",\"searchable\":0,\"quickSearch\":0,\"filterable\":0,\"ext\":{\"cookie\":\"http://127.0.0.1:9978/file/TVBox/bili_cookie.txt\",\"json\":\"https://cdn.jsdmirror.com/gh/ouhaibo1980/tvbox2@main/Bil/球星合集.json\"},\"style\":{\"type\":\"rect\",\"ratio\":1.597},\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"push_agent\",\"name\":\"📢手机｜推送\",\"type\":3,\"api\":\"csp_Push\",\"searchable\":0,\"filterable\":0,\"changeable\":0,\"jar\":\"https://ncstatic-file.clewm.net/rsrc/2026/1122/22/2062a4fae276455781c8fecdc35bb5c1.png;md5;1c9f4de0a26ff7ebe4cfc4b2217a7c01\"},{\"key\":\"py_012\",\"name\":\"[影]1234影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_012.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_013\",\"name\":\"[影]37电影网\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_013.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_014\",\"name\":\"[影]4K影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_014.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_016\",\"name\":\"[影]55影院\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_016.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_017\",\"name\":\"[影]6080影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_017.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_018\",\"name\":\"[影]6080新视觉\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_018.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_019\",\"name\":\"[影]66大片网\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_019.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_020\",\"name\":\"[影]808影院\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_020.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_021\",\"name\":\"[影]CNFLIX\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_021.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_022\",\"name\":\"[影]E佬苹果\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_022.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_023\",\"name\":\"[影]FoFo影院\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_023.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_024\",\"name\":\"[影]LIBVIO\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_024.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_026\",\"name\":\"[影]ZIP0影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_026.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_029\",\"name\":\"[影]pomo\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_029.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_030\",\"name\":\"[影]vidhub\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_030.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_031\",\"name\":\"[影]一席\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_031.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_032\",\"name\":\"[影]一起刷\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_032.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_033\",\"name\":\"[影]一起影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_033.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_034\",\"name\":\"[影]云朵视频\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_034.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_036\",\"name\":\"[影]优酷\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_036.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_037\",\"name\":\"[影]低端影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_037.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_040\",\"name\":\"[影]兔岛影院\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_040.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_042\",\"name\":\"[影]八戒影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_042.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_043\",\"name\":\"[影]共青春\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_043.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_044\",\"name\":\"[影]农民影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_044.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_045\",\"name\":\"[影]初见影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_045.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_047\",\"name\":\"[影]剧集网\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_047.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_048\",\"name\":\"[影]努努影院\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_048.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_049\",\"name\":\"[影]华数TV\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_049.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_054\",\"name\":\"[影]周六影库\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_054.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_055\",\"name\":\"[影]咕噜\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_055.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_057\",\"name\":\"[影]咸鱼影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_057.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_058\",\"name\":\"[影]嗷呜\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_058.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_059\",\"name\":\"[影]嘀嗒影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_059.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_061\",\"name\":\"[影]多多影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_061.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_062\",\"name\":\"[影]多瑙影院\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_062.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_067\",\"name\":\"[影]奇点影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_067.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_068\",\"name\":\"[影]威视TV\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_068.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_070\",\"name\":\"[影]小苹果\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_070.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_071\",\"name\":\"[影]小鸡暴走\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_071.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_072\",\"name\":\"[影]山水影视\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_072.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_170\",\"name\":\"[短]28短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_170.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_171\",\"name\":\"[短]55短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_171.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_173\",\"name\":\"[短]全能短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_173.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_174\",\"name\":\"[短]喜福短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_174.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_175\",\"name\":\"[短]在线短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_175.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_176\",\"name\":\"[短]开心短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_176.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_177\",\"name\":\"[短]悟圣短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_177.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_179\",\"name\":\"[短]映刻短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_179.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_180\",\"name\":\"[短]果果短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_180.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_181\",\"name\":\"[短]樱桃短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_181.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_182\",\"name\":\"[短]毒舌短剧\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_182.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_183\",\"name\":\"[短]河马剧场\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_183.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_154\",\"name\":\"[漫]MiFun动漫\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_154.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_155\",\"name\":\"[漫]共和国动漫\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_155.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_156\",\"name\":\"[漫]动漫巴士\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_156.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_157\",\"name\":\"[漫]哈密瓜\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_157.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_194\",\"name\":\"[音]DJ呦呦\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_194.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_195\",\"name\":\"[音]DJ哟哟\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_195.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_196\",\"name\":\"[音]千千音乐\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_196.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_197\",\"name\":\"[音]影子音乐\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_197.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_005\",\"name\":\"[书]275听书\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_005.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_007\",\"name\":\"[书]喜马拉雅\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_007.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_008\",\"name\":\"[书]悦听\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_008.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_167\",\"name\":\"[直]央视网\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_167.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_163\",\"name\":\"[瑟]星梦Asmr\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_163.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_025\",\"name\":\"[影]VS影院\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_025.py\",\"searchable\":1,\"quickSearch\":1},{\"key\":\"py_313\",\"name\":\"[影]木偶4K网盘\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_313.py\",\"searchable\":1,\"quickSearch\":1,\"ext\":\"{\\\"quarkck\\\": \\\"__pus=ae97231410b4e8af97257562b9c092adAAQ18t3SPpYnDfL8kUMgBjo7+BUCXhFvwPchKQnHKGdwPGqSi/58L1yYfxTYgRBWwwvAm2/EgEVtpAVPKh8LsxR5; __uid=AAQGmEQWyxYD3gfmpNg+x1hJ; __puus=6be66190b91d5efb5cf193dd640b9662AAS+c+uggXM5h5R/8V3uokPPUHyGHgGL1ZfgYNmT8MAooOK31eG3I5AzAbmN3ckMo5omPsm8E8AMn96n3NwLiTu/1Sbu74gsF8crreEErMLtzFPKdU44ceUFu2wsRXuUnbhwGsMRGfjOU7DTD95JS0jLsjlHsoQ3YNm+spWPtY//a+tnzkWkJxxAm6Qe6ChqrpYEqX1DQQmdSlSc4CgEjmv7\\\"}\"},{\"key\":\"py_314\",\"name\":\"[Emby]天の\",\"type\":3,\"api\":\"https://cfg.m2027.icu/py/py_314.py\",\"searchable\":1,\"quickSearch\":1,\"ext\":\"{\\\"server\\\": \\\"https://emby.bangumi.ca:443\\\", \\\"username\\\": \\\"www392194001\\\", \\\"password\\\": \\\"\\\", \\\"proxy\\\": \\\"\\\"}\"}]}";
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

function stampLogo(text) {
  try {
    const d = JSON.parse(text);
    if (d && typeof d === 'object' && d.logo !== LOGO_URL) {
      d.logo = LOGO_URL;
      return JSON.stringify(d);
    }
    return text;
  } catch (e) { return text; }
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

async function cardGate(env, request, url) {
  // 卡密模式：没卡 / 卡不对 / 卡失效 → 拦住
  let mode = 'card';
  try { const r = await env.DB.prepare("SELECT v FROM meta WHERE k = 'mode'").first(); if (r && r.v) mode = r.v; } catch (e) {}
  if (mode !== 'card') return null;

  const code = String(url.searchParams.get('t') || url.searchParams.get('code') || '').trim().toUpperCase();
  const deny = (txt, err) => new Response(err ? JSON.stringify({ status: 'error', error: err, msg: txt }) : txt, {
    status: err ? 403 : 503,
    headers: { 'content-type': err ? 'application/json; charset=utf-8' : 'text/plain; charset=utf-8', 'cache-control': 'no-store' }
  });
  if (!code) return deny('你好哥，惊不惊喜？意不意外？');
  let row = null;
  try { row = await env.DB.prepare('SELECT data FROM cards WHERE code = ?').bind(code).first(); } catch (e) {}
  if (!row) return deny('卡号不存在，或已经失效', 'token_rejected');
  let card;
  try { card = JSON.parse(row.data); } catch (e) { return deny('卡号数据坏了', 'token_rejected'); }
  if (card.on === false) return deny('这张卡已经作废', 'token_rejected');
  if (card.ban) return deny('这张卡被拉黑了', 'token_rejected');
  if (card.exp && card.exp < Date.now()) return deny('这张卡到期了，续一张吧', 'token_expired');

  try {
    const ua = request.headers.get('user-agent') || '';
    const ip = request.headers.get('cf-connecting-ip') || '';
    const dev = devName(ua, request);
    card.uses = (card.uses || 0) + 1;
    card.lastAt = Date.now();
    card.lastIp = ip;
    card.lastUa = ua.slice(0, 200);
    if (dev && dev !== '播放器') card.dev = dev;
    else if (!card.dev) card.dev = '播放器';
    if (ip) card.bindIp = card.bindIp || ip;
    const seg = ip.includes('.') ? ip.split('.').slice(0, 2).join('.') : ip.slice(0, 10);
    card.seen = card.seen || [];
    if (seg && !card.seen.some((x) => x.k === seg)) { card.seen.push({ k: seg, t: Date.now() }); card.seen = card.seen.slice(-6); }
    await env.DB.prepare('UPDATE cards SET data = ? WHERE code = ?').bind(JSON.stringify(card), code).run();
  } catch (e) {}
  return null;
}

async function loadConfig() {
  for (const u of MIRRORS) {
    try {
      const r = await fetch(u, {
        headers: { 'user-agent': 'ysc-config-worker' },
        cf: { cacheTtl: 60, cacheEverything: true }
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
    if (referer) return null;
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
const L91_LIST = [["cctv1hd","CCTV-1HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv2hd","CCTV-2HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv3hd","CCTV-3HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv4hd","CCTV-4HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv5hd","CCTV-5HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv6hd","CCTV-6HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv7hd","CCTV-7HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv8hd","CCTV-8HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv9hd","CCTV-9HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv10hd","CCTV-10HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv11hd","CCTV-11HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv12hd","CCTV-12HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv13hd","CCTV-13HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv14hd","CCTV-14HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv15hd","CCTV-15HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv16hd","CCTV-16HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv17hd","CCTV-17HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv5p","CCTV-5+HD","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv4o","CCTV-4中文国际欧洲","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv4m","CCTV-4中文国际美洲","http://tb.91kds.cn/tb1/cctv.png","央视"],["cwjd","重温经典","http://tb.91kds.cn/tb1/cwjd.jpg","央视"],["cctv164k","CCTV16-4K超高清","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv4k","CCTV-4K超高清","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv8k","CCTV-8K超高清","http://tb.91kds.cn/tb1/cctv.png","央视"],["hjjc","CCTV-怀旧剧场","http://tb.91kds.cn/tb1/cctv.png","央视"],["dyjc","CCTV-第一剧场","http://tb.91kds.cn/tb1/cctv.png","央视"],["fyjc","CCTV-风云剧场","http://tb.91kds.cn/tb1/cctv.png","央视"],["fyyy","CCTV-风云音乐","http://tb.91kds.cn/tb1/cctv.png","央视"],["fyzq","CCTV-风云足球","http://tb.91kds.cn/tb1/cctv.png","央视"],["gfjs","CCTV-兵器科技","http://tb.91kds.cn/tb1/cctv.png","央视"],["sjdl","CCTV-世界地理","http://tb.91kds.cn/tb1/cctv.png","央视"],["nxss","CCTV-女性时尚","http://tb.91kds.cn/tb1/cctv.png","央视"],["ystq","CCTV-央视台球","http://tb.91kds.cn/tb1/cctv.png","央视"],["dszn","CCTV-电视指南","http://tb.91kds.cn/tb1/cctv.png","央视"],["gefwq","CCTV-高尔夫网球","http://tb.91kds.cn/tb1/cctv.png","央视"],["ysjp","CCTV-央视文化精品","http://tb.91kds.cn/tb1/cctv.png","央视"],["wsjk","CCTV-卫生健康","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv1","CCTV-1综合","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv2","CCTV-2财经","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv3","CCTV-3综艺","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv4","CCTV-4中文国际","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv5","CCTV-5体育","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv6","CCTV-6电影","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv7","CCTV-7国防军事","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv8","CCTV-8电视剧","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv9","CCTV-9纪录","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv10","CCTV-10科教","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv11","CCTV-11戏曲","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv12","CCTV-12社会与法","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv13","CCTV-13新闻","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv14","CCTV-14少儿","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv15","CCTV-15音乐","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctv17","CCTV-17农业农村","http://tb.91kds.cn/tb1/cctv.png","央视"],["cctvnews","CGTN","http://tb.91kds.cn/tb1/cgtn.jpg","央视"],["cctv9y","CGTN纪录","http://tb.91kds.cn/tb1/cgtn.jpg","央视"],["cctvf","CGTN法语","http://tb.91kds.cn/tb1/cgtn.jpg","央视"],["cctve","CGTN西班牙语","http://tb.91kds.cn/tb1/cgtn.jpg","央视"],["cctva","CGTN阿拉伯语","http://tb.91kds.cn/tb1/cgtn.jpg","央视"],["cctvr","CGTN俄罗斯语","http://tb.91kds.cn/tb1/cgtn.jpg","央视"],["lgs","中央新影-老故事","http://tb.91kds.cn/tb1/zyxy-lgs.jpg","央视"],["zxs","中央新影-中学生","http://tb.91kds.cn/tb1/zyxy-zxs.jpg","央视"],["fxzl","中央新影-发现之旅","http://tb.91kds.cn/tb1/zyxy-fxzl.jpg","央视"],["cetv1hd","中国教育1HD","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","央视"],["cetv1","中国教育1","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","央视"],["cetv2","中国教育2","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","央视"],["cetv3","中国教育3","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","央视"],["cetv4","中国教育4","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","央视"],["zqjy","早期教育","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","央视"],["zgqx","中国天气","http://tb.91kds.cn/tb1/cctv-zgqx.jpg","央视"],["jcjj","睛彩竞技","http://tb.91kds.cn/tb1/jctv.jpg","央视"],["jclq","睛彩篮球","http://tb.91kds.cn/tb1/jctv.jpg","央视"],["jcqs","睛彩青少","http://tb.91kds.cn/tb1/jctv.jpg","央视"],["jcgcw","睛彩广场舞","http://tb.91kds.cn/tb1/jctv.jpg","央视"],["chcdz","CHC动作电影","http://tb.91kds.cn/tb1/bjchc.jpg","央视"],["chchd","CHC影迷电影","http://tb.91kds.cn/tb1/bjchc.jpg","央视"],["chcjt","CHC家庭影院","http://tb.91kds.cn/tb1/bjchc.jpg","央视"],["hnwshd","湖南卫视HD","http://tb.91kds.cn/tb1/hnws.jpg","卫视"],["jswshd","江苏卫视HD","http://tb.91kds.cn/tb1/jsws.jpg","卫视"],["zjwshd","浙江卫视HD","http://tb.91kds.cn/tb1/zjws.jpg","卫视"],["dfwshd","东方卫视HD","http://tb.91kds.cn/tb1/dfws.jpg","卫视"],["gdwshd","广东卫视HD","http://tb.91kds.cn/tb1/gdws.jpg","卫视"],["szwshd","深圳卫视HD","http://tb.91kds.cn/tb1/szws.jpg","卫视"],["bjwshd","北京卫视HD","http://tb.91kds.cn/tb1/bjws.jpg","卫视"],["tjwshd","天津卫视HD","http://tb.91kds.cn/tb1/tjws.jpg","卫视"],["sdwshd","山东卫视HD","http://tb.91kds.cn/tb1/sdws.jpg","卫视"],["hbwshd","湖北卫视HD","http://tb.91kds.cn/tb1/hbws.png","卫视"],["hljwshd","黑龙江卫视HD","http://tb.91kds.cn/tb1/hljws.jpg","卫视"],["hewshd","河北卫视HD","http://tb.91kds.cn/tb1/hews.png","卫视"],["ahwshd","安徽卫视HD","http://tb.91kds.cn/tb1/ahws.jpg","卫视"],["lnwshd","辽宁卫视HD","http://tb.91kds.cn/tb1/lnws.jpg","卫视"],["dnwshd","东南卫视HD","http://tb.91kds.cn/tb1/dnws.jpg","卫视"],["jxwshd","江西卫视HD","http://tb.91kds.cn/tb1/jxws.jpg","卫视"],["cqwshd","重庆卫视HD","http://tb.91kds.cn/tb1/cqws.jpg","卫视"],["scwshd","四川卫视HD","http://tb.91kds.cn/tb1/scws.png","卫视"],["gxwshd","广西卫视HD","http://tb.91kds.cn/tb1/gxws.png","卫视"],["ynwshd","云南卫视HD","http://tb.91kds.cn/tb1/ynws.jpg","卫视"],["hawshd","河南卫视HD","http://tb.91kds.cn/tb1/haws.jpg","卫视"],["snwshd","陕西卫视HD","http://tb.91kds.cn/tb1/snws.jpg","卫视"],["gzwshd","贵州卫视HD","http://tb.91kds.cn/tb1/gzws.jpg","卫视"],["jlwshd","吉林卫视HD","http://tb.91kds.cn/tb1/jlws.jpg","卫视"],["lywshd","海南卫视HD","http://tb.91kds.cn/tb1/hiws.jpg","卫视"],["gswshd","甘肃卫视HD","http://tb.91kds.cn/tb1/gsws.jpg","卫视"],["sxwshd","山西卫视HD","http://tb.91kds.cn/tb1/sxws.jpg","卫视"],["hnws","湖南卫视","http://tb.91kds.cn/tb1/hnws.jpg","卫视"],["jsws","江苏卫视","http://tb.91kds.cn/tb1/jsws.jpg","卫视"],["zjws","浙江卫视","http://tb.91kds.cn/tb1/zjws.jpg","卫视"],["dfws","东方卫视","http://tb.91kds.cn/tb1/dfws.jpg","卫视"],["gdws","广东卫视","http://tb.91kds.cn/tb1/gdws.jpg","卫视"],["szws","深圳卫视","http://tb.91kds.cn/tb1/szws.jpg","卫视"],["bjws","北京卫视","http://tb.91kds.cn/tb1/bjws.jpg","卫视"],["tjws","天津卫视","http://tb.91kds.cn/tb1/tjws.jpg","卫视"],["sdws","山东卫视","http://tb.91kds.cn/tb1/sdws.jpg","卫视"],["hbws","湖北卫视","http://tb.91kds.cn/tb1/hbws.png","卫视"],["hews","河北卫视","http://tb.91kds.cn/tb1/hews.png","卫视"],["gzws","贵州卫视","http://tb.91kds.cn/tb1/gzws.jpg","卫视"],["hljws","黑龙江卫视","http://tb.91kds.cn/tb1/hljws.jpg","卫视"],["nfws","大湾区卫视","http://tb.91kds.cn/tb1/gdws.jpg","卫视"],["sxws","山西卫视","http://tb.91kds.cn/tb1/sxws.jpg","卫视"],["lnws","辽宁卫视","http://tb.91kds.cn/tb1/lnws.jpg","卫视"],["ahws","安徽卫视","http://tb.91kds.cn/tb1/ahws.jpg","卫视"],["dnws","东南卫视","http://tb.91kds.cn/tb1/dnws.jpg","卫视"],["qhws","青海卫视","http://tb.91kds.cn/tb1/qhws.jpg","卫视"],["ynws","云南卫视","http://tb.91kds.cn/tb1/ynws.jpg","卫视"],["jxws","江西卫视","http://tb.91kds.cn/tb1/jxws.jpg","卫视"],["haws","河南卫视","http://tb.91kds.cn/tb1/haws.jpg","卫视"],["snws","陕西卫视","http://tb.91kds.cn/tb1/snws.jpg","卫视"],["jlws","吉林卫视","http://tb.91kds.cn/tb1/jlws.jpg","卫视"],["gxws","广西卫视","http://tb.91kds.cn/tb1/gxws.png","卫视"],["xzws","西藏卫视","http://tb.91kds.cn/tb1/xzws.png","卫视"],["nmgws","内蒙古卫视","http://tb.91kds.cn/tb1/nmgws.jpg","卫视"],["scws","四川卫视","http://tb.91kds.cn/tb1/scws.png","卫视"],["nxws","宁夏卫视","http://tb.91kds.cn/tb1/nxws.jpg","卫视"],["gsws","甘肃卫视","http://tb.91kds.cn/tb1/gsws.jpg","卫视"],["cqws","重庆卫视","http://tb.91kds.cn/tb1/cqws.jpg","卫视"],["xjws","新疆卫视","http://tb.91kds.cn/tb1/xjws.png","卫视"],["lyws","海南卫视","http://tb.91kds.cn/tb1/hiws.jpg","卫视"],["btws","兵团卫视","http://tb.91kds.cn/tb1/btws.jpg","卫视"],["xmws","厦门卫视","http://tb.91kds.cn/tb1/xmws.jpg","卫视"],["hxws","海峡卫视","http://tb.91kds.cn/tb1/hxws.jpg","卫视"],["ssws","三沙卫视","http://tb.91kds.cn/tb1/hissws.jpg","卫视"],["ybws","延边卫视","http://tb.91kds.cn/tb1/ybws.jpg","卫视"],["kbws","康巴卫视","http://tb.91kds.cn/tb1/scws.png","卫视"],["nmmy","内蒙古蒙语","http://tb.91kds.cn/tb1/nmgws.jpg","卫视"],["qhzy","安多卫视","http://tb.91kds.cn/tb1/qhws.jpg","卫视"],["snnl","农林卫视","http://tb.91kds.cn/tb1/snnl.jpg","卫视"],["xzzy","西藏藏语","http://tb.91kds.cn/tb1/xzws.png","卫视"],["cctv1hd","CCTV-1HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv2hd","CCTV-2HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv3hd","CCTV-3HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv4hd","CCTV-4HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv5hd","CCTV-5HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv6hd","CCTV-6HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv7hd","CCTV-7HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv8hd","CCTV-8HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv9hd","CCTV-9HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv10hd","CCTV-10HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv11hd","CCTV-11HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv12hd","CCTV-12HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv13hd","CCTV-13HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv14hd","CCTV-14HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv15hd","CCTV-15HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv16hd","CCTV-16HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv17hd","CCTV-17HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cctv5p","CCTV-5+HD","http://tb.91kds.cn/tb1/cctv.png","高清"],["cetv1hd","中国教育1HD","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","高清"],["hnwshd","湖南卫视HD","http://tb.91kds.cn/tb1/hnws.jpg","高清"],["jswshd","江苏卫视HD","http://tb.91kds.cn/tb1/jsws.jpg","高清"],["zjwshd","浙江卫视HD","http://tb.91kds.cn/tb1/zjws.jpg","高清"],["dfwshd","东方卫视HD","http://tb.91kds.cn/tb1/dfws.jpg","高清"],["gdwshd","广东卫视HD","http://tb.91kds.cn/tb1/gdws.jpg","高清"],["szwshd","深圳卫视HD","http://tb.91kds.cn/tb1/szws.jpg","高清"],["bjwshd","北京卫视HD","http://tb.91kds.cn/tb1/bjws.jpg","高清"],["tjwshd","天津卫视HD","http://tb.91kds.cn/tb1/tjws.jpg","高清"],["sdwshd","山东卫视HD","http://tb.91kds.cn/tb1/sdws.jpg","高清"],["hbwshd","湖北卫视HD","http://tb.91kds.cn/tb1/hbws.png","高清"],["hljwshd","黑龙江卫视HD","http://tb.91kds.cn/tb1/hljws.jpg","高清"],["hewshd","河北卫视HD","http://tb.91kds.cn/tb1/hews.png","高清"],["ahwshd","安徽卫视HD","http://tb.91kds.cn/tb1/ahws.jpg","高清"],["lnwshd","辽宁卫视HD","http://tb.91kds.cn/tb1/lnws.jpg","高清"],["dnwshd","东南卫视HD","http://tb.91kds.cn/tb1/dnws.jpg","高清"],["jxwshd","江西卫视HD","http://tb.91kds.cn/tb1/jxws.jpg","高清"],["cqwshd","重庆卫视HD","http://tb.91kds.cn/tb1/cqws.jpg","高清"],["scwshd","四川卫视HD","http://tb.91kds.cn/tb1/scws.png","高清"],["gxwshd","广西卫视HD","http://tb.91kds.cn/tb1/gxws.png","高清"],["ynwshd","云南卫视HD","http://tb.91kds.cn/tb1/ynws.jpg","高清"],["hawshd","河南卫视HD","http://tb.91kds.cn/tb1/haws.jpg","高清"],["snwshd","陕西卫视HD","http://tb.91kds.cn/tb1/snws.jpg","高清"],["gzwshd","贵州卫视HD","http://tb.91kds.cn/tb1/gzws.jpg","高清"],["jlwshd","吉林卫视HD","http://tb.91kds.cn/tb1/jlws.jpg","高清"],["lywshd","海南卫视HD","http://tb.91kds.cn/tb1/hiws.jpg","高清"],["gswshd","甘肃卫视HD","http://tb.91kds.cn/tb1/gsws.jpg","高清"],["sxwshd","山西卫视HD","http://tb.91kds.cn/tb1/sxws.jpg","高清"],["shxwhd","上海新闻HD","http://tb.91kds.cn/tb1/shtv.jpg","高清"],["shdsjhd","东方影视HD","http://tb.91kds.cn/tb1/shtv.jpg","高清"],["shylhd","上海都市HD","http://tb.91kds.cn/tb1/shyl.png","高清"],["wxtyhd","五星体育HD","http://tb.91kds.cn/tb1/shtv.jpg","高清"],["yxfyhd","游戏风云HD","http://tb.91kds.cn/tb1/shyxfy.jpg","高清"],["shsshd","生活时尚HD","http://tb.91kds.cn/tb1/shss.jpg","高清"],["jbtyhd","劲爆体育HD","http://tb.91kds.cn/tb1/shjbty.jpg","高清"],["dycjhd","第一财经HD","http://tb.91kds.cn/tb1/shdycj.jpg","高清"],["dsjchd","都市剧场HD","http://tb.91kds.cn/tb1/shdsjc.jpg","高清"],["hxjchd","多彩文体HD","http://tb.91kds.cn/tb1/shhxjc.jpg","高清"],["dmxchd","动漫秀场HD","http://tb.91kds.cn/tb1/shdmxc.jpg","高清"],["qjshd","乐游频道HD","http://tb.91kds.cn/tb1/shqjs.jpg","高清"],["xsj","新视觉HD","http://tb.91kds.cn/tb1/shxsj.jpg","高清"],["xdkthd","哈哈炫动HD","http://tb.91kds.cn/tb1/shxdkt.jpg","高清"],["scemdy4k","四川峨眉电影HD","http://tb.91kds.cn/tb1/scws.png","高清"],["cctv164k","CCTV16-4K超高清","http://tb.91kds.cn/tb1/cctv.png","4K"],["cctv4k","CCTV-4K超高清","http://tb.91kds.cn/tb1/cctv.png","4K"],["bjws4k","北京卫视4K","http://tb.91kds.cn/tb1/bjws.jpg","4K"],["gdws4k","广东卫视4K","http://tb.91kds.cn/tb1/gdws.jpg","4K"],["szws4k","深圳卫视4K","http://tb.91kds.cn/tb1/szws.jpg","4K"],["hnws4k","湖南卫视4K","http://tb.91kds.cn/tb1/hnws.jpg","4K"],["zjws4k","浙江卫视4K","http://tb.91kds.cn/tb1/zjws.jpg","4K"],["jsws4k","江苏卫视4K","http://tb.91kds.cn/tb1/jsws.jpg","4K"],["dfws4k","东方卫视4K","http://tb.91kds.cn/tb1/dfws.jpg","4K"],["sdws4k","山东卫视4K","http://tb.91kds.cn/tb1/sdws.jpg","4K"],["scws4k","四川卫视4K","http://tb.91kds.cn/tb1/scws.jpg","4K"],["gdtvs3","广东4K超高清","http://tb.91kds.cn/tb1/gdws.jpg","4K"],["gdgzsh","广州南国都市4K","http://tb.91kds.cn/tb1/gdgztv.png","4K"],["cctv6hd","CCTV-6HD","http://tb.91kds.cn/tb1/cctv.png","影视"],["cctv8hd","CCTV-8HD","http://tb.91kds.cn/tb1/cctv.png","影视"],["lbcl","成龙电影","http://tb.91kds.cn/tb1/1905.jpg","影视"],["lblzy","林正英影院","http://tb.91kds.cn/tb1/1905.jpg","影视"],["lbzrf","周润发电影","http://tb.91kds.cn/tb1/1905.jpg","影视"],["lbzxc","周星驰电影","http://tb.91kds.cn/tb1/1905.jpg","影视"],["lbssdy","邵氏电影","http://tb.91kds.cn/tb1/1905.jpg","影视"],["lbssdz","邵氏动作","http://tb.91kds.cn/tb1/1905.jpg","影视"],["lbsswx","邵氏武侠","http://tb.91kds.cn/tb1/1905.jpg","影视"],["lbssxj","邵氏喜剧","http://tb.91kds.cn/tb1/1905.jpg","影视"],["hyzxc","周星驰","http://tb.91kds.cn/tb1/1905.jpg","影视"],["hylzy","林正英","http://tb.91kds.cn/tb1/1905.jpg","影视"],["hjjc","CCTV-怀旧剧场","http://tb.91kds.cn/tb1/cctv.png","影视"],["dyjc","CCTV-第一剧场","http://tb.91kds.cn/tb1/cctv.png","影视"],["fyjc","CCTV-风云剧场","http://tb.91kds.cn/tb1/cctv.png","影视"],["cctv6","CCTV-6电影","http://tb.91kds.cn/tb1/cctv.png","影视"],["cctv8","CCTV-8电视剧","http://tb.91kds.cn/tb1/cctv.png","影视"],["cctv11","CCTV-11戏曲","http://tb.91kds.cn/tb1/cctv.png","影视"],["chcdz","CHC动作电影","http://tb.91kds.cn/tb1/bjchc.jpg","影视"],["chchd","CHC影迷电影","http://tb.91kds.cn/tb1/bjchc.jpg","影视"],["chcjt","CHC家庭影院","http://tb.91kds.cn/tb1/bjchc.jpg","影视"],["gdlnxq","岭南戏曲","http://tb.91kds.cn/tb1/gdws.jpg","影视"],["hndsj","湖南电视剧","http://tb.91kds.cn/tb1/hnws.jpg","影视"],["hndy","湖南电影","http://tb.91kds.cn/tb1/hnws.jpg","影视"],["dsjchd","都市剧场HD","http://tb.91kds.cn/tb1/shdsjc.jpg","影视"],["hxjchd","多彩文体HD","http://tb.91kds.cn/tb1/shhxjc.jpg","影视"],["shdsj","东方影视","http://tb.91kds.cn/tb1/shtv.jpg","影视"],["hxjc","多彩文体","http://tb.91kds.cn/tb1/shhxjc.jpg","影视"],["scemdy","四川峨眉电影","http://tb.91kds.cn/tb1/scws.png","影视"],["mg265218862","高清大片","http://tb.91kds.cn/tb1/migu.jpg","影视"],["mg265218878","追剧少女","http://tb.91kds.cn/tb1/migu.jpg","影视"],["mg265218930","新片放映厅","http://tb.91kds.cn/tb1/migu.jpg","影视"],["mg265218955","热剧联播","http://tb.91kds.cn/tb1/migu.jpg","影视"],["mg265219029","云上电影院","http://tb.91kds.cn/tb1/migu.jpg","影视"],["mg265667449","TVB剧场","http://tb.91kds.cn/tb1/migu.jpg","影视"],["mg265667553","成龙作品集","http://tb.91kds.cn/tb1/migu.jpg","影视"],["cctv5hd","CCTV-5HD","http://tb.91kds.cn/tb1/cctv.png","体育"],["cctv5p","CCTV-5+HD","http://tb.91kds.cn/tb1/cctv.png","体育"],["fyzq","CCTV-风云足球","http://tb.91kds.cn/tb1/cctv.png","体育"],["ystq","CCTV-央视台球","http://tb.91kds.cn/tb1/cctv.png","体育"],["gefwq","CCTV-高尔夫网球","http://tb.91kds.cn/tb1/cctv.png","体育"],["cctv5","CCTV-5体育","http://tb.91kds.cn/tb1/cctv.png","体育"],["cctv17","CCTV-17农业农村","http://tb.91kds.cn/tb1/cctv.png","体育"],["jcjj","睛彩竞技","http://tb.91kds.cn/tb1/jctv.jpg","体育"],["jclq","睛彩篮球","http://tb.91kds.cn/tb1/jctv.jpg","体育"],["jcqs","睛彩青少","http://tb.91kds.cn/tb1/jctv.jpg","体育"],["jcgcw","睛彩广场舞","http://tb.91kds.cn/tb1/jctv.jpg","体育"],["btv6","北京体育休闲","http://tb.91kds.cn/tb1/bjws.jpg","体育"],["shdy","四海钓鱼","http://tb.91kds.cn/tb1/bjshdy.jpg","体育"],["gdty","广东体育","http://tb.91kds.cn/tb1/gdws.jpg","体育"],["gztywq","天元围棋","http://tb.91kds.cn/tb1/gztywq.jpg","体育"],["hnklcd","快乐垂钓","http://tb.91kds.cn/tb1/hnws.jpg","体育"],["jsty","江苏体育休闲","http://tb.91kds.cn/tb1/jsws.jpg","体育"],["lnty","辽宁体育","http://tb.91kds.cn/tb1/lnws.jpg","体育"],["sntv7","陕西体育休闲","http://tb.91kds.cn/tb1/snws.jpg","体育"],["sdty","山东体育休闲","http://tb.91kds.cn/tb1/sdws.jpg","体育"],["wxtyhd","五星体育HD","http://tb.91kds.cn/tb1/shtv.jpg","体育"],["yxfyhd","游戏风云HD","http://tb.91kds.cn/tb1/shyxfy.jpg","体育"],["jbtyhd","劲爆体育HD","http://tb.91kds.cn/tb1/shjbty.jpg","体育"],["xsj","新视觉HD","http://tb.91kds.cn/tb1/shxsj.jpg","体育"],["jbty","劲爆体育","http://tb.91kds.cn/tb1/shjbty.jpg","体育"],["yxfy","游戏风云","http://tb.91kds.cn/tb1/shyxfy.jpg","体育"],["tjtv5","天津体育","http://tb.91kds.cn/tb1/tjws.jpg","体育"],["mg265218759","体坛名栏汇","http://tb.91kds.cn/tb1/migu.jpg","体育"],["mg265218921","赛事最经典","http://tb.91kds.cn/tb1/migu.jpg","体育"],["mg291879018","足球频道","http://tb.91kds.cn/tb1/migu.jpg","体育"],["cctv14hd","CCTV-14HD","http://tb.91kds.cn/tb1/cctv.png","动漫"],["cctv14","CCTV-14少儿","http://tb.91kds.cn/tb1/cctv.png","动漫"],["btvkk","北京卡酷少儿","http://tb.91kds.cn/tb1/bjws.jpg","动漫"],["cqse","重庆少儿","http://tb.91kds.cn/tb1/cqws.jpg","动漫"],["fjse","福建少儿","http://tb.91kds.cn/tb1/dnws.jpg","动漫"],["fjfztv4","福州少儿","http://tb.91kds.cn/tb1/fjfztv.jpg","动漫"],["gsse","甘肃少儿频道","http://tb.91kds.cn/tb1/gsws.jpg","动漫"],["gdjjkt","嘉佳卡通","http://tb.91kds.cn/tb1/gdws.jpg","动漫"],["gdtvs5","广东少儿","http://tb.91kds.cn/tb1/gdws.jpg","动漫"],["gdszse","深圳少儿","http://tb.91kds.cn/tb1/szws.jpg","动漫"],["hiqs","海南少儿","http://tb.91kds.cn/tb1/hiws.jpg","动漫"],["hese","河北少儿科教","http://tb.91kds.cn/tb1/hews.png","动漫"],["hljse","黑龙江少儿","http://tb.91kds.cn/tb1/hljws.jpg","动漫"],["ymkt","优漫卡通","http://tb.91kds.cn/tb1/jsymkt.jpg","动漫"],["jsnjse","南京少儿","http://tb.91kds.cn/tb1/jsnjtv.jpg","动漫"],["jxtv6","江西少儿家庭","http://tb.91kds.cn/tb1/jxws.jpg","动漫"],["nmse","内蒙古少儿频道","http://tb.91kds.cn/tb1/nmgws.jpg","动漫"],["sdse","山东少儿","http://tb.91kds.cn/tb1/sdws.jpg","动漫"],["dmxchd","动漫秀场HD","http://tb.91kds.cn/tb1/shdmxc.jpg","动漫"],["sccdtv6","成都少儿","http://tb.91kds.cn/tb1/sccdtv.png","动漫"],["zjtv8","浙江少儿","http://tb.91kds.cn/tb1/zjws.jpg","动漫"],["zjhztv5","杭州青少体育","http://tb.91kds.cn/tb1/zjhztv.jpg","动漫"],["cctv2hd","CCTV-2HD","http://tb.91kds.cn/tb1/cctv.png","财经"],["cctv2","CCTV-2财经","http://tb.91kds.cn/tb1/cctv.png","财经"],["ahhftv3","合肥科创","http://tb.91kds.cn/tb1/ahhftv.jpg","财经"],["btv5","北京财经","http://tb.91kds.cn/tb1/bjws.jpg","财经"],["hejj","河北经济生活","http://tb.91kds.cn/tb1/hews.png","财经"],["jscftx","财富天下","http://tb.91kds.cn/tb1/jsws.jpg","财经"],["jswxtv5","无锡经济","http://tb.91kds.cn/tb1/jswxtv.jpg","财经"],["lnjj","辽宁经济","http://tb.91kds.cn/tb1/lnws.jpg","财经"],["jtlc","家庭理财","http://tb.91kds.cn/tb1/lnjtlc.jpg","财经"],["sdlytv2","临沂经济频道","http://tb.91kds.cn/tb1/sdlytv.jpg","财经"],["dycjhd","第一财经HD","http://tb.91kds.cn/tb1/shdycj.jpg","财经"],["dfcj","东方财经","http://tb.91kds.cn/tb1/shdfcj.jpg","财经"],["dycj","第一财经","http://tb.91kds.cn/tb1/shdycj.jpg","财经"],["cctv3hd","CCTV-3HD","http://tb.91kds.cn/tb1/cctv.png","综艺"],["fyyy","CCTV-风云音乐","http://tb.91kds.cn/tb1/cctv.png","综艺"],["cctv3","CCTV-3综艺","http://tb.91kds.cn/tb1/cctv.png","综艺"],["cctv15","CCTV-15音乐","http://tb.91kds.cn/tb1/cctv.png","综艺"],["ahzy","安徽综艺体育","http://tb.91kds.cn/tb1/ahws.jpg","综艺"],["cqyl","重庆文体娱乐","http://tb.91kds.cn/tb1/cqws.jpg","综艺"],["gxzy","广西综艺旅游","http://tb.91kds.cn/tb1/gxws.png","综艺"],["hesjz2","石家庄文化娱乐","http://tb.91kds.cn/tb1/hesjztv.jpg","综艺"],["hbestv2","恩施文旅","http://tb.91kds.cn/tb1/hbestv.jpg","综艺"],["hnyl","湖南娱乐","http://tb.91kds.cn/tb1/hnws.jpg","综艺"],["jszy","江苏综艺","http://tb.91kds.cn/tb1/jsws.jpg","综艺"],["jsnjyl","南京文旅纪录","http://tb.91kds.cn/tb1/jsnjtv.jpg","综艺"],["jswxtv2","无锡娱乐","http://tb.91kds.cn/tb1/jswxtv.jpg","综艺"],["jlfz","吉林综艺文化","http://tb.91kds.cn/tb1/jlws.jpg","综艺"],["jlcctv2","长春文旅体育","http://tb.91kds.cn/tb1/jlcctv.jpg","综艺"],["sdzy","山东综艺","http://tb.91kds.cn/tb1/sdws.jpg","综艺"],["shylhd","上海都市HD","http://tb.91kds.cn/tb1/shyl.png","综艺"],["shsshd","生活时尚HD","http://tb.91kds.cn/tb1/shss.jpg","综艺"],["mg625133682","相声小品精选","http://tb.91kds.cn/tb1/migu.jpg","综艺"],["mg629942228","最强综艺趴","http://tb.91kds.cn/tb1/migu.jpg","综艺"],["mg654102378","24小时体育台","http://tb.91kds.cn/tb1/migu.jpg","综艺"],["mg713600957","排球频道","http://tb.91kds.cn/tb1/migu.jpg","综艺"],["cctv10hd","CCTV-10HD","http://tb.91kds.cn/tb1/cctv.png","教育"],["cctv10","CCTV-10科教","http://tb.91kds.cn/tb1/cctv.png","教育"],["zxs","中央新影-中学生","http://tb.91kds.cn/tb1/zyxy-zxs.jpg","教育"],["cetv1hd","中国教育1HD","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","教育"],["cetv1","中国教育1","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","教育"],["cetv2","中国教育2","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","教育"],["cetv3","中国教育3","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","教育"],["cetv4","中国教育4","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","教育"],["zqjy","早期教育","http://tb.91kds.cn/tb1/cctv-zgjy.jpg","教育"],["ahkj","安徽农业科教","http://tb.91kds.cn/tb1/ahws.jpg","教育"],["ahhftv4","合肥教育法制","http://tb.91kds.cn/tb1/ahhftv.jpg","教育"],["btv3","北京纪实科教","http://tb.91kds.cn/tb1/bjws.jpg","教育"],["cqkj","重庆红叶","http://tb.91kds.cn/tb1/cqws.jpg","教育"],["fjjy","福建教育","http://tb.91kds.cn/tb1/fjjy.jpg","教育"],["gxlztv3","柳州科教","http://tb.91kds.cn/tb1/gxlztv.png","教育"],["gxpd","国学频道","http://tb.91kds.cn/tb1/bjswjz.jpg","教育"],["hazzjy","郑州教育频道","http://tb.91kds.cn/tb1/hazzjy.jpg","教育"],["haaytv3","安阳文旅频道","http://tb.91kds.cn/tb1/haaytv.jpg","教育"],["hanytv3","南阳科教频道","http://tb.91kds.cn/tb1/hanytv.jpg","教育"],["halytv2","洛阳科教频道","http://tb.91kds.cn/tb1/halytv.jpg","教育"],["hapdsjy","平顶山教育","http://tb.91kds.cn/tb1/hapdsjy.jpg","教育"],["hbjy","湖北教育","http://tb.91kds.cn/tb1/hbws.png","教育"],["hbwhjy","武汉教育频道","http://tb.91kds.cn/tb1/hbwhjy.jpg","教育"],["hnjy","湖南教育","http://tb.91kds.cn/tb1/hnjy.jpg","教育"],["jsjy","江苏教育","http://tb.91kds.cn/tb1/jsws.jpg","教育"],["jsnjkj","南京教科","http://tb.91kds.cn/tb1/jsnjtv.jpg","教育"],["jswxjy","无锡教育频道","http://tb.91kds.cn/tb1/jswxjy.jpg","教育"],["jxjy","江西教育频道","http://tb.91kds.cn/tb1/jxjy.jpg","教育"],["lnjy","辽宁教育青少","http://tb.91kds.cn/tb1/lnws.jpg","教育"],["sdjy","山东教育卫视","http://tb.91kds.cn/tb1/sdjy.jpg","教育"],["sdrztv2","日照公共频道","http://tb.91kds.cn/tb1/sdrztv.jpg","教育"],["sdzztv2","枣庄经济生活","http://tb.91kds.cn/tb1/sdzztv.jpg","教育"],["sdwftv4","潍坊科教文旅","http://tb.91kds.cn/tb1/sdwftv.jpg","教育"],["shjy","上海教育","http://tb.91kds.cn/tb1/shjy.jpg","教育"],["sxkj","山西社会与法治","http://tb.91kds.cn/tb1/sxws.jpg","教育"],["sxyqkj","阳泉科教","http://tb.91kds.cn/tb1/sxyqtv.jpg","教育"],["sctv8","四川科教频道","http://tb.91kds.cn/tb1/scws.png","教育"],["ynkmjy","昆明教育","http://tb.91kds.cn/tb1/ynkmjy.jpg","教育"],["zjtv4","浙江教科影视","http://tb.91kds.cn/tb1/zjws.jpg","教育"],["cctv13hd","CCTV-13HD","http://tb.91kds.cn/tb1/cctv.png","新闻"],["cctv13","CCTV-13新闻","http://tb.91kds.cn/tb1/cctv.png","新闻"],["cctvnews","CGTN","http://tb.91kds.cn/tb1/cgtn.jpg","新闻"],["btv9","北京新闻","http://tb.91kds.cn/tb1/bjws.jpg","新闻"],["cqxw","重庆新闻","http://tb.91kds.cn/tb1/cqws.jpg","新闻"],["fjxw","福建新闻","http://tb.91kds.cn/tb1/dnws.jpg","新闻"],["gdxw","广东新闻","http://tb.91kds.cn/tb1/gdws.jpg","新闻"],["gdgzxw","广州新闻","http://tb.91kds.cn/tb1/gdgztv.png","新闻"],["gxxw","广西新闻","http://tb.91kds.cn/tb1/gxws.png","新闻"],["hixw","海南新闻","http://tb.91kds.cn/tb1/hiws.jpg","新闻"],["hljxw","黑龙江新闻法治","http://tb.91kds.cn/tb1/hljws.jpg","新闻"],["hatv6","河南新闻","http://tb.91kds.cn/tb1/haws.jpg","新闻"],["sntv1","陕西新闻资讯","http://tb.91kds.cn/tb1/snws.jpg","新闻"],["shxwhd","上海新闻HD","http://tb.91kds.cn/tb1/shtv.jpg","新闻"],["sctv4","四川新闻频道","http://tb.91kds.cn/tb1/scws.png","新闻"],["cctv9hd","CCTV-9HD","http://tb.91kds.cn/tb1/cctv.png","纪录"],["hycxldb","陈翔六点半","http://tb.91kds.cn/tb1/1905.jpg","纪录"],["gfjs","CCTV-兵器科技","http://tb.91kds.cn/tb1/cctv.png","纪录"],["sjdl","CCTV-世界地理","http://tb.91kds.cn/tb1/cctv.png","纪录"],["cctv9","CCTV-9纪录","http://tb.91kds.cn/tb1/cctv.png","纪录"],["cctv9y","CGTN纪录","http://tb.91kds.cn/tb1/cgtn.jpg","纪录"],["lgs","中央新影-老故事","http://tb.91kds.cn/tb1/zyxy-lgs.jpg","纪录"],["fxzl","中央新影-发现之旅","http://tb.91kds.cn/tb1/zyxy-fxzl.jpg","纪录"],["hawwbk","文物宝库","http://tb.91kds.cn/tb1/haws.jpg","纪录"],["hnjyjs","金鹰纪实","http://tb.91kds.cn/tb1/hnws.jpg","纪录"],["qjshd","乐游频道HD","http://tb.91kds.cn/tb1/shqjs.jpg","纪录"],["shmdy","魔都眼","http://tb.91kds.cn/tb1/shjs.jpg","纪录"],["xjspd","新纪实","http://tb.91kds.cn/tb1/shjs.jpg","纪录"],["qjs","乐游频道","http://tb.91kds.cn/tb1/shqjs.jpg","纪录"],["qsdw","求索动物","http://tb.91kds.cn/tb1/twtspd.jpg","纪录"],["qsjl","求索纪录","http://tb.91kds.cn/tb1/twtspd.jpg","纪录"],["qskx","求索科学","http://tb.91kds.cn/tb1/twtspd.jpg","纪录"],["qssh","求索生活","http://tb.91kds.cn/tb1/twtspd.jpg","纪录"],["zjhztv6","杭州导视纪录","http://tb.91kds.cn/tb1/zjhztv.jpg","纪录"],["cctvf","CGTN法语","http://tb.91kds.cn/tb1/cgtn.jpg","国际"],["cctve","CGTN西班牙语","http://tb.91kds.cn/tb1/cgtn.jpg","国际"],["cctva","CGTN阿拉伯语","http://tb.91kds.cn/tb1/cgtn.jpg","国际"],["cctvr","CGTN俄罗斯语","http://tb.91kds.cn/tb1/cgtn.jpg","国际"],["ahgj","安徽国际","http://tb.91kds.cn/tb1/ahws.jpg","国际"],["gdgj","大湾区卫视(国际版)","http://tb.91kds.cn/tb1/gdws.jpg","国际"],["gdszgj","深圳国际","http://tb.91kds.cn/tb1/szws.jpg","国际"],["gxgj","广西国际","http://tb.91kds.cn/tb1/gxws.png","国际"],["hngj","湖南国际","http://tb.91kds.cn/tb1/hnws.jpg","国际"],["jsgj","江苏国际","http://tb.91kds.cn/tb1/jsws.jpg","国际"],["yngj","云南澜湄国际","http://tb.91kds.cn/tb1/ynws.jpg","国际"],["zjtv10","浙江国际","http://tb.91kds.cn/tb1/zjws.jpg","国际"],["ajgw","爱家购物","http://tb.91kds.cn/tb1/bjws.jpg","购物"],["gdnfgw","南方购物","http://tb.91kds.cn/tb1/gdws.jpg","购物"],["gxgw","广西乐思购","http://tb.91kds.cn/tb1/gxws.png","购物"],["gzjygw","家有购物","http://tb.91kds.cn/tb1/gzjygw.jpg","购物"],["hegw","河北三佳购物","http://tb.91kds.cn/tb1/hews.png","购物"],["hatv7","河南欢腾购物","http://tb.91kds.cn/tb1/haws.jpg","购物"],["hnklg","快乐购","http://tb.91kds.cn/tb1/hnws.jpg","购物"],["jlgw","家有购物","http://tb.91kds.cn/tb1/jlws.jpg","购物"],["lngw","辽宁宜佳购物","http://tb.91kds.cn/tb1/lnws.jpg","购物"],["sdgw","山东居家购物","http://tb.91kds.cn/tb1/sdws.jpg","购物"],["dfgw","东方购物","http://tb.91kds.cn/tb1/shdfgw.jpg","购物"],["sxgw","优购物","http://tb.91kds.cn/tb1/sxygw.jpg","购物"],["sccdtv8","成都每日购物","http://tb.91kds.cn/tb1/sccdtv.png","购物"],["zjhyg","好易购","http://tb.91kds.cn/tb1/zjws.jpg","购物"]];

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

async function liveM3u(extra) {
  const cache = caches.default;
  const key = new Request('https://cfg.m2027.icu/__lm3u/v2/' + (extra ? 'all' : 'core'));
  try { const hit = await cache.match(key); if (hit) return await hit.text(); } catch (e) {}
  const body = await buildM3u();
  try { await cache.put(key, new Response(body, { headers: { 'cache-control': 'max-age=1800' } })); } catch (e) {}
  return body;
}
async function liveTxt(extra) {
  const m3u = await liveM3u(extra);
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
const L1080_LIST = [
  ['浙江卫视', 'http://ali-m-l.cztv.com/channels/lantian/channel001/1080p.m3u8'],
  ['浙江卫视·备用', 'https://ali-xwl.cztv.com/live/channel011080Plxw.m3u8'],
  ['东方卫视', 'http://bp-resource-dfl.bestv.cn/155/3/video.m3u8'],
  ['东方卫视4K', 'http://bp-resource-dfl.bestv.cn/148/3/video.m3u8'],
  ['河北卫视', 'http://event.pull.hebtv.com/jishi/weishi_tingyun.m3u8'],
  ['黑龙江卫视', 'https://idclive.hljtv.com:4430/live/hljws_own.m3u8'],
  ['湖南卫视', 'https://txmov2.a.kwimgs.com/bs3/video-hls/5199687338554291078_hlsb.m3u8'],
  ['延边卫视', 'https://srs.iyb983.cn/video/CYS/index.m3u8'],
  ['CGTN', 'http://english-livetx.cgtn.com/hls/yypdyyctzb_hd.m3u8'],
  ['TVBS亚洲', 'http://38.64.72.148:80/hls/modn/list/4005/playlist.m3u8']
];
async function live1080() {
  const rows = ['#EXTM3U'];
  for (const [nm, u] of L1080_LIST) {
    rows.push('#EXTINF:-1 tvg-name="' + nm + '" group-title="1080P精选",' + nm);
    rows.push(u);
  }
  return rows.join('\n') + '\n';
}
export default {
  async scheduled(event, env, ctx) {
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
  },
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/admin' || url.pathname.startsWith('/admin/')) {
      // 日常后台：新版（源码在 mytv2026/ysc-admin），配色和图标沿用老后台
      return adminWorker.fetch(request, env, ctx);
    }
    if (url.pathname === '/admin2' || url.pathname.startsWith('/admin2/')) {
      // 新版管理台（试跑用，别给日常入口）：源码在 mytv2026/ysc-admin
      return adminWorker.fetch(new Request(request.url.replace('/admin2', '/admin'), request), env, ctx);
    }
    if (url.pathname === '/health') {
      const c = await loadConfig();
      let sites = 0, updated = '';
      try { const j = JSON.parse(c.text); sites = (j.sites || []).length; updated = j.updateTime || ''; } catch (e) {}
      return Response.json({ ok: true, sites, updated, source: c.source });
    }
    if (url.pathname === '/live1080.m3u') {
      const body = await live1080();
      return new Response(body, { headers: { 'content-type': 'audio/x-mpegurl; charset=utf-8', 'cache-control': 'public, max-age=600', 'access-control-allow-origin': '*' } });
    }
    if (url.pathname === '/live91.m3u' || url.pathname === '/live91-all.m3u') {
      const body = await liveM3u(url.pathname.endsWith('all.m3u'));
      return new Response(body, { headers: { 'content-type': 'audio/x-mpegurl; charset=utf-8', 'cache-control': 'public, max-age=600', 'access-control-allow-origin': '*' } });
    }
    if (url.pathname === '/live91.txt' || url.pathname === '/live91-all.txt') {
      const body = await liveTxt(url.pathname.endsWith('all.txt'));
      return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=600', 'access-control-allow-origin': '*' } });
    }
    if (url.pathname.indexOf('/live91/s/') === 0) {
      const ename = decodeURIComponent(url.pathname.slice(10));
      if (!/^[A-Za-z0-9_-]+$/.test(ename)) return new Response('bad', { status: 400 });
      const fq = url.searchParams.get('i');
      const target = await pickLine(ename, caches.default, fq === null ? null : parseInt(fq, 10));
      if (!target) return new Response('no line', { status: 404 });
      return new Response(null, { status: 302, headers: { location: target, 'cache-control': 'public, max-age=60', 'access-control-allow-origin': '*' } });
    }
    if (url.pathname.startsWith('/py/') || url.pathname.startsWith('/data/files/py/')) {
      const name = url.pathname.replace(/^\/data\/files\/py\//, '').replace(/^\/py\//, '');
      if (!/^[A-Za-z0-9_.-]+$/.test(name)) return new Response('bad name', { status: 400 });
      const up = await fetch('https://raw.githubusercontent.com/mytv2026/ysc-config/main/py/' + name, {
        headers: { 'user-agent': 'ysc-config-worker' },
        cf: { cacheTtl: 86400, cacheEverything: true }
      });
      return new Response(up.body, {
        status: up.status,
        headers: {
          'content-type': 'text/plain; charset=utf-8',
          'access-control-allow-origin': '*',
          'cache-control': 'public, max-age=3600'
        }
      });
    }
    if (/^\/py-[a-z0-9-]+\.json$/.test(url.pathname) || url.pathname === '/py-test.json' || url.pathname === '/py-config.json') {
      const up = await fetch('https://raw.githubusercontent.com/mytv2026/ysc-config/main' + url.pathname, {
        headers: { 'user-agent': 'ysc-config-worker' },
        cf: { cacheTtl: 60, cacheEverything: true }
      });
      const t = up.ok ? await up.text() : '{"sites":[]}';
      return new Response(t, {
        headers: {
          'content-type': 'application/json; charset=utf-8',
          'cache-control': 'no-store, max-age=0',
          'access-control-allow-origin': '*'
        }
      });
    }
    if (url.pathname === '/logo.png' || url.pathname === '/logo.jpg') {
      return new Response(logoBytes(), { headers: { 'content-type': 'image/png', 'cache-control': 'no-store, max-age=0', 'access-control-allow-origin': '*' } });
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method Not Allowed', { status: 405 });
    const gate = await cardGate(env, request, url);
    if (gate) return gate;
    const c = await loadConfig();
    const body = stampLogo(c.text);
    let updated = FALLBACK_UPDATED;
    try {
      const j = JSON.parse(body);
      const m = String(j.updateTime || '').match(/\d{4}-\d{2}-\d{2} \d{2}:\d{2}/);
      if (m) updated = m[0] + ' (北京时间)';
    } catch (e) {}
    if (ctx && ctx.waitUntil) ctx.waitUntil(selfHeal(c.text, env));
    return new Response(body, {
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store, max-age=0',
        'access-control-allow-origin': '*',
        'x-config-source': c.source,
        'x-config-updated': updated
      }
    });
  }
};
