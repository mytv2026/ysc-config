# -*- coding: utf-8 -*-
"""
佛家 · 内置 —— 讲经讲座、佛教动画、佛教电影、佛教电视剧的策展入口。
片源来自主线现有采集接口（暴风/巨量/魔都/量子）和哔哩哔哩公开视频；目录在构建时生成，播放/详情实时回源，源站失效时自动换同片另一个源或备用直链。
"""
import json
import re
import time
import urllib.request
import urllib.parse
from concurrent.futures import ThreadPoolExecutor, as_completed

try:
    from base.spider import Spider as _BaseSpider
except Exception:
    _BaseSpider = object

UA = 'Mozilla/5.0 (Linux; Android 11; Pixel 5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36'
SOURCES = {
    'bf': {'name': '暴风', 'api': 'https://apibfzy.com/api.php/provide/vod/'},
    'jl': {'name': '巨量', 'api': 'https://api.juliang.live/api/provide/vod/'},
    'md': {'name': '魔都', 'api': 'https://www.mdzyapi.com/api.php/provide/vod'},
    'lz': {'name': '量子', 'api': 'https://lzzyapi.com/api.php/provide/vod'},
}
ALIASES = {
    '辽沈战役': ['大决战之辽沈战役'],
    '淮海战役': ['大决战之淮海战役'],
    '平津战役': ['大决战之平津战役'],
}
BILI_UA = 'Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36'
BILI_QUERIES = ['二人转 拉场戏', '东北二人转 正戏', '拉场戏 全集']
BILI_KEEP = re.compile(r'(二人转|拉场戏|正戏|小帽|回杯记|马前泼水|包公赔情|杨八姐游春|猪八戒拱地|蓝桥|西厢|冯奎卖妻|秦雪梅吊孝|小拜年|大西厢|单出头|东北地方戏|刘老根大舞台)')
CATALOG = json.loads(r"""[{"v":"fx001","t":"观世音传奇","y":"1995","s":"jl","i":"629675479879647237","p":"https://empimage.slcache.com/metadata/artwork/tmdb/tv/122478/poster/a60ca637407c95ba9fed8269c9d3aaa8b6e42f8a5857c8be7b26c7c328c19ef7.webp","g":["tv"],"n":"全20集","u":"https://jimaoys94.com/public/playback/f0da5cefaf6184f8171b869984a7afc1/smart.m3u8","a":[{"s":"bf","i":"11429","u":"https://c1.ddbbffcdn.com/video/guanshiyinchuanqi/第01集/index.m3u8"}],"k":"观音 观世音 佛教电视剧 妙善 1995 观世音传奇"},{"v":"fx002","t":"观世音（1985赵雅芝版）","y":"1985","s":"jl","i":"630313041621024770","p":"https://empimage.slcache.com/metadata/artwork/source/poster/5914ba28bed32519746fd8720772af6d8b99e901ee0a4cd48f1f88bf4cf1aabe.jpg","g":["tv"],"n":"全17集","u":"https://jimaoys94.com/public/playback/9f870a7d86c0bd17895780f3541292fb/smart.m3u8","a":[{"s":"bf","i":"112914","u":"https://s1.bfllvip.com/video/guanshiyinguoyu/第1集/index.m3u8"},{"s":"jl","i":"633529687985029125","u":"https://jimaoys94.com/public/playback/a789248be09768605de6adc304750a99/smart.m3u8"}],"k":"观音 观世音 赵雅芝 香港剧 佛教电视剧 观世音（1985赵雅芝版）"},{"v":"fx003","t":"达摩祖师（1999电视剧）","y":"1999","s":"jl","i":"629640930441297925","p":"https://empimage.slcache.com/metadata/artwork/tmdb/tv/106948/poster/d8985c1152820f86a09cf3f5c0f56013083554c6c4e1eecaee90b838059fd01a.webp","g":["tv"],"n":"全40集","u":"https://jimaoys94.com/public/playback/df6bc223d93bc4b471071de5070520b5/smart.m3u8","a":[{"s":"bf","i":"6204","u":"https://c1.rrcdnbf2.com/video/damozushi/第01集/index.m3u8"}],"k":"达摩 达摩祖师 佛教电视剧 禅宗 达摩祖师（1999电视剧）"},{"v":"fx004","t":"百年虚云","y":"2009","s":"jl","i":"629634071277993989","p":"https://empimage.slcache.com/metadata/artwork/source/poster/f1dfcc5556e1957c0eb7de73cd9851f574fa86384a076a9205545b5667d1af84.jpg","g":["tv"],"n":"全20集","u":"https://jimaoys94.com/public/playback/846185c7f411a3238927033cfbd96eb9/smart.m3u8","a":[{"s":"bf","i":"1758","u":"https://c1.ddbbffcdn.com/video/bainianxuyun/第01集/index.m3u8"},{"s":"md","i":"14629","u":"https://play.modujx13.com/20240709/eea520vL/index.m3u8"}],"k":"虚云 禅宗 佛教电视剧 高僧 百年虚云"},{"v":"fx005","t":"佛陀（国语版）","y":"2013","s":"jl","i":"630316787585646594","p":"https://empimage.slcache.com/metadata/artwork/source/poster/3cecf8f73af92972af1fb3f2971b0c6bef456c348863cf719ed63c4e6cf0044d.jpg","g":["tv"],"n":"全54集","u":"https://jimaoys94.com/public/playback/67eb7adabedc423f2257d1d7301c3525/smart.m3u8","a":[{"s":"jl","i":"630316787585515522","u":"https://jimaoys94.com/public/playback/5a8956d4ecbf17110cbeb581bb85e639/smart.m3u8"}],"k":"佛陀 释迦牟尼 佛教电视剧 印度剧 佛陀（国语版）"},{"v":"fx006","t":"玄奘之路","y":"2011","s":"jl","i":"630912575046942724","p":"https://empimage.slcache.com/metadata/artwork/source/poster/eb2f065caa8854c3db84cfe8518db7d3162738c7e391f12461796a7791fff353.jpg","g":["tv"],"n":"全12集","u":"https://jimaoys94.com/public/playback/0b05958dc2432a8b5c6126546ca2c84b/smart.m3u8","a":[],"k":"玄奘 玄奘之路 纪录片 佛教电视剧 玄奘之路"},{"v":"fx007","t":"俞净意公遇灶神记","y":"2008","s":"jl","i":"632563883034411012","p":"https://empimage.slcache.com/metadata/artwork/source/poster/14b8744947d4711ccb98c151a60d34a6d184635032502da69a0d55c06255691e.jpg","g":["tv"],"n":"全8集","u":"https://jimaoys94.com/public/playback/8cb16aec355c5a73ea25a049f56dc170/smart.m3u8","a":[],"k":"俞净意公 灶神 因果 佛教电视剧 俞净意公遇灶神记"},{"v":"fx008","t":"济公（1985版）","y":"1985","s":"md","i":"15143","p":"https://www.mdzypic.com/upload/vod/20240716-1/d58417daf38274a7ab3cf3976662bca2.jpg","g":["tv"],"n":"全12集","u":"https://play.modujx13.com/20240715/HY2MaogM/index.m3u8","a":[{"s":"bf","i":"86620","u":"https://p.bvvvvvvv7f.com/video/jigong1985/第01集/index.m3u8"},{"s":"jl","i":"630313249187037186","u":"https://jimaoys94.com/public/playback/6aa762c2001ccace125d44b892291130/smart.m3u8"}],"k":"济公 游本昌 佛教电视剧 济公（1985版）"},{"v":"fx009","t":"济公游记","y":"1998","s":"md","i":"15241","p":"https://www.mdzypic.com/upload/vod/20240716-1/9a8691a7dacc6514c08d8355a2163e4c.webp","g":["tv"],"n":"全20集","u":"https://play.modujx13.com/20240715/thBadvVt/index.m3u8","a":[{"s":"bf","i":"16249","u":"https://c1.ddbbffcdn.com/video/jigongyouji/第01集/index.m3u8"},{"s":"jl","i":"629629577014018053","u":"https://jimaoys94.com/public/playback/11b04d99bb39255821dea93c49dd3557/smart.m3u8"}],"k":"济公 济公游记 佛教电视剧 济公游记"},{"v":"fx010","t":"济公活佛（1990版）","y":"1990","s":"jl","i":"629699874069151749","p":"https://empimage.slcache.com/metadata/artwork/tmdb/tv/54614/poster/4db5480c1d8a7aa65d958dce894ff1105ddb5cb0a311ee74f49b37b64aa0301a.webp","g":["tv"],"n":"全4集","u":"https://jimaoys94.com/public/playback/15aac27dac9857c6a8dc057e56ea4f6a/smart.m3u8","a":[],"k":"济公 济公活佛 游本昌 佛教电视剧 济公活佛（1990版）"},{"v":"fx011","t":"济公活佛（1986版）","y":"1985","s":"jl","i":"633542585134219269","p":"https://empimage.slcache.com/metadata/artwork/source/poster/e443caf04a826c39cf812c11065d428352acf29a2b181a042d458e5175e56015.jpg","g":["tv"],"n":"全20集","u":"https://jimaoys94.com/public/playback/5c38858458d8c3a80522d50e9c6f31e8/smart.m3u8","a":[],"k":"济公 济公活佛 香港剧 佛教电视剧 济公活佛（1986版）"},{"v":"fx012","t":"新济公活佛","y":"2014","s":"bf","i":"39907","p":"https://p.bfp261211.com/upload/vod/20230424-41/1e91ffabebcdd38dc055a74c6c726273.jpg","g":["tv"],"n":"全86集","u":"https://c1.rrcdnbf2.com/video/xinjigonghuofo/第01集/index.m3u8","a":[{"s":"jl","i":"629853879516790789","u":"https://jimaoys94.com/public/playback/3259d1f2cec0c7311525ee70258c963d/smart.m3u8"}],"k":"济公 新济公活佛 佛教电视剧 新济公活佛"},{"v":"fx013","t":"观世音（1967邵氏电影）","y":"1967","s":"jl","i":"629427363947479042","p":"https://empimage.slcache.com/metadata/artwork/source/poster/0833e1bdfeca6ac144138a2bde128e047f72676c1340bd95c8128af1ee8b6f1b.jpg","g":["movie"],"n":"HD高清","u":"https://jimaoys96.com/public/playback/03409cb5e68d11e1245f19826feea34f/smart.m3u8","a":[],"k":"观音 观世音 邵氏 佛教电影 观世音（1967邵氏电影）"},{"v":"fx014","t":"达摩祖师（1994电影）","y":"1994","s":"jl","i":"631199882991960068","p":"https://empimage.slcache.com/metadata/artwork/source/poster/f3d0a5209c939fcef21c6436637f4d8773ed2d5dc9c07d610e13982db1eb4e1e.jpg","g":["movie"],"n":"HD","u":"https://jimaoys96.com/public/playback/07fccb6953e3dbe311f2cccb1311c2d1/smart.m3u8","a":[],"k":"达摩 达摩祖师 尔冬升 佛教电影 达摩祖师（1994电影）"},{"v":"fx015","t":"了凡四训（2001电影）","y":"2001","s":"jl","i":"629697055580749829","p":"https://empimage.slcache.com/metadata/artwork/tmdb/movie/1162266/poster/d42c6647442d341e6dbf96ae702390f8facebac1c5821f1c3461d5fb5b4db554.webp","g":["movie"],"n":"HD中字","u":"https://jimaoys96.com/public/playback/e1f29fc7f1a86a1194a6f6d7930931ec/smart.m3u8","a":[{"s":"bf","i":"20047","u":"https://c1.rrcdnbf6.com/video/liaofansixun/HD国语/index.m3u8"}],"k":"了凡四训 佛教电影 因果 了凡四训（2001电影）"},{"v":"fx016","t":"一轮明月","y":"2005","s":"jl","i":"629658506722541573","p":"https://empimage.slcache.com/metadata/artwork/tmdb/movie/677204/poster/d0240a0118a37e62fd3be5eebc99628f6ff3c5cac691ec47106e76e07637ad52.webp","g":["movie"],"n":"HD国语","u":"https://jimaoys96.com/public/playback/1564bae413240021edd58fdbb3e1728e/smart.m3u8","a":[{"s":"bf","i":"79557","u":"https://p.bvvvvvvv7f.com/video/yilunmingyue/HD/index.m3u8"},{"s":"md","i":"26104","u":"https://play.modujx15.com/20240819/TxMygksU/index.m3u8"}],"k":"弘一法师 李叔同 一轮明月 佛教电影 一轮明月"},{"v":"fx017","t":"栖霞寺1937","y":"2004","s":"jl","i":"629748176546430981","p":"https://empimage.slcache.com/metadata/artwork/tmdb/movie/978997/poster/cfeea38346c01edb3eff3f15a47faa35ed630a98ae11579f69c9f678b275274a.webp","g":["movie"],"n":"HD","u":"https://jimaoys96.com/public/playback/7170c1a825e48c530441575b880a12e9/smart.m3u8","a":[{"s":"bf","i":"27637","u":"https://p.bvvvvvvvvv1f.com/video/qixiasi1937/HD国语/index.m3u8"}],"k":"栖霞寺 佛教电影 抗战 栖霞寺1937"},{"v":"fx018","t":"玄奘大师","y":"2009","s":"jl","i":"629646173925277701","p":"https://empimage.slcache.com/metadata/artwork/tmdb/movie/683416/poster/387f7fee9a1026193ee4e768a8230a6a2eaf63ebe9a9071b4028f278ec805477.webp","g":["movie"],"n":"正片","u":"https://jimaoys96.com/public/playback/b5109b92ff2501b6f64d070fd09bcd54/smart.m3u8","a":[{"s":"bf","i":"47985","u":"https://p.bvvvvvvvvv1f.com/video/xuanzangdashi/HD国语/index.m3u8"}],"k":"玄奘 玄奘大师 纪录片 佛教电影 玄奘大师"},{"v":"fx019","t":"大唐玄奘","y":"2016","s":"jl","i":"629662135131045893","p":"https://empimage.slcache.com/metadata/artwork/tmdb/movie/403580/poster/5d55db57cb4ed11c99471eefb35d7dfb6e47e4ec909944bdddf310640e9092ab.webp","g":["movie"],"n":"HD","u":"https://jimaoys96.com/public/playback/e8ffa97adad47b1a2fcce462082aa2b3/smart.m3u8","a":[{"s":"bf","i":"6689","u":"https://c1.rrcdnbf6.com/video/datangxuanzang/HD国语/index.m3u8"},{"s":"md","i":"47504","u":"https://play.modujx11.com/20241224/CpH3bxmu/index.m3u8"}],"k":"玄奘 大唐玄奘 佛教电影 大唐玄奘"},{"v":"fx020","t":"金刚经（2012电影）","y":"2012","s":"jl","i":"630312654805139458","p":"https://empimage.slcache.com/metadata/artwork/source/poster/e46b8e395e9775dad393b0544f907b8b53e1d7095ba151b59560329ebb66369e.jpg","g":["movie"],"n":"已完结","u":"https://jimaoys96.com/public/playback/eabb6efff44a033731f671f13964b061/smart.m3u8","a":[{"s":"bf","i":"16404","u":"https://c1.rrcdnbf6.com/video/jingangjing/HD国语/index.m3u8"}],"k":"金刚经 佛教电影 金刚经（2012电影）"},{"v":"fx021","t":"心中观世音","y":"2008","s":"jl","i":"629533784932352005","p":"https://empimage.slcache.com/metadata/artwork/tmdb/movie/1398702/poster/dcf9d93461622a3f560a930789954968cdc89b521f0666464cd8f2c22480bb66.webp","g":["movie"],"n":"正片","u":"https://jimaoys96.com/public/playback/4484795eeb2fedd63a390df6a4fa71f6/smart.m3u8","a":[],"k":"观世音 纪录片 心中观世音 佛教电影 心中观世音"},{"v":"fx022","t":"济公（1993电影）","y":"1993","s":"bf","i":"16247","p":"https://p.bfp261211.com/upload/vod/20230424-17/559d3a9d20652c55282abdccb424742d.jpg","g":["movie"],"n":"HD国语","u":"https://c1.ddbbffcdn.com/video/jigong/HD国语/index.m3u8","a":[{"s":"jl","i":"629709752191942661","u":"https://jimaoys96.com/public/playback/3a1cdd880a0390e9d7d89ca1190dff2b/smart.m3u8"},{"s":"md","i":"29387","u":"https://play.modujx15.com/20240822/ktqYrzT1/index.m3u8"}],"k":"济公 周星驰 佛教电影 济公（1993电影）"},{"v":"fx023","t":"手塚治虫的佛陀：美丽的红色沙漠","y":"2011","s":"jl","i":"631200398136311812","p":"https://empimage.slcache.com/metadata/artwork/source/poster/d2b880ba4cc74d7fbebe3318e85512fe11d7a5e4226f6953c4e43489fa7ec1a8.jpg","g":["anime"],"n":"HD","u":"https://jimaoys92.com/public/playback/cb209e73868f616e2bffa03ba47eb2ac/smart.m3u8","a":[{"s":"jl","i":"631200429073629188","u":"https://jimaoys92.com/public/playback/3eb3681df8c9df3016e6dc965cfa2729/smart.m3u8"}],"k":"佛陀 动画 手塚治虫 佛教动画 手塚治虫的佛陀：美丽的红色沙漠"},{"v":"fx024","t":"手塚治虫的佛陀2：无尽的旅程","y":"2014","s":"jl","i":"630937678744911876","p":"https://empimage.slcache.com/metadata/artwork/source/poster/88794fb9e6c5e70eaad7e081e9bd078d947795f66b62e6eaa1c8264280d9f58d.jpg","g":["anime"],"n":"HD","u":"https://jimaoys92.com/public/playback/d468751f4212cd5f6a9d83b8e14afbcf/smart.m3u8","a":[],"k":"佛陀 动画 手塚治虫 佛教动画 手塚治虫的佛陀2：无尽的旅程"},{"v":"fx025","t":"济公之降龙降世","y":"2021","s":"md","i":"8166","p":"https://www.mdzypic.com/upload/vod/20240419-1/6c7c84be4e6133bcd1f5f99ad0ec704e.jpg","g":["anime"],"n":"HD高清","u":"https://play.modujx10.com/20240411/mT0WpAOi/index.m3u8","a":[{"s":"bf","i":"16250","u":"https://p.bvvvvvvvvv1f.com/video/jigongzhijianglongjiangshi/HD国语版/index.m3u8"}],"k":"济公 动画 佛教动画 济公之降龙降世"},{"v":"fx026","t":"济公斗蟋蟀","y":"1959","s":"md","i":"1807","p":"https://www.mdzypic.com/upload/vod/20230804-1/4745d96909a87dda9bd233ed058a81a1.jpg","g":["anime"],"n":"HD高清","u":"https://play.modujx10.com/20230801/gH47wAs2/index.m3u8","a":[],"k":"济公 动画 上海美术电影制片厂 佛教动画 济公斗蟋蟀"},{"v":"bili:BV1H1421o7CV","t":"大佛顶首楞严经（达照法师 1-200集）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/ee96bba53f6dddcdd2a02c19365bd1d5f83d2cee.jpg","g":["lecture"],"n":"12266分钟 · 小叮当365","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 大佛顶首楞严经（达照法师 1-200集） 小叮当365"},{"v":"bili:BV1Xr42157n9","t":"楞严经义贯讲解（成观法师 001-200讲）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/f9256c14842af4ae49c7f20d4f4c4e61ed826700.jpg","g":["lecture"],"n":"10619分钟 · 小叮当365","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 楞严经义贯讲解（成观法师 001-200讲） 小叮当365"},{"v":"bili:BV1pNaR6gEUJ","t":"佛说无量寿经（仁山法师 1-168集）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/bc9a37edc5c8f7c108e14df86becd91f99be691f.jpg","g":["lecture"],"n":"10088分钟 · 弟子常空","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 佛说无量寿经（仁山法师 1-168集） 弟子常空"},{"v":"bili:BV1W9yuBVEYY","t":"大圆满前行广释（索达吉堪布 全集）","y":"","s":"bil","i":"","p":"https://i2.hdslb.com/bfs/archive/c851c218489f9c5df2f1c8ea79692507fc38193d.jpg","g":["lecture"],"n":"8994分钟 · 东东的理想世界","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 大圆满前行广释（索达吉堪布 全集） 东东的理想世界"},{"v":"bili:BV1g5bXzREaV","t":"大佛顶首楞严经（慧律法师 1-200集）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/968da3336e08d927175addf77acbbfbd63d82fcb.jpg","g":["lecture"],"n":"8135分钟 · 见经识心","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 大佛顶首楞严经（慧律法师 1-200集） 见经识心"},{"v":"bili:BV1RPzJYJEWc","t":"佛说无量寿经述义（大安法师 1-97集）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/2824d706c3b9fcba2692c66a342c062423fc0b22.jpg","g":["lecture"],"n":"7827分钟 · 今心人弗成__","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 佛说无量寿经述义（大安法师 1-97集） 今心人弗成__"},{"v":"bili:BV1ef421S7Pn","t":"妙法莲华经（妙境法师）","y":"","s":"bil","i":"","p":"https://i2.hdslb.com/bfs/archive/aa3197b86218fffb719c699614317c9ecedfaa1d.png","g":["lecture"],"n":"7796分钟 · 双鱼有缘2001","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 妙法莲华经（妙境法师） 双鱼有缘2001"},{"v":"bili:BV1hr421c7cq","t":"梦参老和尚开示合集","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/54d35cd2e4bb941432a9ed381a97c5b6f23a47ec.jpg","g":["lecture"],"n":"7783分钟 · 小叮当365","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 梦参老和尚开示合集 小叮当365"},{"v":"bili:BV1yRSMBHEPG","t":"妙法莲华经（净界法师 152集全）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/2774a74ceb36f89a6b4fe4a1012e7b03b09481b6.jpg","g":["lecture"],"n":"7291分钟 · 真如幻化游戏","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 妙法莲华经（净界法师 152集全） 真如幻化游戏"},{"v":"bili:BV1ng2bBwErk","t":"大佛顶首楞严经（索达吉堪布 全集）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/64463a91d68d32ad2b9f3dab259bf2a536282dc6.jpg","g":["lecture"],"n":"7232分钟 · 东东的理想世界","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 大佛顶首楞严经（索达吉堪布 全集） 东东的理想世界"},{"v":"bili:BV1yEUSBPEyC","t":"楞严经（净界法师 134集全）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/2668974947d3deee535c1b35fbcfb5ceb89a4da2.jpg","g":["lecture"],"n":"5903分钟 · 真如幻化游戏","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 楞严经（净界法师 134集全） 真如幻化游戏"},{"v":"bili:BV1dHUgYEEHX","t":"入菩萨行论（第1-100讲）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/eddc022fe5ad11aba4277df21de6769db6069969.jpg","g":["lecture"],"n":"5736分钟 · 不二水月","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 入菩萨行论（第1-100讲） 不二水月"},{"v":"bili:BV1dEkqYCEVX","t":"楞严经浅释（宣化上人 97集）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/05ccfe2e081c4ad663bb6c8e1910077d39e72865.jpg","g":["lecture"],"n":"5537分钟 · 宣化上人说","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 楞严经浅释（宣化上人 97集） 宣化上人说"},{"v":"bili:BV1H27E6vEcX","t":"六祖坛经敦煌本（体佛法师 讲座合集）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/32f2e79b350d87d777423a4da05e5aa2149cebc9.jpg","g":["lecture"],"n":"5430分钟 · 贤首传心","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 六祖坛经敦煌本（体佛法师 讲座合集） 贤首传心"},{"v":"bili:BV1ezz2BSEGE","t":"蒋勋讲金刚经（全50讲）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/a00b87b56f989eca68858904fe7023b133510fe2.jpg","g":["lecture"],"n":"1230分钟 · 泽鹿学院","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 蒋勋讲金刚经（全50讲） 泽鹿学院"},{"v":"bili:BV12bkdYSERg","t":"大乘妙法莲华经浅释（宣化上人 101-176集）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/ff02ce2095c523dad034d54e4d15c439875b9c36.jpg","g":["lecture"],"n":"4631分钟 · 宣化上人说","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 大乘妙法莲华经浅释（宣化上人 101-176集） 宣化上人说"},{"v":"bili:BV1Uq3kz7EX6","t":"大佛顶首楞严经（圣严法师）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/62a6661ab57dfcd78bad475be1e2cf5c7b9d2f86.jpg","g":["lecture"],"n":"4425分钟 · 见经识心","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 大佛顶首楞严经（圣严法师） 见经识心"},{"v":"bili:BV1Aka1zPEMc","t":"无量寿经讲解全集","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/cf37a0fb0a7ac9ba22a2f3c88c4239761fc7576f.jpg","g":["lecture"],"n":"4253分钟 · 西來意","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 无量寿经讲解全集 西來意"},{"v":"bili:BV1YYgLzGEzH","t":"大佛顶首楞严经（梦参法师）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/357cbf2b4ebb790aa5a231c0582a12a1d1606250.jpg","g":["lecture"],"n":"4238分钟 · 见经识心","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 大佛顶首楞严经（梦参法师） 见经识心"},{"v":"bili:BV1eLBQYMEsR","t":"观经四帖疏（大安法师 1-43集）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/e57bba9f1e7cff8d9cb1805362042e7795d63624.jpg","g":["lecture"],"n":"4121分钟 · 今心人弗成__","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 观经四帖疏（大安法师 1-43集） 今心人弗成__"},{"v":"bili:BV16KdbYoEwn","t":"金刚般若波罗蜜经全集（仁山法师）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/f83127e2c6a4e509c1e66154501034c47e877340.jpg","g":["lecture"],"n":"4009分钟 · 拾叁灬西西","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 金刚般若波罗蜜经全集（仁山法师） 拾叁灬西西"},{"v":"bili:BV1Ree1zxEva","t":"佛说阿弥陀经要解讲义（慧律法师 全集）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/60c36ac5e2e07e6e0705b03206154f214496d50c.jpg","g":["lecture"],"n":"3604分钟 · 智慧开莲花朵朵开","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 佛说阿弥陀经要解讲义（慧律法师 全集） 智慧开莲花朵朵开"},{"v":"bili:BV1ugXHB6EE2","t":"佛说无量寿经合集（宏海法师）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/63635a96b9c119b7d90523bf12023c44fa6984c7.jpg","g":["lecture"],"n":"3525分钟 · 设我得佛","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 佛说无量寿经合集（宏海法师） 设我得佛"},{"v":"bili:BV1QwE26AEUS","t":"地藏经全集（梦参老和尚 20讲）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/6162d869233cea1698ed73605c5706c0a11b6e63.jpg","g":["lecture"],"n":"3098分钟 · 国学资源文化大本营","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 地藏经全集（梦参老和尚 20讲） 国学资源文化大本营"},{"v":"bili:BV1gqdUYMERu","t":"金刚经全集（体佛法师讲解）","y":"","s":"bil","i":"","p":"https://i2.hdslb.com/bfs/archive/ee3f35ba195936c53f0d60059c6fd7e6444b40b0.jpg","g":["lecture"],"n":"2719分钟 · 回本心吧","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 金刚经全集（体佛法师讲解） 回本心吧"},{"v":"bili:BV1Xjr4Y3ERm","t":"六祖坛经（仁山法师 全集）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/f9f40ea2c597ba5b4075a62c7755bb70d19be771.png","g":["lecture"],"n":"2630分钟 · 冉子学院","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 六祖坛经（仁山法师 全集） 冉子学院"},{"v":"bili:BV1o8MZ6jER2","t":"无量寿经概要（定弘法师 全集）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/797518f17c562bdc67625cb361cacec57cc91bd7.jpg","g":["lecture"],"n":"2422分钟 · 弟子常空","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 无量寿经概要（定弘法师 全集） 弟子常空"},{"v":"bili:BV1VcBRYLESz","t":"彻悟禅师语录（大安法师 1-26集）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/c2be52afbc6b72829a5cbe204f7f7e51f7ceb998.jpg","g":["lecture"],"n":"2354分钟 · 今心人弗成__","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 彻悟禅师语录（大安法师 1-26集） 今心人弗成__"},{"v":"bili:BV1PH6AYoEBL","t":"净土或问（大安法师 1-24集）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/7b2d875b67dddefb41dcacd0aa448967d47a889e.jpg","g":["lecture"],"n":"2049分钟 · 今心人弗成__","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 净土或问（大安法师 1-24集） 今心人弗成__"},{"v":"bili:BV1bKmRB9EhH","t":"大乘起信论（慧律法师）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/106315f769beb93819d624722a9e76c9de2cc5dd.jpg","g":["lecture"],"n":"1869分钟 · 见经识心","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 大乘起信论（慧律法师） 见经识心"},{"v":"bili:BV1Q8DoYjEQv","t":"梦参老和尚开示合集（二）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/2dde869cdc739b604591e3387e0ab873f44f716e.jpg","g":["lecture"],"n":"1829分钟 · 东东的理想世界","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 梦参老和尚开示合集（二） 东东的理想世界"},{"v":"bili:BV1uBCvB4EdK","t":"佛说十善业道经合集（仁山法师）","y":"","s":"bil","i":"","p":"https://i2.hdslb.com/bfs/archive/8c01d63de1eb06c3014085f6183c0cd98885c82d.jpg","g":["lecture"],"n":"1743分钟 · 西方白莲花","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 佛说十善业道经合集（仁山法师） 西方白莲花"},{"v":"bili:BV1vP9yY4EXR","t":"妙法莲华经讲记（圣严法师 全集）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/e1973c330befda0681d3bcf7f19d9e9ca4f2a6ab.jpg","g":["lecture"],"n":"1232分钟 · MasterShengYen","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 妙法莲华经讲记（圣严法师 全集） MasterShengYen"},{"v":"bili:BV1FSKtzLEPQ","t":"广钦老和尚开示（慧律法师）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/e3d72bc5800f429e29ec4d468e0088db714788bf.jpg","g":["lecture"],"n":"1229分钟 · 见经识心","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 广钦老和尚开示（慧律法师） 见经识心"},{"v":"bili:BV16tCTBbEHy","t":"阿弥陀佛四十八大愿合集（大安法师）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/61ae15ff2800d91c3659bc9d37d62d138a7ada72.jpg","g":["lecture"],"n":"1153分钟 · 一念一莲花","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 阿弥陀佛四十八大愿合集（大安法师） 一念一莲花"},{"v":"bili:BV1is2HBBEg7","t":"六祖坛经（慧律法师 国语新版）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/9cb6b6e28309403355bc52b0ec60355fdaabf377.jpg","g":["lecture"],"n":"1149分钟 · 见经识心","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 六祖坛经（慧律法师 国语新版） 见经识心"},{"v":"bili:BV1xgKfzGEoj","t":"佛教的精神与特色（慧律法师）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/b193bc840a4d60ccaec1286bdfeaf476ca596d42.jpg","g":["lecture"],"n":"1032分钟 · 见经识心","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 佛教的精神与特色（慧律法师） 见经识心"},{"v":"bili:BV1NpBsYUE12","t":"佛说阿弥陀经（大安法师 1-7集）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/2bddc62e3593f87b0cf77438e8012d06fd7c6c68.jpg","g":["lecture"],"n":"867分钟 · 今心人弗成__","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 佛说阿弥陀经（大安法师 1-7集） 今心人弗成__"},{"v":"bili:BV1z99uYKEuY","t":"永嘉大师证道歌讲记（圣严法师）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/35deecb280e6ba5f4c3c9a1a735a4246b7884d1a.jpg","g":["lecture"],"n":"673分钟 · MasterShengYen","u":"","a":[],"k":"讲经讲座 佛法 佛教 讲座 法师 永嘉大师证道歌讲记（圣严法师） MasterShengYen"},{"v":"bili:BV1BXFRzvExi","t":"动画片佛典故事系列：佛与弟子们的故事·净土三部经","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/c9ff90f54c6ecc5c8ff5c74f5c656ca6b6c1d440.jpg","g":["anime"],"n":"404分钟 · 月光心海","u":"","a":[],"k":"佛教动画 动画 动漫 佛陀 观音 地藏 佛教故事 动画片佛典故事系列：佛与弟子们的故事·净土三部经 月光心海"},{"v":"bili:BV1ECYC6BEGw","t":"佛典物语（1986 日语原声中字）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/4972290e45776cb89fda4938b563dc3e627766d3.jpg","g":["anime"],"n":"284分钟 · 冬の白","u":"","a":[],"k":"佛教动画 动画 动漫 佛陀 观音 地藏 佛教故事 佛典物语（1986 日语原声中字） 冬の白"},{"v":"bili:BV16aqBBvEM8","t":"佛陀的一生（动画片）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/2b61911e46bb2ce8cfc613ca0d79ec5a9367cb5a.jpg","g":["anime"],"n":"232分钟 · 不退转大悲菩萨僧","u":"","a":[],"k":"佛教动画 动画 动漫 佛陀 观音 地藏 佛教故事 佛陀的一生（动画片） 不退转大悲菩萨僧"},{"v":"bili:BV12dzNBoEnw","t":"地藏经白话动画版","y":"","s":"bil","i":"","p":"https://i2.hdslb.com/bfs/archive/19f2c072771f1a1b2706c271065dcabed24a0809.jpg","g":["anime"],"n":"170分钟 · bluecloud2017","u":"","a":[],"k":"佛教动画 动画 动漫 佛陀 观音 地藏 佛教故事 地藏经白话动画版 bluecloud2017"},{"v":"bili:BV1hg411b7D7","t":"了凡四训（动画版全集）","y":"","s":"bil","i":"","p":"https://i2.hdslb.com/bfs/archive/212365257bcb6a2f1266e7fe5defbb8fa2beb540.jpg","g":["anime"],"n":"103分钟 · 灏龍文化","u":"","a":[],"k":"佛教动画 动画 动漫 佛陀 观音 地藏 佛教故事 了凡四训（动画版全集） 灏龍文化"},{"v":"bili:BV1m84y1D79o","t":"慧能大师（动画 全6集）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/fc32aabd8449c59f6b14298fa8c2b3e85ea93f57.jpg","g":["anime"],"n":"150分钟 · WithEric","u":"","a":[],"k":"佛教动画 动画 动漫 佛陀 观音 地藏 佛教故事 慧能大师（动画 全6集） WithEric"},{"v":"bili:BV17vCTzyEtF","t":"观世音菩萨授记经","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/522332c43ca3699fd07b4f538c628a2198e43944.jpg","g":["anime"],"n":"137分钟 · 溪花不耐风爽苦","u":"","a":[],"k":"佛教动画 动画 动漫 佛陀 观音 地藏 佛教故事 观世音菩萨授记经 溪花不耐风爽苦"},{"v":"bili:BV1bvEb62EeM","t":"蔡志忠中国经典动画系列：六祖坛经","y":"","s":"bil","i":"","p":"https://i2.hdslb.com/bfs/archive/5780b012ec539fd80bbbff9b19f10c1ceac4322a.jpg","g":["anime"],"n":"94分钟 · 松菊犹自恬","u":"","a":[],"k":"佛教动画 动画 动漫 佛陀 观音 地藏 佛教故事 蔡志忠中国经典动画系列：六祖坛经 松菊犹自恬"},{"v":"bili:BV1V4zQBPEJm","t":"地藏菩萨的故事","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/8e30b5240923c2a5c40e296f00e5759516941986.jpg","g":["anime"],"n":"95分钟 · 阿弥陀佛法王子","u":"","a":[],"k":"佛教动画 动画 动漫 佛陀 观音 地藏 佛教故事 地藏菩萨的故事 阿弥陀佛法王子"},{"v":"bili:BV1zziFBpEWu","t":"观世音菩萨的故事","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/f6722b8ff2e4e27d8191cc383340273d6a35e30a.jpg","g":["anime"],"n":"65分钟 · 6越来越好","u":"","a":[],"k":"佛教动画 动画 动漫 佛陀 观音 地藏 佛教故事 观世音菩萨的故事 6越来越好"},{"v":"bili:BV13Hz1BVEcn","t":"金刚经的故事","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/d667a4566be93bafe02b41ce49da082ffb7c6870.jpg","g":["anime"],"n":"78分钟 · 宁静无烦恼","u":"","a":[],"k":"佛教动画 动画 动漫 佛陀 观音 地藏 佛教故事 金刚经的故事 宁静无烦恼"},{"v":"bili:BV1v7KZ6BEA4","t":"鉴真大师（动画片完整版）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/2106e775ff26c49d1b04ba186b3a4cf8ed4ec170.jpg","g":["anime"],"n":"100分钟 · 静极心发光","u":"","a":[],"k":"佛教动画 动画 动漫 佛陀 观音 地藏 佛教故事 鉴真大师（动画片完整版） 静极心发光"},{"v":"bili:BV16t411Z7Bq","t":"小故事大智慧（佛教故事动画合集）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/70fdcaea6f069dc77502eb9379633b5bb6ad9460.jpg","g":["anime"],"n":"601分钟 · 动画纪","u":"","a":[],"k":"佛教动画 动画 动漫 佛陀 观音 地藏 佛教故事 小故事大智慧（佛教故事动画合集） 动画纪"},{"v":"bili:BV1hQAgzuEGF","t":"佛教智慧故事（全集）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/3f99add36e63c583f69047705320179a738c2736.jpg","g":["anime"],"n":"50分钟 · 樂在正論","u":"","a":[],"k":"佛教动画 动画 动漫 佛陀 观音 地藏 佛教故事 佛教智慧故事（全集） 樂在正論"},{"v":"bili:BV1NiL46tEgA","t":"佛陀传：如是我闻（泰漫动画）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/921f0697fead6412975a3142c38c3cdaffec979c.jpg","g":["anime"],"n":"1164分钟 · 大雄_Tashi","u":"","a":[],"k":"佛教动画 动画 动漫 佛陀 观音 地藏 佛教故事 佛陀传：如是我闻（泰漫动画） 大雄_Tashi"},{"v":"bili:BV1P7Tk67E1m","t":"鉴真东渡（16集全）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/3fa4d5ac617e481e992a3b005eadd0a834e06e03.jpg","g":["tv"],"n":"全16集","u":"","a":[],"k":"鉴真东渡 鉴真 佛教电视剧 唐代 高僧 鉴真东渡（16集全） 优视小剧场"},{"v":"bili:BV1Htjm67EA2","t":"观世音（华视版 60集全）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/c27010a2db9f056e0139185083ca3f0f86b9eb7e.jpg","g":["tv"],"n":"全60集","u":"","a":[],"k":"观音 观世音 华视 佛教电视剧 观世音（华视版 60集全） 优视小剧场"},{"v":"bili:BV1tMxNzCE1u","t":"新观世音传奇（1999版）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/cccbd93244f3cb3d82402211ba6190a65a00da74.jpg","g":["tv"],"n":"全20集","u":"","a":[],"k":"观世音传奇 观音 佛教电视剧 新观世音传奇（1999版） 弋恪"},{"v":"bili:BV16ag967E2Q","t":"鱼篮观音（全7集）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/05620b3a8f42734a01a1bf511b81419190359eae.jpg","g":["tv"],"n":"全7集","u":"","a":[],"k":"鱼篮观音 观音 佛教电视剧 鱼篮观音（全7集） 阿弥陀佛法王子"},{"v":"bili:BV1z4jF6kEZh","t":"东渡！东渡！（6集纪录片）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/70337c52760b6c24561b5161c4da69db7c903522.jpg","g":["tv"],"n":"全6集","u":"","a":[],"k":"鉴真 东渡 纪录片 佛教电视剧 东渡！东渡！（6集纪录片） 马一赛二"},{"v":"bili:BV1BZ4y1K7tQ","t":"观世音之观音老母（全集）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/08218b2419f1c9b4d61e2c43b470ac70cb144700.jpg","g":["movie"],"n":"311分钟 · Candy清净缘","u":"","a":[],"k":"观音 观音老母 观世音 佛教电影 观世音之观音老母（全集） Candy清净缘"},{"v":"bili:BV1sDHJziEsG","t":"释迦牟尼佛传（2013电影）","y":"","s":"bil","i":"","p":"https://i2.hdslb.com/bfs/archive/055474d300df7c9799e635a1bfaeb333fc5331cc.jpg","g":["movie"],"n":"114分钟 · 让电影飞一会儿","u":"","a":[],"k":"释迦牟尼佛传 佛陀 佛教电影 释迦牟尼佛传（2013电影） 让电影飞一会儿"},{"v":"bili:BV1HaJo6jE6x","t":"弘一法师（2005电影）","y":"","s":"bil","i":"","p":"https://i2.hdslb.com/bfs/archive/d461aae1bef180003b8533c8f292d9db42bc735a.jpg","g":["movie"],"n":"160分钟 · 重温经典之家","u":"","a":[],"k":"弘一法师 李叔同 佛教电影 弘一法师（2005电影） 重温经典之家"},{"v":"bili:BV1UEW9zVEz4","t":"六祖慧能传（1987电影 2K修复）","y":"","s":"bil","i":"","p":"https://i2.hdslb.com/bfs/archive/20d3989d53bac1b4de8438d0f3f9b6b0046655b5.jpg","g":["movie"],"n":"93分钟 · 麦田的风__","u":"","a":[],"k":"六祖慧能 慧能 禅宗 佛教电影 六祖慧能传（1987电影 2K修复） 麦田的风__"},{"v":"bili:BV1q9PLzKEd1","t":"莲花生大士（全2集）","y":"","s":"bil","i":"","p":"https://i1.hdslb.com/bfs/archive/4feeb3db8a8b6a15162dbb5250fa0533deb9ad97.jpg","g":["movie"],"n":"全2集","u":"","a":[],"k":"莲花生大士 佛教电影 莲花生大士（全2集） 西方白莲花"},{"v":"bili:BV1sJ411T7qZ","t":"粤剧：观音出世·观音得道","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/3f6db726f70df7610c8fe1dfc83603bb2f6abf0f.jpg","g":["movie"],"n":"289分钟 · 哔站粤剧院","u":"","a":[],"k":"观音出世 观音得道 粤剧 观世音 佛教电影 粤剧：观音出世·观音得道 哔站粤剧院"},{"v":"bili:BV1A6an6EEfJ","t":"戏曲电影：观音得道（全本）","y":"","s":"bil","i":"","p":"https://i0.hdslb.com/bfs/archive/24fee3014d7cef4a83658f6d5aea7658dc704d3a.jpg","g":["movie"],"n":"125分钟 · 阿弥陀佛法王子","u":"","a":[],"k":"观音得道 戏曲电影 观世音 佛教电影 戏曲电影：观音得道（全本） 阿弥陀佛法王子"},{"v":"bili:BV1hH4y1X7XY","t":"地藏之光（纪录电影）","y":"","s":"bil","i":"","p":"https://i2.hdslb.com/bfs/archive/6b0d5153e9fc6707ca8ca697920c856a44fcde6e.jpg","g":["movie"],"n":"62分钟 · 高清利于护眼","u":"","a":[],"k":"地藏之光 地藏 纪录片 佛教电影 地藏之光（纪录电影） 高清利于护眼"}]""")
SERIES = json.loads(r"""{}""")
CURATED_BV = set(str(x.get('v') or '').split(':', 1)[1] for x in CATALOG if str(x.get('v') or '').startswith('bili:'))
V_MAP = {str(e.get('v') or ''): e for e in CATALOG}
ER_KIND_LABEL = {'errenzhuan': '二人转', 'lachangxi': '拉场戏', 'errenzhuan_tv': '二人转电视剧'}


