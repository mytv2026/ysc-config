// 每天自动重新缝合：上游两个接口 -> 固定站源 -> doubao.json
// 容错：任一上游挂了，就用上一版 doubao.json 里对应的那一组站源顶上，绝不输出空配置。
import { readFileSync, existsSync } from 'node:fs';

const SOURCE_A = 'https://9280.kstore.vip/aiwex.json';
const SOURCE_B = 'https://o.nxog.top/m/111.php?ou=%E5%85%AC%E4%BC%97%E5%8F%B7%E6%AC%A7%E6%AD%8Capp&mz=index&jar=index&123&b=';
const KEYS_A = ['Douban','Doubanaaaa','Wexconfig','MyPan','花卷','玩偶','AiNewGuanYing','AiQwMkv','AiNewPianKu','AiNewHuBan','AiNewMuOu','AiNewDuoDuo','AiNewJuTou','AiNewLibvio','WexAiWenCai','biliys','bilibili','bilixiqu','biliych'];
const KEYS_B = ['config','csp_wogg1','夸快夸快','热播影视','农民影视','三六零','骚火影视','金牌影视','瓜子1影视','移动','柠檬','一起影视','咕噜','布布','编程','武术','csp_BBB','csp_111BB','歌曲','美食','球类','球星','演唱','戏曲','哔哩哔哩听书','push_agent'];
const MIN_SITES = 40;

const clean = (s) => String(s == null ? '' : s).replace(/[\uFE0E\uFE0F\u200B-\u200D]/g, '').trim();

function parseLoose(text) {
  let t = text.replace(/^\uFEFF/, '').replace(/\r/g, '');
  t = t.split('\n').filter((l) => !l.trim().startsWith('//')).join('\n');
  t = t.replace(/[\x00-\x1F]/g, ' ');
  t = t.replace(/,\s*([}\]])/g, '$1');
  return JSON.parse(t);
}

async function getJSON(url, tries = 3) {
  let last;
  for (let i = 1; i <= tries; i++) {
    try {
      const r = await fetch(url, {
        headers: { 'user-agent': 'okhttp/3.15' },
        signal: AbortSignal.timeout(25000),
      });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return parseLoose(await r.text());
    } catch (e) {
      last = e;
      console.warn(`fetch ${url} try${i} failed: ${e.message}`);
      if (i < tries) await new Promise((r2) => setTimeout(r2, 3000 * i));
    }
  }
  throw last;
}

function prevConfig() {
  try {
    if (existsSync('doubao.json')) return JSON.parse(readFileSync('doubao.json', 'utf8'));
  } catch (e) { console.warn('prev config unreadable:', e.message); }
  return null;
}

