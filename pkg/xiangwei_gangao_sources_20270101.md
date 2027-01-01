# 巷尾烟花 Pro 港澳台公共源与上游地址

整理日期：2027-01-01（Asia/Shanghai）

## 仓库文件

- `pkg/xiangwei_gangao_public_20270101.m3u`：873 个港澳台频道 / 2018 条去重公网线路（每个频道最多保留 12 条），含单线频道，供手动导入或做备用合集。
- `pkg/live_all_clean.m3u`、`pkg/xiangwei_mytv_full_20261225_v6.json.gz`：已合并进《巷尾烟花 Pro》主源，1594 个频道 / 4836 条线路；本次新增 200 个多线港澳台频道，给 91 个已有港澳台频道补充 469 条备用线路，没有把未验证单线频道并入默认源。
- 合并池：873 个唯一频道、2018 条去重线路（原始未截断 2646 条），其中多线频道 285 个。

## 公开社区/评论区线索

- GitHub Gist 评论区反馈：tvfix 的 `iptv.tvfix.org` 曾改为 `live.tvfix.org`，评论区提到把源里的 iptv 换成 live 后可用；还提到国内台多为代理第三方源较易失效，境外台自采相对稳定。链接：https://gist.github.com/woodongwong/d11737d82c3324566aab38ef81d9ed87?permalink_comment_id=4133634
- 公共仓库目录（如 iptv-org/iptv、YueChan/Live、Inoszchan/taiwan、XinMan939/ziyongm3u、aliluya1977/TVBox、LiuYi0526/IPTVnew 等）是本次找到的上游地址；已按各自港澳台分区/频道关键词筛选并做多源去重。
- 公开搜索未找到能明确确认的“九斤源”独立地址，本次没有把它当作已存在来源，只采集可追溯的公开仓库与评论区线索。
- 其他检查过但未采用：fanmingming 源拉取返回 503；xiaocan662 列表含大量不合规/成人内容，未采用；Guovin 输出未发现合适港澳台分组。

## 上游来源明细