def _bili_kind(name):
    name = str(name or '')
    if re.search(r'拉场戏|拉场剧', name):
        return 'lachangxi'
    if re.search(r'电视剧|电视连续剧|电视系列|拉拉屯风情', name):
        return 'errenzhuan_tv'
    return 'errenzhuan'

CLASSES = [
    ('lecture', '讲经讲座'),
    ('anime', '佛教动画'),
    ('movie', '佛教电影'),
    ('tv', '佛教电视剧'),
]
BAD = re.compile(r'(解说|预告|花絮|速看|盘点|混剪|片段|cut|吻戏|高光|影评|reaction|短剧|偷拍)', re.I)
TAG_LABEL = [('lecture', '讲经讲座'), ('anime', '佛教动画'), ('movie', '佛教电影'), ('tv', '佛教电视剧')]


def _norm(s):
    s = re.sub(r'[（(【\[]?\s*(19|20)\d{2}\s*[）)】\]]?$', '', str(s or '').strip())
    return re.sub(r'[\s·•:：\-—_.,，!！?？《》<>()（）【】\[\]]+', '', s).lower()


def _year(v):
    m = re.search(r'(19|20)\d{2}', str(v.get('vod_year') or ''))
    return int(m.group(0)) if m else 0


def _clean(s):
    return re.sub(r'\s+', ' ', str(s or '').replace('\xa0', ' ')).strip()