async function main() {
  const prev = prevConfig();
  const prevByKey = new Map(((prev && prev.sites) || []).map((s) => [clean(s.key), s]));

  let a = null, b = null;
  try { a = await getJSON(SOURCE_A); } catch (e) { console.warn('SOURCE_A down:', e.message); }
  try { b = await getJSON(SOURCE_B); } catch (e) { console.warn('SOURCE_B down:', e.message); }
  if (!a && !b) throw new Error('两个上游都取不到，保留现有配置不动');

  const byA = a ? new Map(a.sites.map((s) => [clean(s.key), s])) : new Map();
  const byB = b ? new Map(b.sites.map((s) => [clean(s.key), s])) : new Map();
  const jarB = (b && b.spider) || (prev && prev.spider) || '';

  const picked = [];
  // A 组
  for (const k of KEYS_A) {
    let s = byA.get(clean(k));
    if (!s) { s = prevByKey.get(clean(k)); if (s) console.warn('A 用上一版兜底:', k); }
    if (s) picked.push(s); else console.warn('missing A:', k);
  }
  // B 组
  for (const k of KEYS_B) {
    let src = byB.get(clean(k));
    if (!src) { src = prevByKey.get(clean(k)); if (src) console.warn('B 用上一版兜底:', k); }
    if (!src) { console.warn('missing B:', k); continue; }
    const s = { ...src };
    if (!s.jar) s.jar = jarB;
    picked.push(s);
  }

  const seen = new Set();
  let sites = picked.map((s0) => {
    const s = { ...s0 };
    let k = clean(s.key) || 'site';
    const base = k;
    let n = 1;
    while (seen.has(k)) { n++; k = base + '_' + n; }
    seen.add(k);
    s.key = k;
    return s;
  });
  if (sites.length < MIN_SITES) throw new Error(`只缝合出 ${sites.length} 个站源，低于安全线 ${MIN_SITES}，放弃写入`);

  const out = {};
  const topSrc = a || prev || {};
  for (const [k, v] of Object.entries(topSrc)) {
    if (!['sites', 'lives', 'wallpaper', 'logo', 'updateTime', 'version'].includes(k)) out[k] = v;
  }
  const now = new Date(Date.now() + 8 * 3600 * 1000); // 北京时间
  const pad = (x) => String(x).padStart(2, '0');
  const stamp = `${now.getUTCFullYear()}-${pad(now.getUTCMonth() + 1)}-${pad(now.getUTCDate())} ${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}`;
  out.name = '豆包配置';
  out.logo = 'https://cfg.m2027.icu/logo.png?v=20261207c';
  out.version = stamp.replace(/[-: ]/g, '');
  out.updateTime = stamp + ' (北京时间)';

  const EXTRA_LIVES = [
    { name: '范明明（需V6）', type: 0, url: 'https://nos.netease.com/ysf/3d75a78a0fc7ede372c03598d6d10367.m3u', playerType: 2 },
    { name: '虎牙一起看', type: 0, url: 'https://sub.ottiptv.cc/huyayqk.m3u', playerType: 2, timeout: 10, ua: 'okHttp/Mod-1.5.0.0' },
    { name: '斗鱼一起看', type: 0, url: 'https://sub.ottiptv.cc/douyuyqk.m3u', playerType: 2, timeout: 10, ua: 'okHttp/Mod-1.5.0.0' },
    { name: 'YY轮播', type: 0, url: 'https://sub.ottiptv.cc/yylunbo.m3u', playerType: 2, timeout: 10, ua: 'okHttp/Mod-1.5.0.0' },
  ];
  const baseLives = [].concat(
    a && Array.isArray(a.lives) ? a.lives : (prev && prev.lives) || [],
    b && Array.isArray(b.lives) ? b.lives : [],
    EXTRA_LIVES
  );
  const lives = baseLives.filter((x) => x && x.url && x.name !== '综合直播' && !String(x.url).includes('o.nxog.top'));
  const seenLive = new Set();
  out.lives = lives.filter((l) => {
    if (seenLive.has(l.url)) return false;
    seenLive.add(l.url);
    return true;
  });

  // 追加源管家精选 py 源（远程 py 直链方式，实测可用）
  // TOP：把最常用的几个置顶在最前面，其余 py 源接在原有 45 源之后
  const TOP_NAMES = ['哔哩直播', '91电视直播', '网络直播', '酷我音乐', '河马短剧', '石榴短剧', '蚕驰短剧', '抖音', '糖豆', '移动4K'];
  let pyTop = [];
  try {
    const pyList = JSON.parse(readFileSync('py-78.json', 'utf8')).sites || [];
    const have = new Set(sites.map((x) => x.key));
    const pyRest = [];
    for (const ps of pyList) {
      if (!ps || !ps.api || have.has(ps.key)) continue;
      have.add(ps.key);
      const nm = String(ps.name || '');
      if (TOP_NAMES.some((t) => nm.includes(t))) pyTop.push(ps);
      else pyRest.push(ps);
    }
    pyTop.sort((a, b) => TOP_NAMES.findIndex((t) => String(a.name).includes(t)) - TOP_NAMES.findIndex((t) => String(b.name).includes(t)));
    sites = pyTop.concat(sites, pyRest);
  } catch (e) { console.warn('py-78.json 未加载：', e.message); }
  // B 站系列（哔哩/听书/戏曲/歌曲/演唱/美食/编程/武术/套餐…）合并成连续一块，排在最前
  const BILI_RE = /bili|哔哩/i;
  const isBili = (x) => BILI_RE.test(String(x.name || '')) || BILI_RE.test(String(x.key || ''));
  const bili = sites.filter(isBili);
  if (bili.length > 1) {
    const rest = sites.filter((x) => !isBili(x));
    sites = bili.concat(rest);
  }
  // 用户点名的追加源：固定置顶在最前（来自上游 o.nxog.top 的 5 个）
  try {
    const extra = JSON.parse(readFileSync('extra-sites.json', 'utf8')).sites || [];
    const haveKey = new Set(sites.map((x) => clean(x.key)));
    const add = [];
    for (const e of extra) {
      let k = clean(e.key) || 'extra';
      const base = k;
      let n = 1;
      while (haveKey.has(k)) { n++; k = base + '_' + n; }
      haveKey.add(k);
      add.push({ ...e, key: k });
    }
    if (add.length) sites = add.concat(sites);
  } catch (err) { console.warn('extra-sites.json 未加载：', err.message); }

  // 新增源（用户指定：放在置顶之后、老源之前）
  let TAIL_SITES = [];
  try {
    const tail = JSON.parse(readFileSync('extra-tail.json', 'utf8')).sites || [];
    const haveTail = new Set(sites.map((x) => clean(x.key)));
    for (const e of tail) {
      let k = clean(e.key) || 'tail';
      const base = k; let n = 1;
      while (haveTail.has(k)) { n++; k = base + '_' + n; }
      haveTail.add(k);
      TAIL_SITES.push({ ...e, key: k });
    }
  } catch (err) { console.warn('extra-tail.json 未加载：', err.message); }

  // 用户指定顺序：免费分享、哔哩直播、91电视、河马短剧、网络直播、酷我音乐、更新、配置、我的、花卷、玩偶、观影、七味、盘库
  if (!TAIL_SITES.length) {} // noop
  const PIN_ORDER = ['免费分享', '哔哩直播', '91电视', '河马短剧', '网络直播', '酷我音乐', '【更新日期', '配置┃中心', '我的┃网盘', '花卷', '玩偶', '观影', '七味', '盘库'];
  if (PIN_ORDER.some((t) => sites.some((x) => String(x.name || '').includes(t)))) {
    const picked = [];
    for (const t of PIN_ORDER) {
      const i = sites.findIndex((x) => String(x.name || '').includes(t));
      if (i >= 0) picked.push(sites.splice(i, 1)[0]);
    }
    sites = picked.concat(TAIL_SITES, sites);
  }
  // 用户指定：统一使用 12/07 版加固 jar（与他那套配置同源，修复新加的 csp 类空白）
  const SPIDER_1207 = 'http://oss4liview.moji.com/thd_file/2026/12/07/e86021110203ef4722d600b5fec2678d.jpg;md5;021d414478288bfa7f1732be1696b311';
  out.spider = SPIDER_1207;
  out.sites = sites;
  return { json: JSON.stringify(out), count: sites.length, lives: out.lives.length };
}

const isMain = process.argv[1] && import.meta.url === new URL('file://' + process.argv[1]).href;
if (isMain) {
  main().then((r) => { process.stdout.write(r.json); })
    .catch((e) => { console.error('stitch failed:', e.message); process.exit(1); });
}
export default main;