| 来源 | 原始地址 / 仓库 | 采集入口 | 本次贡献条目 | 说明 |
|---|---|---|---:|---|
| aliluya1977/TVBox | https://raw.githubusercontent.com/aliluya1977/TVBox/master/TV/live.txt<br>https://github.com/aliluya1977/TVBox | 仓库 TV/live.txt 港澳台分组 | 663 | 社区/公开仓库 |
| kulao（自家仓库转存） | 本地仓库文件<br>https://github.com/mytv2026/ysc-config | pkg/aptv/kulao.m3u 中香港/港澳台/台湾/澳门分组 | 467 | 仓库已有源 |
| Inoszchan/taiwan | https://raw.githubusercontent.com/Inoszchan/taiwan/main/Satu<br>https://github.com/Inoszchan/taiwan | 港澳台分组，含台湾频道与部分港台电影/新闻 | 361 | 社区/公开仓库 |
| xw_src_gangao_quan（自家仓库） | 本地仓库文件<br>https://github.com/mytv2026/ysc-config | pkg/xw_src_gangao_quan_20261225.m3u 香港/台湾/澳门/新马及港澳频道关键词 | 345 | 仓库已有源 |
| XinMan939/ziyongm3u | https://raw.githubusercontent.com/XinMan939/ziyongm3u/main/Taiwan.m3u<br>https://github.com/XinMan939/ziyongm3u | 仅取台湾频道/港澳频道分组 | 287 | 社区/公开仓库 |
| Davidweng88/iptv_local | https://raw.githubusercontent.com/Davidweng88/iptv_local/main/1.txt<br>https://github.com/Davidweng88/iptv_local | 港台分区 | 160 | 社区/公开仓库 |
| suxuang（自家仓库转存） | 本地仓库文件<br>https://github.com/mytv2026/ysc-config | pkg/aptv/suxuang.m3u 港澳台频道/港澳代理中匹配港澳台频道名 | 137 | 仓库已有源 |
| s14685/tv | https://raw.githubusercontent.com/s14685/tv/main/live.txt<br>https://github.com/s14685/tv | 香港/无线/RTHK/凤凰/VIU/有线分区 | 124 | 社区/公开仓库 |
| jonapple88/IPTV | https://raw.githubusercontent.com/jonapple88/IPTV/master/m3u<br>https://github.com/jonapple88/IPTV | 港澳台 M3U 列表 | 115 | 社区/公开仓库 |
| LiuYi0526/IPTVnew | https://raw.githubusercontent.com/LiuYi0526/IPTVnew/main/IPTVnews.txt<br>https://github.com/LiuYi0526/IPTVnew | 香港/台灣/198.16.100.90/old 分区 | 94 | 社区/公开仓库 |
| Harukalala/IPTV | https://raw.githubusercontent.com/Harukalala/IPTV/master/IPTV.txt<br>https://github.com/Harukalala/IPTV | 香港/澳門/台湾分区 | 78 | 社区/公开仓库 |
| xw_src_gangao_jingxuan（自家仓库） | 本地仓库文件<br>https://github.com/mytv2026/ysc-config | pkg/xw_src_gangao_jingxuan_20261225.m3u 港澳台分组 | 73 | 仓库已有源 |
| iptv-org/tw | https://raw.githubusercontent.com/iptv-org/iptv/master/streams/tw.m3u<br>https://github.com/iptv-org/iptv | 台湾国家/地区播放列表 | 61 | 公开仓库 |
| gety76/TV | https://raw.githubusercontent.com/gety76/TV/main/%E6%B8%AF%E6%BE%B3%E5%8F%B0.txt<br>https://github.com/gety76/TV | 港澳台列表，按港澳台频道关键词筛选 | 60 | 社区/公开仓库 |
| pxiptv/live | https://raw.githubusercontent.com/pxiptv/live/main/live.txt<br>https://github.com/pxiptv/live | 按港澳台频道关键词筛选 | 55 | 社区/公开仓库 |
| RaycornM/TVbox-IPTV | https://raw.githubusercontent.com/RaycornM/TVbox-IPTV/main/Tivi.txt<br>https://github.com/RaycornM/TVbox-IPTV | 港澳台分区 | 42 | 社区/公开仓库 |
| yeyoushen/yeyoushen | https://raw.githubusercontent.com/yeyoushen/yeyoushen/master/%E5%9F%BA%E7%A1%80%E7%94%B5%E8%A7%86%E7%9B%B4%E6%92%AD%E6%BA%90%E5%88%97%E8%A1%A8.txt<br>https://github.com/yeyoushen/yeyoushen | 僅取 #【香港】/#【台湾】分区 | 40 | 社区/公开仓库 |
| iptv-org/hk | https://raw.githubusercontent.com/iptv-org/iptv/master/streams/hk.m3u<br>https://github.com/iptv-org/iptv | 香港地区播放列表 | 36 | 公开仓库 |
| jinlinli/iptv | https://raw.githubusercontent.com/jinlinli/iptv/main/mylist.txt<br>https://github.com/jinlinli/iptv | 港澳台分区 | 35 | 社区/公开仓库 |
| woodongwong/tvfix | https://raw.githubusercontent.com/woodongwong/tvfix/main/channel.m3u<br>https://github.com/woodongwong/tvfix | 仅取香港分组与含港澳频道名条目；评论区反馈 iptv→live 域名、境外台自采较稳（https://gist.github.com/woodongwong/d11737d82c3324566aab38ef81d9ed87?permalink_comment_id=4133634） | 34 | 社区/评论区 |
| tyrian9905/iptv | https://raw.githubusercontent.com/tyrian9905/iptv/main/%E6%B8%AF%E6%BE%B3%E5%8F%8A4K.txt<br>https://github.com/tyrian9905/iptv | 港澳热播及港澳台频道关键词 | 30 | 社区/公开仓库 |
| YueChan/Live | https://raw.githubusercontent.com/YueChan/Live/refs/heads/main/GNTV.m3u<br>https://github.com/YueChan/Live | 港台/港澳台频道关键词筛选 | 21 | 社区/公开仓库 |
| xiongjian83/TvBox | https://raw.githubusercontent.com/xiongjian83/TvBox/main/live.txt<br>https://github.com/xiongjian83/TvBox | 香港频道/卫视分区中港澳台频道 | 15 | 社区/公开仓库 |
| catgorn/My-IPTV | https://raw.githubusercontent.com/catgorn/My-IPTV/main/MyIPTV.m3u<br>https://github.com/catgorn/My-IPTV | 港澳频道分区 | 14 | 社区/公开仓库 |
| iptv-org/mo | https://raw.githubusercontent.com/iptv-org/iptv/master/streams/mo.m3u<br>https://github.com/iptv-org/iptv | 澳门地区播放列表 | 9 | 公开仓库 |
| wangandjin/IPTV | https://raw.githubusercontent.com/wangandjin/IPTV/main/IPTV-tvbox.txt<br>https://github.com/wangandjin/IPTV | 港澳台/国际分区中港澳台频道关键词 | 6 | 社区/公开仓库 |

## 说明

- 上游多为公开个人维护列表，线路可能随源站更换域名/防盗链/地区限制而变化；默认主源优先保留每个频道至少 2 条线路，并限制单个频道最多 12 条。
- 本次没有改动 `doubao.json` 或 Worker；独立合集和主源都保存在 `hybrid_build/repo/pkg/`，可用 `https://cfg.m2027.icu/gh/mytv2026/ysc-config/main/pkg/<文件名>` 引用。
- 上游地址为公开仓库原始地址，仅作来源追溯使用。