def _enc(u):
    return urllib.parse.quote(str(u or '').strip(), safe=':/?&=%#')


def _get_json(url, timeout=12):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': 'application/json,*/*'})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        raw = r.read()
    return json.loads(raw.decode('utf-8', 'replace'))


def _segments(v):
    """返回 [(线路名, [(集名, 可播直链), ...]), ...]，只保留 m3u8/mp4 直链。"""
    pfs = str(v.get('vod_play_from') or '').split('$$$')
    pus = str(v.get('vod_play_url') or '').split('$$$')
    out = []
    seen = set()
    for i, seg in enumerate(pus):
        fn = _clean(pfs[i] if i < len(pfs) else '') or '线路'
        eps = []
        for ep in seg.replace('\r', '').replace('\n', '').split('#'):
            ep = ep.strip()
            if not ep:
                continue
            if '$' in ep:
                label, url = ep.split('$', 1)
            else:
                label, url = '播放', ep
            url = url.strip()
            if not re.search(r'\.(m3u8|mp4)(\?|$)', url, re.I):
                continue
            if url in seen:
                continue
            seen.add(url)
            eps.append((_clean(label) or '播放', _enc(url)))
        if eps:
            out.append((fn, eps))
    return out


def _label(tags):
    for k, lab in TAG_LABEL:
        if k in tags:
            return lab
    return '佛家'


def _api(src, **params):
    return SOURCES[src]['api'] + '?' + urllib.parse.urlencode(params)


def _search_src(src, key, timeout=10):
    try:
        j = _get_json(_api(src, ac='videolist', wd=key, pg=1), timeout=timeout)
        return j.get('list') or []
    except Exception:
        return []


def _detail_src(src, vid, timeout=12):
    try:
        j = _get_json(_api(src, ac='detail', ids=str(vid)), timeout=timeout)
        arr = j.get('list') or []
        return arr[0] if arr else {}
    except Exception:
        return {}


def _bili_json(url, timeout=12):
    req = urllib.request.Request(url, headers={'User-Agent': BILI_UA, 'Referer': 'https://www.bilibili.com/', 'Accept': 'application/json,*/*'})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode('utf-8', 'replace'))


