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
const body = '#EXTM3U\n' + SANYUAN_ROWS + filtered.join('\n') + '\n';
fs.writeFileSync('pkg/live_all.m3u', body);
console.log('合并完成:', rows.length, '条 /', byName.size, '个台 ->', (body.length / 1024).toFixed(0) + 'KB');
