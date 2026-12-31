// 每日增量缝合：以现有 doubao.json 为骨架（保顺序、保删站、保改名、保自托管 jar）
// 只从上游更新已有站的 api / ext / playUrl；上游新增的站追加到末尾。
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
if (existsSync('SYNC_FREEZE')) { console.log('SYNC_FREEZE: 配置已冻结，跳过缝合'); process.exit(0); }

const SOURCE_A = 'https://9280.kstore.vip/aiwex.json';
const SOURCE_B = 'https://o.nxog.top/m/111.php?ou=%E5%85%AC%E4%BC%97%E5%8F%B7%E6%AC%A7%E6%AD%8Capp&mz=index&jar=index&123&b=';

const clean = (s) => String(s == null ? '' : s).replace(/[\uFE0E\uFE0F\u200B-\u200D]/g, '').trim();
const normKey = (k) => clean(k).replace(/^ge_/, '').replace(/^csp_/, '');
const KEEP = ['jar', 'name', 'key', 'type', 'searchable', 'quickSearch', 'filterable'];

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
      const r = await fetch(url, { headers: { 'user-agent': 'okhttp/3.15' }, signal: AbortSignal.timeout(25000) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return parseLoose(await r.text());
    } catch (e) {
      last = e;
      console.warn(`fetch ${url} try${i}: ${e.message}`);
      if (i < tries) await new Promise((x) => setTimeout(x, 3000 * i));
    }
  }
  throw last;
}

const cfg = JSON.parse(readFileSync('doubao.json', 'utf8'));
if (!Array.isArray(cfg.sites) || cfg.sites.length < 40) throw new Error('现有配置异常，放弃本次缝合');

let a = null, b = null;
try { a = await getJSON(SOURCE_A); } catch (e) { console.warn('A down:', e.message); }
try { b = await getJSON(SOURCE_B); } catch (e) { console.warn('B down:', e.message); }
if (!a && !b) { console.log('两个上游都取不到，保持现有配置不变'); process.exit(0); }

const byApi = new Map();
const up = new Map();
for (const src of [a, b]) {
  if (!src || !Array.isArray(src.sites)) continue;
  for (const s of src.sites) {
    const k = normKey(s.key);
    if (!k) continue;
    if (!up.has(k)) up.set(k, s);
    if (s.api && !byApi.has(String(s.api).trim())) byApi.set(String(s.api).trim(), s);
  }
}