def _bili_search_page(keyword, page=1):
    url = 'https://api.bilibili.com/x/web-interface/search/all/v2?' + urllib.parse.urlencode({'keyword': keyword, 'page': page})
    j = _bili_json(url)
    for g in (j.get('data') or {}).get('result') or []:
        if g.get('result_type') == 'video':
            return g.get('data') or [], int((j.get('data') or {}).get('numPages') or 1)
    return [], int((j.get('data') or {}).get('numPages') or 1)


def _dur_ok(s):
    parts = [int(x) for x in re.findall(r'\d+', str(s or ''))]
    if not parts: return 0
    sec = parts[-1] + (parts[-2] * 60 if len(parts) >= 2 else 0) + (parts[-3] * 3600 if len(parts) >= 3 else 0)
    return sec >= 90


def _bili_entries(page=1, kind='all'):
    """二人转/拉场戏走哔哩哔哩公开搜索，返回 TVBox 可播条目；按页实时取。"""
    page = max(1, int(page or 1))
    rows, seen, maxp = [], set(), 50
    for q in BILI_QUERIES:
        try:
            data, np = _bili_search_page(q, page)
            maxp = min(maxp, np or 50)
        except Exception:
            continue
        for v in data:
            bv = str(v.get('bvid') or '')
            name = _clean(re.sub(r'<[^>]+>', '', str(v.get('title') or '')))
            if not bv or bv in seen or bv in CURATED_BV or not name or BAD.search(name) or not BILI_KEEP.search(name):
                continue
            if not _dur_ok(v.get('duration')):
                continue
            k = _bili_kind(name)
            if kind and kind != 'all' and k != kind:
                continue
            seen.add(bv)
            pic = str(v.get('pic') or '')
            if pic.startswith('//'): pic = 'https:' + pic
            rows.append({
                'vod_id': 'bili:' + bv,
                'vod_name': name,
                'vod_pic': pic,
                'vod_remarks': (ER_KIND_LABEL.get(k, '二人转') + ' · ' + str(v.get('duration') or '') + ' · ' + str(v.get('author') or '')).strip(' ·'),
                'type_name': ER_KIND_LABEL.get(k, '二人转'),
            })
    return rows, maxp


