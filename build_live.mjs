// 合并多路直播源为一个 m3u：央视/卫视打头，其余归"影视轮播"
import fs from 'node:fs';
if (fs.existsSync('SYNC_FREEZE')) { console.log('SYNC_FREEZE: 配置已冻结，跳过直播合并'); process.exit(0); }
// 已知坏源：dxhmt 的 9081 端口稳定 404，直接从合并结果里剔除
const BAD_URL = /(^|\/\/)(tvpull\.dxhmt\.cn)(:|\/)/i;
const isV6 = (u) => /^[a-z]+:\/\/\[[0-9a-f:]+\]/i.test(u);
const SRC = [
  { url: 'https://raw.githubusercontent.com/Guovin/iptv-api/gd/output/result.m3u', group: '' },
  { url: 'https://down.nigx.cn/raw.githubusercontent.com/Kimentanm/aptv/master/m3u/iptv.m3u', group: '其他频道' },
  { url: 'https://sub.ottiptv.cc/huyayqk.m3u', group: '影视轮播', cap: 120 },
  { url: 'https://sub.ottiptv.cc/douyuyqk.m3u', group: '影视轮播', cap: 120 },
  { url: 'https://sub.ottiptv.cc/yylunbo.m3u', group: '影视轮播', cap: 120 },
];
const UA = 'okhttp/5.4.0';
async function grab(u) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(u, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(60000) });
      const t = await r.text();
      if (r.ok && t.includes('#EXTM3U')) return t;
    } catch (e) {}
    await new Promise(r => setTimeout(r, 1500));
  }
  return null;
}
function cleanName(n) {
  return n.replace(/\s*\((?:[^)]*?(?:p|P|hd|HD|4K|8K|SD|FHD)[^)]*?)\)/g, '')
          .replace(/\s*\[Not 24\/7\]/gi, '')
          .replace(/\s*\[.*?\]\s*/g, ' ')
          .trim();
}
function nameOf(info) {
  const i = info.lastIndexOf(',');
  return i > -1 ? info.slice(i + 1).trim() : '';
}
function parse(text, fallbackGroup) {
  const out = [];
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i].trim();
    if (!l.startsWith('#EXTINF')) continue;
    if (/group-title="[^"]*更新时间/.test(l)) continue;
    let next = '';
    for (let j = i + 1; j < lines.length; j++) {
      const nl = lines[j].trim();
      if (!nl) continue;
      if (!nl.startsWith('#')) { next = nl; break; }
    }
    if (!next || !/^(http|rtmp|rtsp)/.test(next)) continue;
    if (BAD_URL.test(next)) continue;
    let info = l;
    if (fallbackGroup) {
      if (/group-title="[^"]*"/.test(info)) info = info.replace(/group-title="[^"]*"/, `group-title="${fallbackGroup}"`);
      else info = info.replace('#EXTINF:-1', `#EXTINF:-1 group-title="${fallbackGroup}"`);
    }
    if (isV6(next)) info = info.replace(/,([^,]*)$/, ',（V6）$1');
    out.push({ info, url: next });
  }
  return out;
}
const SANYUAN_ROWS = `
#EXTINF:-1 tvg-id="CCTV-1" tvg-name="CCTV-1" tvg-logo="https://www.xn--rgv465a.top/tvlogo/CCTV-1.png" group-title="📺央视频道",CCTV-1
http://113.9.185.28:9003/hls/1/index.m3u8
#EXTINF:-1 tvg-id="CCTV-1" tvg-name="CCTV-1" tvg-logo="https://www.xn--rgv465a.top/tvlogo/CCTV-1.png" group-title="📺央视频道",CCTV-1·备用
http://36.110.54.118:866/hls/1/index.m3u8
#EXTINF:-1 tvg-id="CCTV-2" tvg-name="CCTV-2" tvg-logo="https://www.xn--rgv465a.top/tvlogo/CCTV-2.png" group-title="📺央视频道",CCTV-2
http://113.9.185.28:9003/hls/2/index.m3u8
#EXTINF:-1 tvg-id="CCTV-2" tvg-name="CCTV-2" tvg-logo="https://www.xn--rgv465a.top/tvlogo/CCTV-2.png" group-title="📺央视频道",CCTV-2·备用
http://36.110.54.118:866/hls/2/index.m3u8
#EXTINF:-1 tvg-id="CCTV-3" tvg-name="CCTV-3" tvg-logo="https://www.xn--rgv465a.top/tvlogo/CCTV-3.png" group-title="📺央视频道",CCTV-3
http://113.9.185.28:9003/hls/3/index.m3u8
#EXTINF:-1 tvg-id="CCTV-3" tvg-name="CCTV-3" tvg-logo="https://www.xn--rgv465a.top/tvlogo/CCTV-3.png" group-title="📺央视频道",CCTV-3·备用
http://36.110.54.118:866/hls/3/index.m3u8
#EXTINF:-1 tvg-id="CCTV-4" tvg-name="CCTV-4" tvg-logo="https://www.xn--rgv465a.top/tvlogo/CCTV-4.png" group-title="📺央视频道",CCTV-4
http://113.9.185.28:9003/hls/4/index.m3u8
#EXTINF:-1 tvg-id="CCTV-4" tvg-name="CCTV-4" tvg-logo="https://www.xn--rgv465a.top/tvlogo/CCTV-4.png" group-title="📺央视频道",CCTV-4·备用
http://36.110.54.118:866/hls/4/index.m3u8
`;
const SANYUAN_PENDING = `#EXTINF:-1 tvg-name="3元5" group-title="3元直播（待确认）",3元5
http://113.9.185.28:9003/hls/5/index.m3u8
#EXTINF:-1 tvg-name="3元8" group-title="3元直播（待确认）",3元8
http://113.9.185.28:9003/hls/8/index.m3u8
#EXTINF:-1 tvg-name="3元9" group-title="3元直播（待确认）",3元9
http://113.9.185.28:9003/hls/9/index.m3u8
#EXTINF:-1 tvg-name="3元10" group-title="3元直播（待确认）",3元10
http://113.9.185.28:9003/hls/10/index.m3u8
#EXTINF:-1 tvg-name="3元11" group-title="3元直播（待确认）",3元11
http://113.9.185.28:9003/hls/11/index.m3u8
#EXTINF:-1 tvg-name="3元12" group-title="3元直播（待确认）",3元12
http://113.9.185.28:9003/hls/12/index.m3u8
#EXTINF:-1 tvg-name="3元13" group-title="3元直播（待确认）",3元13
http://113.9.185.28:9003/hls/13/index.m3u8
#EXTINF:-1 tvg-name="3元14" group-title="3元直播（待确认）",3元14
http://113.9.185.28:9003/hls/14/index.m3u8
#EXTINF:-1 tvg-name="3元15" group-title="3元直播（待确认）",3元15
http://113.9.185.28:9003/hls/15/index.m3u8
#EXTINF:-1 tvg-name="3元16" group-title="3元直播（待确认）",3元16
http://113.9.185.28:9003/hls/16/index.m3u8
#EXTINF:-1 tvg-name="3元17" group-title="3元直播（待确认）",3元17
http://113.9.185.28:9003/hls/17/index.m3u8
#EXTINF:-1 tvg-name="3元18" group-title="3元直播（待确认）",3元18
http://113.9.185.28:9003/hls/18/index.m3u8
#EXTINF:-1 tvg-name="3元19" group-title="3元直播（待确认）",3元19
http://113.9.185.28:9003/hls/19/index.m3u8
#EXTINF:-1 tvg-name="3元20" group-title="3元直播（待确认）",3元20
http://113.9.185.28:9003/hls/20/index.m3u8
#EXTINF:-1 tvg-name="3元21" group-title="3元直播（待确认）",3元21
http://113.9.185.28:9003/hls/21/index.m3u8
#EXTINF:-1 tvg-name="3元22" group-title="3元直播（待确认）",3元22
http://113.9.185.28:9003/hls/22/index.m3u8
#EXTINF:-1 tvg-name="3元23" group-title="3元直播（待确认）",3元23
http://113.9.185.28:9003/hls/23/index.m3u8
#EXTINF:-1 tvg-name="3元24" group-title="3元直播（待确认）",3元24
http://113.9.185.28:9003/hls/24/index.m3u8
#EXTINF:-1 tvg-name="3元25" group-title="3元直播（待确认）",3元25
http://113.9.185.28:9003/hls/25/index.m3u8
#EXTINF:-1 tvg-name="3元26" group-title="3元直播（待确认）",3元26
http://113.9.185.28:9003/hls/26/index.m3u8
#EXTINF:-1 tvg-name="3元27" group-title="3元直播（待确认）",3元27
http://113.9.185.28:9003/hls/27/index.m3u8
#EXTINF:-1 tvg-name="3元28" group-title="3元直播（待确认）",3元28
http://113.9.185.28:9003/hls/28/index.m3u8
#EXTINF:-1 tvg-name="3元29" group-title="3元直播（待确认）",3元29
http://113.9.185.28:9003/hls/29/index.m3u8
#EXTINF:-1 tvg-name="3元30" group-title="3元直播（待确认）",3元30
http://113.9.185.28:9003/hls/30/index.m3u8
#EXTINF:-1 tvg-name="3元31" group-title="3元直播（待确认）",3元31
http://113.9.185.28:9003/hls/31/index.m3u8
#EXTINF:-1 tvg-name="3元32" group-title="3元直播（待确认）",3元32
http://113.9.185.28:9003/hls/32/index.m3u8
#EXTINF:-1 tvg-name="3元33" group-title="3元直播（待确认）",3元33
http://113.9.185.28:9003/hls/33/index.m3u8
#EXTINF:-1 tvg-name="3元34" group-title="3元直播（待确认）",3元34
http://113.9.185.28:9003/hls/34/index.m3u8
#EXTINF:-1 tvg-name="3元35" group-title="3元直播（待确认）",3元35
http://113.9.185.28:9003/hls/35/index.m3u8
#EXTINF:-1 tvg-name="3元36" group-title="3元直播（待确认）",3元36
http://113.9.185.28:9003/hls/36/index.m3u8
#EXTINF:-1 tvg-name="3元37" group-title="3元直播（待确认）",3元37
http://113.9.185.28:9003/hls/37/index.m3u8
#EXTINF:-1 tvg-name="3元38" group-title="3元直播（待确认）",3元38
http://113.9.185.28:9003/hls/38/index.m3u8
#EXTINF:-1 tvg-name="3元39" group-title="3元直播（待确认）",3元39
http://113.9.185.28:9003/hls/39/index.m3u8
#EXTINF:-1 tvg-name="3元40" group-title="3元直播（待确认）",3元40
http://113.9.185.28:9003/hls/40/index.m3u8
#EXTINF:-1 tvg-name="3元41" group-title="3元直播（待确认）",3元41
http://113.9.185.28:9003/hls/41/index.m3u8
#EXTINF:-1 tvg-name="3元42" group-title="3元直播（待确认）",3元42
http://113.9.185.28:9003/hls/42/index.m3u8
#EXTINF:-1 tvg-name="3元43" group-title="3元直播（待确认）",3元43
http://113.9.185.28:9003/hls/43/index.m3u8
#EXTINF:-1 tvg-name="3元44" group-title="3元直播（待确认）",3元44
http://113.9.185.28:9003/hls/44/index.m3u8
#EXTINF:-1 tvg-name="3元45" group-title="3元直播（待确认）",3元45
http://113.9.185.28:9003/hls/45/index.m3u8
#EXTINF:-1 tvg-name="3元46" group-title="3元直播（待确认）",3元46
http://113.9.185.28:9003/hls/46/index.m3u8
#EXTINF:-1 tvg-name="3元47" group-title="3元直播（待确认）",3元47
http://113.9.185.28:9003/hls/47/index.m3u8
#EXTINF:-1 tvg-name="3元48" group-title="3元直播（待确认）",3元48
http://113.9.185.28:9003/hls/48/index.m3u8
#EXTINF:-1 tvg-name="3元49" group-title="3元直播（待确认）",3元49
http://113.9.185.28:9003/hls/49/index.m3u8
#EXTINF:-1 tvg-name="3元50" group-title="3元直播（待确认）",3元50
http://113.9.185.28:9003/hls/50/index.m3u8
#EXTINF:-1 tvg-name="3元51" group-title="3元直播（待确认）",3元51
http://113.9.185.28:9003/hls/51/index.m3u8
#EXTINF:-1 tvg-name="3元52" group-title="3元直播（待确认）",3元52
http://113.9.185.28:9003/hls/52/index.m3u8
#EXTINF:-1 tvg-name="3元53" group-title="3元直播（待确认）",3元53
http://113.9.185.28:9003/hls/53/index.m3u8
#EXTINF:-1 tvg-name="3元54" group-title="3元直播（待确认）",3元54
http://113.9.185.28:9003/hls/54/index.m3u8
#EXTINF:-1 tvg-name="3元55" group-title="3元直播（待确认）",3元55
http://113.9.185.28:9003/hls/55/index.m3u8
#EXTINF:-1 tvg-name="3元56" group-title="3元直播（待确认）",3元56
http://113.9.185.28:9003/hls/56/index.m3u8
#EXTINF:-1 tvg-name="3元57" group-title="3元直播（待确认）",3元57
http://113.9.185.28:9003/hls/57/index.m3u8
#EXTINF:-1 tvg-name="3元58" group-title="3元直播（待确认）",3元58
http://113.9.185.28:9003/hls/58/index.m3u8
#EXTINF:-1 tvg-name="3元59" group-title="3元直播（待确认）",3元59
http://113.9.185.28:9003/hls/59/index.m3u8
#EXTINF:-1 tvg-name="3元60" group-title="3元直播（待确认）",3元60
http://113.9.185.28:9003/hls/60/index.m3u8
#EXTINF:-1 tvg-name="3元61" group-title="3元直播（待确认）",3元61
http://113.9.185.28:9003/hls/61/index.m3u8
#EXTINF:-1 tvg-name="3元62" group-title="3元直播（待确认）",3元62
http://113.9.185.28:9003/hls/62/index.m3u8
#EXTINF:-1 tvg-name="3元63" group-title="3元直播（待确认）",3元63
http://113.9.185.28:9003/hls/63/index.m3u8
#EXTINF:-1 tvg-name="3元64" group-title="3元直播（待确认）",3元64
http://113.9.185.28:9003/hls/64/index.m3u8
#EXTINF:-1 tvg-name="3元65" group-title="3元直播（待确认）",3元65
http://113.9.185.28:9003/hls/65/index.m3u8
#EXTINF:-1 tvg-name="3元66" group-title="3元直播（待确认）",3元66
http://113.9.185.28:9003/hls/66/index.m3u8
#EXTINF:-1 tvg-name="3元67" group-title="3元直播（待确认）",3元67
http://113.9.185.28:9003/hls/67/index.m3u8
#EXTINF:-1 tvg-name="3元68" group-title="3元直播（待确认）",3元68
http://113.9.185.28:9003/hls/68/index.m3u8
#EXTINF:-1 tvg-name="3元69" group-title="3元直播（待确认）",3元69
http://113.9.185.28:9003/hls/69/index.m3u8
#EXTINF:-1 tvg-name="3元70" group-title="3元直播（待确认）",3元70
http://113.9.185.28:9003/hls/70/index.m3u8
#EXTINF:-1 tvg-name="3元71" group-title="3元直播（待确认）",3元71
http://113.9.185.28:9003/hls/71/index.m3u8
#EXTINF:-1 tvg-name="3元72" group-title="3元直播（待确认）",3元72
http://113.9.185.28:9003/hls/72/index.m3u8
#EXTINF:-1 tvg-name="3元73" group-title="3元直播（待确认）",3元73
http://113.9.185.28:9003/hls/73/index.m3u8
#EXTINF:-1 tvg-name="3元74" group-title="3元直播（待确认）",3元74
http://113.9.185.28:9003/hls/74/index.m3u8
#EXTINF:-1 tvg-name="3元75" group-title="3元直播（待确认）",3元75
http://113.9.185.28:9003/hls/75/index.m3u8
#EXTINF:-1 tvg-name="3元76" group-title="3元直播（待确认）",3元76
http://113.9.185.28:9003/hls/76/index.m3u8
#EXTINF:-1 tvg-name="3元77" group-title="3元直播（待确认）",3元77
http://113.9.185.28:9003/hls/77/index.m3u8
#EXTINF:-1 tvg-name="3元78" group-title="3元直播（待确认）",3元78
http://113.9.185.28:9003/hls/78/index.m3u8
#EXTINF:-1 tvg-name="3元79" group-title="3元直播（待确认）",3元79
http://113.9.185.28:9003/hls/79/index.m3u8
#EXTINF:-1 tvg-name="3元80" group-title="3元直播（待确认）",3元80
http://113.9.185.28:9003/hls/80/index.m3u8
`;
const seen = new Set(); const all = [];
const byName = new Map();   // 归一化台名 -> [url]
const MAX_LINES = 3;        // 同一台最多保留几条线路
for (const s of SRC) {
  const t = await grab(s.url);
  if (!t) { console.log('跳过(拉取失败):', s.url); continue; }
  let items = parse(t, s.group);
  if (s.cap) items = items.slice(0, s.cap);
  let add = 0;
  for (const it of items) {
    if (seen.has(it.url)) continue;
    seen.add(it.url);
    const key = cleanName(nameOf(it.info)).toLowerCase();
    if (!byName.has(key)) byName.set(key, { info: it.info, name: cleanName(nameOf(it.info)), urls: [] });
    const g = byName.get(key);
    if (g.urls.length < MAX_LINES && !g.urls.includes(it.url)) { g.urls.push(it.url); if (g !== undefined) add++; }
  }
  console.log(`${s.group || '央视卫视'} 取到 ${items.length} 条，新增 ${add}`);
}
const rows = [];
for (const [, g] of byName) {
  g.urls.forEach((u, i) => {
    const nm = i === 0 ? g.name : g.name + ' #' + (i + 1);
    const info = g.info.replace(/,([^,]*)$/, ',' + nm);
    rows.push(info + '\n' + u);
  });
}
if (rows.length < 100) { console.error('条数太少，放弃覆盖'); process.exit(1); }
const filtered = rows.filter(r => !/tvg-id=\"CCTV-[1-4]\"/.test(r.split('\n')[0]));
const body = '#EXTM3U\n' + SANYUAN_ROWS + filtered.join('\n') + '\n' + SANYUAN_PENDING;
fs.writeFileSync('pkg/live_all.m3u', body);
console.log('合并完成:', rows.length, '条 /', byName.size, '个台 ->', (body.length / 1024).toFixed(0) + 'KB');
