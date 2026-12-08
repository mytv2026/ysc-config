// 合并多路直播源为一个 m3u：央视/卫视打头，其余归"影视轮播"
import fs from 'node:fs';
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
function parse(text, fallbackGroup) {
  const out = [];
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i].trim();
    if (!l.startsWith('#EXTINF')) continue;
    let next = '';
    for (let j = i + 1; j < lines.length; j++) {
      const nl = lines[j].trim();
      if (!nl) continue;
      if (!nl.startsWith('#')) { next = nl; break; }
    }
    if (!next || !/^(http|rtmp|rtsp)/.test(next)) continue;
    let info = l;
    if (fallbackGroup) {
      if (/group-title="[^"]*"/.test(info)) info = info.replace(/group-title="[^"]*"/, `group-title="${fallbackGroup}"`);
      else info = info.replace('#EXTINF:-1', `#EXTINF:-1 group-title="${fallbackGroup}"`);
    }
    out.push({ info, url: next });
  }
  return out;
}
const seen = new Set(); const all = [];
for (const s of SRC) {
  const t = await grab(s.url);
  if (!t) { console.log('跳过(拉取失败):', s.url); continue; }
  let items = parse(t, s.group);
  if (s.cap) items = items.slice(0, s.cap);
  let add = 0;
  for (const it of items) { if (seen.has(it.url)) continue; seen.add(it.url); all.push(it); add++; }
  console.log(`${s.group || '央视卫视'} 取到 ${items.length} 条，新增 ${add}`);
}
if (all.length < 100) { console.error('条数太少，放弃覆盖'); process.exit(1); }
const body = '#EXTM3U\n' + all.map(x => x.info + '\n' + x.url).join('\n') + '\n';
fs.writeFileSync('pkg/live_all.m3u', body);
console.log('合并完成:', all.length, '条 ->', (body.length / 1024).toFixed(0) + 'KB');