def _bili_pagelist(bvid):
    try:
        j = _bili_json('https://api.bilibili.com/x/player/pagelist?bvid=' + urllib.parse.quote(str(bvid)))
        return j.get('data') or []
    except Exception:
        return []


def _bili_playurl(bvid, cid):
    # html5 直接给 qn=32 通常够用；少请求一次，降低被 B 站风控 412 的概率
    for i, qn in enumerate((32, 16)):
        if i:
            time.sleep(0.2)
        try:
            url = 'https://api.bilibili.com/x/player/playurl?' + urllib.parse.urlencode({'bvid': bvid, 'cid': cid, 'qn': qn, 'fnval': 1, 'platform': 'html5'})
            j = _bili_json(url)
            d = j.get('data') or {}
            durl = d.get('durl') or []
            if durl and durl[0].get('url'):
                return durl[0]['url']
        except Exception:
            pass
    return ''


def _bili_detail(raw, bvid, seed=None):
    seed = seed or {}
    name = _clean(seed.get('t')) or bvid
    pic = str(seed.get('p') or '')
    if pic.startswith('//'): pic = 'https:' + pic
    dur, author = '', ''
    # 目录已带标题和封面，直接取分P，避免搜索接口 412 拖慢详情
    pages = _bili_pagelist(bvid)
    eps = []
    if pages:
        for i, p in enumerate(pages, 1):
            cid = str(p.get('cid') or '')
            if not cid: continue
            part = _clean(p.get('part')) or ('第%d集' % i)
            eps.append((part, 'bili:%s:%s' % (bvid, cid)))
    if not eps:
        return {'list': []}
    return {'list': [{
        'vod_id': raw,
        'vod_name': name,
        'vod_pic': pic,
        'type_name': _label(seed.get('g') or []) if seed else '佛教视频',
        'vod_remarks': ((seed.get('n') or '') if (not author or author in (seed.get('n') or '')) else ((' · '.join(x for x in [seed.get('n'), author] if x)))) or (dur + ' · ' + author).strip(' ·'),
        'vod_content': '佛教题材视频，片源来自哔哩哔哩公开视频。',
        'vod_play_from': '哔哩哔哩',
        'vod_play_url': '#'.join('%s$%s' % (lab, u) for lab, u in eps),
    }]}