let changed = 0;
const existKeys = new Set();
for (const s of cfg.sites) {
  const k = normKey(s.key);
  existKeys.add(k);
  // 「MTV」测试 Guard 登录，保留它的 MV ext，避免被上游普通 Bili 的 ext 覆盖
  const keepBiliGuardExt = k === 'MTV' || k === '演唱' || k === '歌曲' || k === '美食';
  const keepBiliDirect = k === '歌曲' || k === '美食' || String(s.api || '').startsWith('csp_Bili');
  // 保护：自托管 Python 源（cfg.m2027.icu/py/）不跟上游回填，否则会被改回原生壳接口
  if (/\/py\//.test(String(s.api || ''))) continue;
  // 保护：魔都采集走自家 Worker 代理，避免被上游改回直连
  if (k === 'cms_modu' || String(s.api || '').startsWith('https://cfg.m2027.icu/cmsmodu')) continue;
  const u = up.get(k) || byApi.get(String(s.api || '').trim());
  if (!u) continue;
  for (const f of ['api', 'ext', 'playUrl']) {
    if (keepBiliGuardExt && f === 'ext') continue;
    if (keepBiliDirect && f === 'api') continue;
    const uv = u[f];
    if (uv == undefined || uv === '' || String(uv) === String(s[f] ?? '')) continue;
    // 保护：不覆盖人工置空/自托管 jar 相关；只跟上游的接口字段
    if (f === 'playUrl' && String(uv).includes('38.95.74.59')) continue; // 不引入外部解析网关
    s[f] = uv;
    changed++;
  }
}

// 不新增站点：只维护已有站，避免打乱已有顺序与删站结果
const appended = 0;

// 每次运行都刷新 version / updateTime，避免上游不变时配置日期一直停在旧时间
const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
const g = (t) => (parts.find((p) => p.type === t) || {}).value;
const stamp = `${g('year')}-${g('month')}-${g('day')} ${g('hour')}:${g('minute')}`;
cfg.updateTime = stamp + ' (北京时间)';
cfg.version = 'auto' + stamp.replace(/[-: ]/g, '').slice(0, 12);

// 出口兜底：ext 是 http 链接且带中文时统一百分号编码，避免上游塞中文路径导致 400
const encUrl = (v) => (typeof v === 'string' && /^https?:\/\//i.test(v) && /[^\x00-\x7F]/.test(v))
  ? v.replace(/[^\x00-\x7F]+/g, (m) => encodeURIComponent(m))
  : v;
for (const s of cfg.sites) {
  const e = encUrl(s.ext);
  if (e !== s.ext) { s.ext = e; changed++; }
}

// 收尾修正：上游会反复覆盖这两个站，出口统一兜住
for (const s of cfg.sites) {
  const k = String(s.key || '');
  if (k === '金牌影视') {
    if (s.ext !== 'https://m.sizhengxt.com') { s.ext = 'https://m.sizhengxt.com'; changed++; }
  }
  if (k === 'ge_tengxun' && Object.prototype.hasOwnProperty.call(s, 'ext')) {
    delete s.ext;
    changed++;
  }
  // 小丑原盘走通用 jar 里的真实 4KZhinan 类，避免 shim 依赖旧 d095 环境
  if (k === '小丑' && String(s.api || '') === 'csp_4KZhinan_shim_d095') {
    s.api = 'csp_4KZhinan';
    changed++;
  }
  // 韩剧TV 用本地 XBPQ 配置，主页改到当前可用的 rjtvv.com
  if (k === '韩剧' && String(s.name || '').includes('韩剧TV')) {
    const local = 'https://cfg.m2027.icu/gh/mytv2026/ysc-config/main/pkg/xbpq/hanjutv.json';
    if (s.ext !== local) { s.ext = local; changed++; }
  }
  // 全站统一走顶层通用 jar，不再给“配置｜中心”单独挂旧 d095
  if (k === 'config' && Object.prototype.hasOwnProperty.call(s, 'jar')) {
    delete s.jar;
    changed++;
  }
  // 「MTV」以及4个主流B站保留 Guard 接口（用户指定，需要登录态/默认收藏夹）
  if (/^(bili_new_(ys|hj|xq|gq)|MTV)$/.test(k)) {
    // 用户已回滚到 csp_Bili 直连版，同步任务不要再强行改回 Guard
    if (String(s.api || '').startsWith('csp_Bili')) continue;
    const want = k === 'bili_new_ys' ? 'csp_BiliYsGuard' : 'csp_BiliGuard';
    if (s.api !== want) { s.api = want; changed++; }
    if (Object.prototype.hasOwnProperty.call(s, 'jar')) { delete s.jar; changed++; }
    continue;
  }
  if (keepBiliDirect) {
    if (s.api !== 'csp_Bili') { s.api = 'csp_Bili'; changed++; }
    if (Object.prototype.hasOwnProperty.call(s, 'jar')) { delete s.jar; changed++; }
    continue;
  }
  // 哔哩分类统一走通用 jar 内的真实 Bili / BiliYS 类，避免 Guard 壳在部分设备加载空白
  if (String(s.api || '') === 'csp_BiliGuard') {
    s.api = 'csp_Bili';
    delete s.jar;
    changed++;
  } else if (String(s.api || '') === 'csp_BiliYsGuard') {
    s.api = 'csp_BiliYS';
    delete s.jar;
    changed++;
  }
}

if (changed || appended) {
  // 站点目录里那个带日期的站名，跟着上游变化一起走，别停在旧日子
  const day = stamp.slice(0, 10).replace(/-/g, '');
  for (const s of cfg.sites) {
    if (/更新日期/.test(String(s.name || ''))) s.name = '🧩🐮【更新日期:' + day + '】🐮';
  }
  writeFileSync('doubao.json', JSON.stringify(cfg));
  console.log(`缝合完成：更新字段 ${changed} 处，新增站点 ${appended} 个，现共 ${cfg.sites.length} 站`);
} else {
  writeFileSync('doubao.json', JSON.stringify(cfg));
  console.log(`上游无变化，保持 ${cfg.sites.length} 站不变，已刷新 updateTime/version`);
}
