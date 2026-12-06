// 每天自动重新缝合：上游两个接口 -> 固定 45 个站源 -> doubao.json
const SOURCE_A = 'https://9280.kstore.vip/aiwex.json';
const SOURCE_B = 'https://o.nxog.top/m/111.php?ou=%E5%85%AC%E4%BC%97%E5%8F%B7%E6%AC%A7%E6%AD%8Capp&mz=index&jar=index&123&b=';
const KEYS_A = ['Douban','Doubanaaaa','Wexconfig','MyPan','花卷','玩偶','AiNewGuanYing','AiQwMkv','AiNewPianKu','AiNewHuBan','AiNewMuOu','AiNewDuoDuo','AiNewJuTou','AiNewLibvio','WexAiWenCai','biliys','bilibili','bilixiqu','biliych'];
const KEYS_B = ['config','csp_wogg1','夸快夸快','热播影视','农民影视','三六零','骚火影视','金牌影视','瓜子1影视','移动','柠檬','一起影视','咕噜','布布','编程','武术','csp_BBB','csp_111BB','歌曲','美食','球类','球星','演唱','戏曲','哔哩哔哩听书','push_agent'];

const clean = (s) => String(s == null ? '' : s).replace(/[\uFE0E\uFE0F\u200B-\u200D]/g, '').trim();

function parseLoose(text) {
  let t = text.replace(/^\uFEFF/, '').replace(/\r/g, '');
  t = t.split('\n').filter((l) => !l.trim().startsWith('//')).join('\n');
  t = t.replace(/[\x00-\x1F]/g, ' ');
  t = t.replace(/,\s*([}\]])/g, '$1');
  return JSON.parse(t);
}

async function getJSON(url) {
  const r = await fetch(url, { headers: { 'user-agent': 'okhttp/3.15' } });
  if (!r.ok) throw new Error(url + ' -> HTTP ' + r.status);
  return parseLoose(await r.text());
}

async function main() {
  const [a, b] = await Promise.all([getJSON(SOURCE_A), getJSON(SOURCE_B)]);
  const byA = new Map(a.sites.map((s) => [clean(s.key), s]));
  const byB = new Map(b.sites.map((s) => [clean(s.key), s]));
  const jarB = b.spider;

  const picked = [];
  for (const k of KEYS_A) { const s = byA.get(clean(k)); if (s) picked.push(s); else console.warn('missing A:', k); }
  for (const k of KEYS_B) {
    const src = byB.get(clean(k));
    if (!src) { console.warn('missing B:', k); continue; }
    const s = { ...src };
    if (!s.jar) s.jar = jarB;
    picked.push(s);
  }
  const seen = new Set();
  const sites = picked.map((s0) => {
    const s = { ...s0 };
    let k = clean(s.key) || 'site';
    let n = 1, base = k;
    while (seen.has(k)) { n++; k = base + '_' + n; }
    seen.add(k);
    s.key = k;
    return s;
  });

  const out = {};
  for (const [k, v] of Object.entries(a)) if (!['sites', 'lives', 'wallpaper', 'logo'].includes(k)) out[k] = v;
  const now = new Date();
  const pad = (x) => String(x).padStart(2, '0');
  const stamp = `${now.getUTCFullYear()}-${pad(now.getUTCMonth() + 1)}-${pad(now.getUTCDate())} ${pad((now.getUTCHours() + 8) % 24)}:${pad(now.getUTCMinutes())}`;
  out.name = '豆包配置';
  out.logo = 'https://cfg.m2027.icu/logo.png';
  out.version = stamp.replace(/[-: ]/g, '');
  out.updateTime = stamp + ' (北京时间)';
  const EXTRA_LIVES = [
    { name: '\u8303\u660e\u660e\uff08\u9700V6\uff09', type: 0, url: 'https://nos.netease.com/ysf/3d75a78a0fc7ede372c03598d6d10367.m3u', playerType: 2 },
    { name: '\u864e\u7259\u4e00\u8d77\u770b', type: 0, url: 'https://sub.ottiptv.cc/huyayqk.m3u', playerType: 2, timeout: 10, ua: 'okHttp/Mod-1.5.0.0' },
    { name: '\u6597\u9c7c\u4e00\u8d77\u770b', type: 0, url: 'https://sub.ottiptv.cc/douyuyqk.m3u', playerType: 2, timeout: 10, ua: 'okHttp/Mod-1.5.0.0' },
    { name: 'YY\u8f6e\u64ad', type: 0, url: 'https://sub.ottiptv.cc/yylunbo.m3u', playerType: 2, timeout: 10, ua: 'okHttp/Mod-1.5.0.0' }
  ];
  const lives = [].concat(
    Array.isArray(a.lives) ? a.lives : [],
    Array.isArray(b.lives) ? b.lives : [],
    EXTRA_LIVES
  ).filter((x) => x && x.url && x.name !== '\u7efc\u5408\u76f4\u64ad' && !String(x.url).includes('o.nxog.top'));
  const seenLive = new Set();
  out.lives = lives.filter((l) => {
    if (seenLive.has(l.url)) return false;
    seenLive.add(l.url);
    return true;
  });
  out.sites = sites;
  return { json: JSON.stringify(out), count: sites.length };
}

const isMain = process.argv[1] && import.meta.url === new URL('file://' + process.argv[1]).href;
if (isMain) {
  main().then((r) => { process.stdout.write(r.json); })
    .catch((e) => { console.error('stitch failed:', e.message); process.exit(1); });
}
export default main;