def _series_detail(raw, key, seed=None):
    seed = seed or {}
    g = SERIES.get(str(key or '')) or {}
    eps = []
    for ep in g.get('episodes') or []:
        bv = str(ep.get('bv') or '')
        for p in ep.get('parts') or []:
            cid = str(p.get('c') or '')
            if not cid: continue
            pbv = str(p.get('bv') or bv)
            lab = _clean(p.get('l')) or '播放'
            eps.append((lab, 'bili:%s:%s' % (pbv, cid)))
    if not eps:
        return {'list': []}
    pic = str(seed.get('p') or g.get('pic') or '')
    if pic.startswith('//'): pic = 'https:' + pic
    name = str(seed.get('t') or g.get('name') or key)
    return {'list': [{
        'vod_id': raw,
        'vod_name': name,
        'vod_pic': pic,
        'type_name': _label(seed.get('g') or []) if seed else '佛教视频',
        'vod_remarks': str(seed.get('n') or '合集'),
        'vod_content': str(g.get('desc') or '佛教题材视频，片源来自哔哩哔哩公开视频。'),
        'vod_play_from': '哔哩哔哩',
        'vod_play_url': '#'.join('%s$%s' % (lab, u) for lab, u in eps),
    }]}


def _item(e):
    rem = e.get('y') or ''
    if e.get('n'):
        rem = (rem + ' · ' + e['n']) if rem else e['n']
    rem = rem.strip(' ·')
    return {
        'vod_id': e['v'],
        'vod_name': e['t'],
        'vod_pic': e.get('p') or '',
        'vod_remarks': rem,
        'type_name': _label(e.get('g') or []),
    }


def _choose_live(title, want_year=''):
    """在四个现有接口里找同名老版，返回 (src, vod_dict) 或 (None, {})"""
    title = str(title or '').strip()
    if not title:
        return None, {}
    n = _norm(title)
    targets = [n] + [_norm(a) for a in ALIASES.get(title, [])]
    all_rows = []
    with ThreadPoolExecutor(max_workers=4) as ex:
        futs = {ex.submit(_search_src, src, title): src for src in SOURCES}
        for f in as_completed(futs):
            src = futs[f]
            for v in f.result():
                name = _clean(v.get('vod_name'))
                if not name or BAD.search(name):
                    continue
                nv = _norm(name)
                matched = None
                for nt in targets:
                    if (nv == nt or nv.startswith(nt)) and len(nv) <= len(nt) + 6:
                        matched = nt
                        break
                if not matched:
                    continue
                segs = _segments(v)
                if not segs:
                    continue
                y = _year(v)
                try: wy = int(want_year or 0)
                except Exception: wy = 0
                score = (0 if nv == matched else 1, abs(y - wy) if wy and y else 0, y or 9999)
                all_rows.append((score, src, v))
    if not all_rows:
        return None, {}
    all_rows.sort(key=lambda x: x[0])
    return all_rows[0][1], all_rows[0][2]


class Spider(_BaseSpider):
    def __init__(self):
        self._cache = {}

    def init(self, extend=''):
        self._cache = {}

    def getName(self):
        return '佛家'

    def homeContent(self, filter=False):
        return {'class': [{'type_id': t, 'type_name': n} for t, n in CLASSES], 'filters': {}}

    def homeVideoContent(self):
        return {'list': [_item(x) for x in CATALOG[:24]]}

    def categoryContent(self, tid, pg, filter=False, extend=None):
        try:
            pg = max(1, int(pg or 1))
        except Exception:
            pg = 1
        tid = str(tid or 'all')
        if tid == 'all':
            arr = CATALOG
        else:
            arr = [x for x in CATALOG if tid in (x.get('g') or [])]
        size = 30
        start = (pg - 1) * size
        page = arr[start:start + size]
        pcount = max(1, (len(arr) + size - 1) // size)
        return {
            'list': [_item(x) for x in page],
            'page': pg,
            'pagecount': pcount,
            'limit': size,
            'total': len(arr),
        }

    def detailContent(self, ids):
        if isinstance(ids, str):
            ids = [ids]
        if not ids:
            return {'list': []}
        raw = str(ids[0])
        if raw.startswith('bili:'):
            parts = raw.split(':')
            if len(parts) >= 2 and parts[1]:
                seed = V_MAP.get(raw)
                return _bili_detail(raw, parts[1], seed)
            return {'list': []}
        entry = V_MAP.get(raw)
        src = sid = title = want_year = ''
        if entry:
            src, sid, title, want_year = entry['s'], entry['i'], entry['t'], entry.get('y') or ''
        elif raw.startswith('s:'):
            parts = raw.split(':', 2)
            if len(parts) == 3:
                src, sid = parts[1], parts[2]

        d = _detail_src(src, sid) if src and sid else {}
        if not _segments(d):
            # 回源失败：先用目录信息，再实时搜索补
            if entry:
                src, sid, title, want_year = entry['s'], entry['i'], entry['t'], entry.get('y') or ''
                d = _detail_src(src, sid)
            if not _segments(d):
                if not title:
                    title = _clean(d.get('vod_name'))
                src2, d2 = _choose_live(title, want_year)
                if src2 and _segments(d2):
                    src, d = src2, d2
        segs = _segments(d)
        # 目录里的备用源/备用直链垫底，避免主接口偶发无地址
        if entry:
            used = {u for _, eps in segs for _, u in eps}
            if entry.get('u') and _enc(entry['u']) not in used:
                segs.append(('备用', [('播放', _enc(entry['u']))]))
            for a in entry.get('a') or []:
                au = _enc(a.get('u'))
                if au and au not in used:
                    segs.append((SOURCES.get(a.get('s'), {}).get('name', '备用'), [('播放', au)]))
                    used.add(au)
        if not segs:
            return {'list': []}

        name = _clean(d.get('vod_name')) or (entry['t'] if entry else title) or '佛家'
        year = _clean(d.get('vod_year')) or want_year
        pic = _clean(d.get('vod_pic')) or (entry.get('p') if entry else '')
        tags = entry.get('g') if entry else []
        vod = {
            'vod_id': raw,
            'vod_name': name,
            'vod_pic': pic,
            'type_name': _label(tags or []),
            'vod_year': year,
            'vod_area': _clean(d.get('vod_area')),
            'vod_remarks': _clean(d.get('vod_remarks') or d.get('vod_state')),
            'vod_actor': _clean(d.get('vod_actor')),
            'vod_director': _clean(d.get('vod_director')),
            'vod_content': _clean(d.get('vod_content') or d.get('vod_blurb') or '佛教题材影视，片源来自公开采集接口。'),
            'vod_play_from': '$$$'.join(fn for fn, _ in segs),
            'vod_play_url': '$$$'.join('#'.join('%s$%s' % (lab, u) for lab, u in eps) for _, eps in segs),
        }
        return {'list': [vod]}

    def searchContent(self, key, quick=False, pg='1'):
        key = _clean(key)
        if not key:
            return {'list': []}
        n = _norm(key)
        rows = []
        with ThreadPoolExecutor(max_workers=4) as ex:
            futs = {ex.submit(_search_src, src, key): src for src in SOURCES}
            for f in as_completed(futs):
                src = futs[f]
                for v in f.result():
                    name = _clean(v.get('vod_name'))
                    if not name or BAD.search(name) or not _segments(v):
                        continue
                    nv = _norm(name)
                    if not (nv == n or nv.startswith(n) or n.startswith(nv)):
                        continue
                    if len(nv) > len(n) + 8:
                        continue
                    y = _year(v)
                    exact = 0 if nv == n else 1
                    rows.append((exact, y or 9999, 0 if (y and y <= 1995) else 1, src, v))
        rows.sort(key=lambda x: (x[0], x[2], x[1]))
        out, seen = [], set()
        # 先命中内置目录，保证“辽沈战役”这类目录名也能搜到
        local = []
        for e in CATALOG:
            nt = _norm(e.get('t') or '')
            et = _norm(str(e.get('t') or '') + ' ' + str(e.get('k') or ''))
            if n and (n in et or et in n):
                local.append((0 if n == nt else (1 if n in nt else 2), int(e.get('y') or 0) or 9999, e))
        local.sort(key=lambda x: (x[0], x[1]))
        for _, _, e in local[:20]:
            k = (_norm(e.get('t')), str(e.get('y') or ''))
            if k in seen:
                continue
            seen.add(k)
            out.append(_item(e))
        for _, y, _, src, v in rows:
            name = _clean(v.get('vod_name'))
            k = (_norm(name), str(y if y != 9999 else ''))
            if k in seen:
                continue
            seen.add(k)
            rem = str(y if y != 9999 else '') + ' · ' + SOURCES[src]['name']
            out.append({
                'vod_id': 's:%s:%s' % (src, v.get('vod_id')),
                'vod_name': name,
                'vod_pic': _clean(v.get('vod_pic')),
                'vod_remarks': rem,
                'type_name': _clean(v.get('type_name') or '佛家'),
            })
            if len(out) >= 40:
                break
        return {'list': out[:40]}

    def playerContent(self, flag, id, vipFlags=None):
        url = str(id or '').strip()
        if not url:
            return {'parse': 1, 'url': '', 'jx': '1'}
        if url.startswith('bili:'):
            parts = url.split(':')
            if len(parts) >= 3:
                real = _bili_playurl(parts[1], parts[2])
                if real:
                    return {'parse': 0, 'url': _enc(real), 'header': {'User-Agent': BILI_UA, 'Referer': 'https://www.bilibili.com/'}}
            return {'parse': 1, 'url': '', 'jx': '1'}
        if url.startswith('//'):
            url = 'https:' + url
        return {'parse': 0, 'url': _enc(url), 'header': {'User-Agent': UA}}

    def isVideoFormat(self, url):
        return bool(re.search(r'\.(m3u8|mp4|mkv|ts)(\?|$)', str(url or ''), re.I))

    def manualVideoCheck(self):
        return False

    def destroy(self):
        self._cache = {}


if __name__ == '__main__':
    sp = Spider()
    sp.init()
    hc = sp.homeContent(True)
    print('classes', [(x['type_id'], x['type_name']) for x in hc['class']])
    for tid in ['lecture', 'anime', 'movie', 'tv']:
        cc = sp.categoryContent(tid, 1)
        print(tid, cc['total'], [x['vod_name'] for x in cc['list'][:4]])
