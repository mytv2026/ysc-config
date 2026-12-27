// 自动站源自愈：失效自动换到验证可用的备用源，原源恢复后自动换回。
// 加固策略：没有可用备用源时保持原样等待恢复，不自动下架，避免配置版本和站点列表反复跳动。
// 用法：
//   node site-autoheal.mjs            只检查并打印计划，不改文件
//   node site-autoheal.mjs --apply    应用换源/恢复并写入记录（不再自动下架）
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const CFG = 'doubao.json';
const BACKUPS = 'site_backups.json';
const STATE = 'site_autoheal.json';
const APPLY = process.argv.includes('--apply');
const CONC = 8;
const TIMEOUT = 9000;
const FAIL_TRIES = 3;
const RESTORE_OK = 2;
const BACKUP_OK = 2;
const PENDING_RUNS = 2;
const MAX_MASS_FAIL = 8; // 同一轮太多站同时失败，先判定为检测侧网络异常，不批量改配置

const UAS = [
  'okhttp/5.4.0',
  'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36'
];

const JUNK_HOSTS = [
  '127.0.0.1', 'localhost', 'w3.org', 'github.com', 'raw.githubusercontent.com',
  'cdn.jsdelivr.net', 'jsdelivr.net', 'm2027.icu', 'example.com', 'google.com',
  'baidu.com', 'w3schools.com', 'polyfill.io'
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function clone(v) {
  return JSON.parse(JSON.stringify(v));
}

function sameSiteConfig(a, b) {
  const fields = ['api', 'type', 'ext', 'jar', 'playUrl'];
  return fields.every((f) => JSON.stringify(a?.[f] ?? null) === JSON.stringify(b?.[f] ?? null));
}

async function fetchText(url, { timeout = TIMEOUT, ua = UAS[0], maxBytes = 600000 } = {}) {
  const ac = new AbortController();
  const tm = setTimeout(() => ac.abort(), timeout);
  try {
    const r = await fetch(url, {
      redirect: 'follow',
      signal: ac.signal,
      headers: {
        'User-Agent': ua,
        'Accept': '*/*',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.6'
      }
    });
    const ct = String(r.headers.get('content-type') || '');
    const buf = await r.arrayBuffer();
    let text = '';
    try {
      text = new TextDecoder('utf-8').decode(buf.slice(0, maxBytes));
    } catch (e) {
      text = '';
    }
    return { ok: r.status >= 200 && r.status < 400, status: r.status, size: buf.byteLength, ct, text, url: r.url || url };
  } catch (e) {
    return { ok: false, status: 0, size: 0, ct: '', text: '', err: (e && e.name === 'TimeoutError') ? 'timeout' : String((e && e.message) || e).slice(0, 80), url };
  } finally {
    clearTimeout(tm);
  }
}

function cleanUrl(u) {
  let s = String(u || '').trim().replace(/[)'"\]，,;]+$/g, '');
  if (!/^https?:\/\//i.test(s)) return '';
  try {
    const x = new URL(s);
    if (!x.hostname) return '';
    if (JUNK_HOSTS.some((h) => x.hostname === h || x.hostname.endsWith('.' + h))) return '';
    if (/\.(jpg|jpeg|png|gif|webp|css|woff2?|ico|svg)(\?|$)/i.test(x.pathname)) return '';
    if (x.pathname.includes('{') || x.pathname.includes('}') || x.pathname.includes('...')) {
      return x.origin + '/';
    }
    return x.href;
  } catch (e) {
    return '';
  }
}

function extractUrlsFromText(txt) {
  const out = [];
  const re = /https?:\/\/[^\s"'<>\\]+/gi;
  let m;
  while ((m = re.exec(String(txt || '')))) {
    const u = cleanUrl(m[0]);
    if (u && !out.includes(u)) out.push(u);
    if (out.length >= 6) break;
  }
  return out;
}

function extractTargetsFromScript(src) {
  const strict = [];
  const loose = [];
  const lines = String(src || '').split(/\r?\n/);
  for (const line of lines) {
    if (/^\s*#/.test(line)) continue;
    let m = line.match(/^\s*(?:self\.)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*["'](https?:\/\/[^"']+)["']/);
    if (!m) continue;
    const name = m[1];
    const u = cleanUrl(m[2]);
    if (!u) continue;
    if (/^(?:host|base|base_url|xurl|site_url|default_site|api_base|api_url|domain)$/i.test(name) || /(?:host|base|domain|site)/i.test(name)) {
      if (!strict.includes(u)) strict.push(u);
    } else if (/(?:url|api|config|path)/i.test(name)) {
      if (!loose.includes(u)) loose.push(u);
    }
    if (strict.length >= 4) break;
  }
  let picks = strict.length ? strict : loose.length ? loose : extractUrlsFromText(src);
  if (!picks.length) picks = extractUrlsFromText(src);
  // 优先保留配置型 URL（.json/.txt），否则保留前几个不同来源
  const out = [];
  for (const u of picks) {
    let x = u;
    try {
      const p = new URL(u);
      const low = p.pathname.toLowerCase();
      if (!low.endsWith('.json') && !low.endsWith('.txt')) x = p.origin + '/';
    } catch (e) {}
    if (!out.includes(x)) out.push(x);
    if (out.length >= 4) break;
  }
  return out;
}

async function pageProbe(url) {
  let last = { ok: false, reason: 'fetch_failed' };
  let sawSoft = null;
  for (const ua of UAS) {
    const t0 = Date.now();
    const r = await fetchText(url, { ua, maxBytes: 120000 });
    if (r.ok && r.status === 200) {
      return { ok: true, kind: 'page', status: r.status, ms: Date.now() - t0, detail: url.slice(0, 100) };
    }
    if ([401, 403, 404, 405, 429].includes(r.status)) {
      sawSoft = { ok: null, reason: `HTTP ${r.status}（风控或接口路径，无法确认失效）`, detail: url.slice(0, 100) };
      continue;
    }
    if (r.status >= 500 && r.status < 600) {
      last = { ok: false, reason: `HTTP ${r.status} / ${r.size}B`, detail: url.slice(0, 100) };
    } else if (r.status > 0) {
      sawSoft = { ok: null, reason: `HTTP ${r.status}`, detail: url.slice(0, 100) };
    } else {
      // 检测节点（尤其境外 GitHub 节点）可能连不上国内站，网络失败不直接判死
      sawSoft = { ok: null, reason: `网络不可达/超时：${r.err || 'fetch_failed'}`, detail: url.slice(0, 100) };
    }
  }
  return sawSoft || last;
}

async function configUrlProbe(url) {
  let last = null;
  let sawSoft = null;
  for (const ua of UAS) {
    const r = await fetchText(url, { ua, maxBytes: 200000 });
    if (r.ok && r.status === 200 && r.size >= 1) {
      const low = url.split('?')[0].toLowerCase();
      const looksJson = low.endsWith('.json') || /^\s*[{[]/.test(r.text);
      if (looksJson && low.endsWith('.json')) {
        try {
          JSON.parse(r.text);
          return { ok: true, kind: 'config', status: r.status, detail: url.slice(0, 100) };
        } catch (e) {
          last = { ok: false, reason: 'JSON 解析失败', detail: url.slice(0, 100) };
          continue;
        }
      }
      return { ok: true, kind: 'config', status: r.status, detail: url.slice(0, 100) };
    }
    if ([401, 403, 404, 405, 429].includes(r.status)) {
      sawSoft = { ok: null, reason: `HTTP ${r.status}`, detail: url.slice(0, 100) };
    } else if (r.status > 0) {
      last = { ok: false, reason: 'HTTP ' + r.status, detail: url.slice(0, 100) };
    } else {
      sawSoft = { ok: null, reason: `网络不可达/超时：${r.err || 'fetch_failed'}`, detail: url.slice(0, 100) };
    }
  }
  return sawSoft || last || { ok: null, reason: '网络不可达/超时' };
}

async function apiProbe(api) {
  let target = api;
  try {
    const u = new URL(api);
    if (!u.searchParams.has('ac')) u.searchParams.set('ac', 'videolist');
    if (!u.searchParams.has('pg')) u.searchParams.set('pg', '1');
    target = u.href;
  } catch (e) {}
  let lastFalse = null;
  let sawSoft = null;
  for (const ua of UAS) {
    const r = await fetchText(target, { ua, maxBytes: 200000 });
    const good = r.ok && r.status === 200 && r.text.length >= 30 && /"(?:vod_id|vod_name)"|"list"\s*:\s*\[|vod_id/.test(r.text);
    if (good) return { ok: true, kind: 'api', status: r.status, detail: api.slice(0, 100) };
    if (r.status === 200) {
      if (/<html|<!doctype/i.test(r.text) || r.text.length < 30) {
        sawSoft = { ok: null, reason: `返回页面而非接口数据（可能节点被拦） HTTP ${r.status} / ${r.size}B`, detail: api.slice(0, 100) };
      } else {
        lastFalse = { ok: false, reason: `接口无有效数据 HTTP ${r.status} / ${r.size}B`, detail: api.slice(0, 100) };
      }
      break;
    }
    if (r.status >= 500 && r.status < 600) {
      lastFalse = { ok: false, reason: `接口 HTTP ${r.status} / ${r.size}B`, detail: api.slice(0, 100) };
    } else if (r.status > 0) {
      sawSoft = { ok: null, reason: `接口 HTTP ${r.status}（风控或网络限制，不判失效）`, detail: api.slice(0, 100) };
    } else {
      sawSoft = { ok: null, reason: `网络不可达/超时：${r.err || 'fetch_failed'}`, detail: api.slice(0, 100) };
    }
  }
  return sawSoft || lastFalse || { ok: null, reason: '接口不可判定' };
}

function collectExtUrls(ext) {
  const out = [];
  const add = (u) => {
    const c = cleanUrl(u);
    if (c && !out.includes(c)) out.push(c);
  };
  const walk = (v) => {
    if (typeof v === 'string') {
      const re = /https?:\/\/[^\s"'<>，,]+/gi;
      let m;
      while ((m = re.exec(v))) add(m[0]);
    } else if (Array.isArray(v)) {
      for (const x of v) walk(x);
    } else if (v && typeof v === 'object') {
      for (const [k, x] of Object.entries(v)) {
        if (/cookie/i.test(k)) continue;
        walk(x);
      }
    }
  };
  walk(ext);
  return out.slice(0, 5);
}

import { dirname, basename } from 'node:path';

async function scriptSource(apiUrl) {
  try {
    const u = new URL(apiUrl);
    const m = u.pathname.match(/\/py\/([^/?#]+\.py)$/i);
    if (m && u.hostname === 'cfg.m2027.icu') {
      const p = 'py/' + m[1];
      if (existsSync(p)) return { text: readFileSync(p, 'utf8'), local: p };
    }
  } catch (e) {}
  const r = await fetchText(apiUrl, { maxBytes: 600000 });
  if (!r.ok || r.status !== 200 || r.size < 80) return { error: r.status ? `HTTP ${r.status}` : (r.err || 'fetch_failed'), status: r.status };
  return { text: r.text, remote: true, size: r.size };
}

async function probeSite(site) {
  const api = String(site?.api || '').trim();
  if (!api) return { ok: null, reason: '无 api' };

  if (!/^https?:\/\//i.test(api)) {
    // csp 类：有外链时探外链；无外链则服务端无法验证 jar 内部播放，标记 unknown 不乱删
    const urls = collectExtUrls(site?.ext);
    if (!urls.length) return { ok: null, reason: 'jar/csp 无外链，服务端不可测' };
    let lastFalse = null;
    let sawNull = null;
    for (const u of urls.slice(0, 4)) {
      const low = u.split('?')[0].toLowerCase();
      const r = (low.endsWith('.json') || low.endsWith('.txt') || /jsdmirror/.test(low)) ? await configUrlProbe(u) : await pageProbe(u);
      if (r.ok === true) return { ok: true, kind: 'csp-ext', detail: r.detail };
      if (r.ok === null) sawNull = r; else lastFalse = r;
    }
    return sawNull || lastFalse || { ok: false, reason: '外链不可用' };
  }

  // 苹果CMS 采集接口：探实际列表内容
  if (/\/provide\/vod|\/api\.php\/app\//i.test(api)) {
    return await apiProbe(api);
  }

  // py/js 脚本源
  if (/\.(?:py|js)(?:$|[?#])/i.test(api) || /\/py\/[^/]+\.py/i.test(api)) {
    const src = await scriptSource(api);
    if (src.error) {
      if (src.status >= 500) return { ok: false, reason: '脚本拉取失败 ' + src.error, detail: api.slice(0, 100) };
      return { ok: null, reason: '脚本拉取不可确认 ' + src.error, detail: api.slice(0, 100) };
    }
    // 外部脚本拉取 200 即视为脚本源可达（内部实际解析较复杂，避免误判）
    if (src.remote) return { ok: true, kind: 'script', detail: api.slice(0, 100) };
    const targets = extractTargetsFromScript(src.text);
    if (!targets.length) return { ok: null, reason: '脚本内未提取到上游地址', detail: api.slice(0, 100) };
    let lastFalse = null;
    let sawNull = null;
    for (const t of targets.slice(0, 4)) {
      const low = t.split('?')[0].toLowerCase();
      const r = (low.endsWith('.json') || low.endsWith('.txt')) ? await configUrlProbe(t) : await pageProbe(t);
      if (r.ok === true) return { ok: true, kind: 'script-target', detail: t.slice(0, 100) };
      if (r.ok === null) sawNull = r; else lastFalse = r;
    }
    if (sawNull) return sawNull;
    return { ...(lastFalse || { ok: false, reason: '上游不可用' }), reason: '脚本上游不可用: ' + ((lastFalse && lastFalse.reason) || '') };
  }

  return await pageProbe(api);
}

async function probeRetry(site, tries = FAIL_TRIES) {
  let last = null;
  for (let i = 1; i <= tries; i++) {
    const r = await probeSite(site);
    if (r.ok === true) return { ...r, attempts: i };
    if (r.ok === null) return { ...r, attempts: i };
    last = r;
    if (i < tries) await sleep(1200);
  }
  return { ...last, ok: false, attempts: tries };
}

async function probeStable(site, okNeed = 2) {
  let last = null;
  let streak = 0;
  for (let i = 1; i <= okNeed; i++) {
    const r = await probeSite(site);
    last = r;
    if (r.ok === true) {
      streak++;
      if (streak >= okNeed) return { ...r, ok: true, attempts: i };
      await sleep(900);
    } else if (r.ok === false) {
      return { ...r, ok: false, attempts: i };
    } else {
      return { ...r, ok: null, attempts: i };
    }
  }
  return { ...(last || {}), ok: false, attempts: okNeed };
}

function findSite(cfg, key) {
  return cfg.sites.find((s) => s && s.key === key);
}

function anchorsOf(cfg, idx) {
  return {
    index: idx,
    prevKey: idx > 0 ? (cfg.sites[idx - 1]?.key || '') : '',
    nextKey: idx + 1 < cfg.sites.length ? (cfg.sites[idx + 1]?.key || '') : ''
  };
}

function applyBackupToSite(site, backup) {
  for (const f of ['api', 'ext', 'playUrl', 'jar', 'type']) {
    if (Object.prototype.hasOwnProperty.call(backup, f) && backup[f] !== undefined && backup[f] !== '') {
      site[f] = clone(backup[f]);
    } else if (f === 'ext' || f === 'playUrl') {
      delete site[f];
    } else if (f === 'type') {
      // 保留原类型
    } else if (f === 'jar') {
      // 候选配置没单独写 jar 时沿用主线当前 jar
    }
  }
}

function restoreRemovedSite(cfg, key, st) {
  if (findSite(cfg, key)) return;
  let idx = -1;
  if (st.prevKey) {
    const p = cfg.sites.findIndex((s) => s && s.key === st.prevKey);
    if (p >= 0) idx = p + 1;
  }
  if (idx < 0 && st.nextKey) {
    const n = cfg.sites.findIndex((s) => s && s.key === st.nextKey);
    if (n >= 0) idx = n;
  }
  if (idx < 0) idx = Math.max(0, Math.min(Number(st.index) || 0, cfg.sites.length));
  cfg.sites.splice(idx, 0, clone(st.original));
}

function stampCfg(cfg) {
  const d = new Date(Date.now() + 8 * 3600 * 1000);
  const s = d.toISOString().slice(0, 16).replace('T', ' ');
  cfg.updateTime = s + ' (北京时间)';
  cfg.version = 'auto' + s.replace(/[-: ]/g, '').slice(0, 12);
}

function pushEvent(state, ev) {
  state.events = state.events || [];
  state.events.push(ev);
  if (state.events.length > 120) state.events = state.events.slice(-120);
}

async function runPool(items, limit, fn) {
  const out = new Array(items.length);
  let i = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (i < items.length) {
      const idx = i++;
      out[idx] = await fn(items[idx], idx);
    }
  });
  await Promise.all(workers);
  return out;
}

async function main() {
  const cfg = JSON.parse(readFileSync(CFG, 'utf8'));
  const backups = JSON.parse(readFileSync(BACKUPS, 'utf8')).backups || {};
  const state = existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : { version: 1, updated: '', sites: {}, events: [] };
  if (!state.sites) state.sites = {};
  if (!state.events) state.events = [];
  if (!state.pending) state.pending = {};

  const keys = [];
  for (const s of cfg.sites) {
    if (s && s.key) keys.push(s.key);
  }
  // 已下架的也继续检查原站是否恢复
  for (const k of Object.keys(state.sites)) {
    if (!keys.includes(k)) keys.push(k);
  }

  const results = new Map();
  await runPool(keys, CONC, async (key) => {
    const st = state.sites[key];
    if (!st) {
      const site = findSite(cfg, key);
      if (!site) return;
      const r = await probeRetry(site, FAIL_TRIES);
      results.set(key, { mode: 'normal', r, site });
      return;
    }
    if (st.state === 'backup') {
      const origR = await probeStable(st.original, RESTORE_OK);
      if (origR.ok === true) {
        results.set(key, { mode: 'recover', r: origR });
        return;
      }
      const curSite = findSite(cfg, key);
      if (!curSite) {
        results.set(key, { mode: 'st-missing', st });
        return;
      }
      const curR = await probeRetry(curSite, FAIL_TRIES);
      results.set(key, { mode: 'backup', origR, curR, curSite, st });
      return;
    }
    if (st.state === 'removed') {
      const origR = await probeStable(st.original, RESTORE_OK);
      results.set(key, { mode: 'removed', origR, st });
    }
  });

  // 汇总所有初始失败（普通源 + 正在用备用但备用也挂的）
  const actions = [];
  let healthy = 0, unknown = 0, failedNormal = 0, activeChecks = 0;
  let pendingChanged = false;
  const tsNow = new Date().toISOString().replace('T', ' ').slice(0, 19);
  const notePending = (key, kind, reason) => {
    const p = state.pending[key];
    // 已超过确认阈值、但因为没有备用源而保持原样时，不再每5分钟改写状态文件
    if (p && p.kind === kind && (Number(p.count) || 0) >= PENDING_RUNS) {
      return Number(p.count) || PENDING_RUNS;
    }
    const count = p && p.kind === kind ? (Number(p.count) || 0) + 1 : 1;
    state.pending[key] = { kind, count, first: p && p.kind === kind ? (p.first || tsNow) : tsNow, last: tsNow, reason: reason || '' };
    pendingChanged = true;
    return count;
  };
  const clearPending = (key) => {
    if (state.pending[key]) { delete state.pending[key]; pendingChanged = true; }
  };

  for (const key of keys) {
    const x = results.get(key);
    if (!x) continue;
    if (x.mode === 'normal') {
      const site = x.site;
      if (x.r.ok === true) { healthy++; clearPending(key); continue; }
      if (x.r.ok === null) { unknown++; clearPending(key); continue; }
      failedNormal++;
      const cnt = notePending(key, 'original', x.r.reason);
      if (cnt < PENDING_RUNS) {
        console.log(`  待确认 ${key} ${cnt}/${PENDING_RUNS}：${x.r.reason || ''}`);
        continue;
      }
      // 连续两轮确认失效，尝试备用源
      let picked = null, pickedProbe = null;
      for (const cand of (backups[key] || [])) {
        if (!cand || !cand.api || sameSiteConfig(site, cand)) continue;
        const br = await probeStable(cand, BACKUP_OK);
        if (br.ok === true) { picked = cand; pickedProbe = br; break; }
      }
      if (picked) actions.push({ type: 'swap', key, site, backup: picked, why: x.r.reason || '原源失败', probe: pickedProbe });
      else console.log(`  保持原站 ${key}：无可用备用源，暂不自动下架，等待恢复`);
    } else if (x.mode === 'recover') {
      activeChecks++;
      clearPending(key);
      actions.push({ type: 'restore', key, from: 'backup', why: '原源已恢复' });
    } else if (x.mode === 'backup') {
      activeChecks++;
      if (x.origR.ok === true) {
        clearPending(key);
        actions.push({ type: 'restore', key, from: 'backup', why: '原源已恢复' });
      } else if (x.curR.ok === false) {
        failedNormal++;
        const cnt = notePending(key, 'backup', x.curR.reason);
        if (cnt < PENDING_RUNS) {
          console.log(`  备用待确认 ${key} ${cnt}/${PENDING_RUNS}：${x.curR.reason || ''}`);
          continue;
        }
        let picked = null, pickedProbe = null;
        for (const cand of (backups[key] || [])) {
          if (!cand || !cand.api || sameSiteConfig(x.curSite, cand)) continue;
          const br = await probeStable(cand, BACKUP_OK);
          if (br.ok === true) { picked = cand; pickedProbe = br; break; }
        }
        if (picked) actions.push({ type: 'swap2', key, backup: picked, why: '备用源也失效: ' + (x.curR.reason || '') });
        else console.log(`  保持备用 ${key}：原源和备用源都不可用，暂不自动下架，等待恢复`);
      } else if (x.curR.ok === null) {
        unknown++;
      } else {
        healthy++;
        clearPending(key);
      }
    } else if (x.mode === 'removed') {
      activeChecks++;
      if (x.origR.ok === true) {
        clearPending(key);
        actions.push({ type: 'restore', key, from: 'removed', why: '原源已恢复' });
      }
    } else if (x.mode === 'st-missing') {
      // 状态与配置不一致：若配置里确实没了，尝试按记录恢复/重建
      actions.push({ type: 'repair-missing', key });
    }
  }

  console.log(`巡检 ${keys.length} 个站：正常 ${healthy}，不可验证 ${unknown}，失效原源 ${failedNormal}，待处理 ${actions.length}（${APPLY ? '应用模式' : '预演模式'}）`);
  for (const [key, x] of results) {
    if (x.mode === 'normal' && x.r.ok === false) console.log(`  失效 ${key}：${x.r.reason || ''}`);
    if (x.mode === 'backup' && x.curR && x.curR.ok === false) console.log(`  备用失效 ${key}：${x.curR.reason || ''}`);
  }
  for (const a of actions) console.log(`  计划 ${a.type} ${a.key}${a.why ? ' — ' + a.why : ''}`);

  // 防大面积误判：一轮超过阈值直接不动配置
  if (failedNormal > MAX_MASS_FAIL) {
    console.log(`本轮有 ${failedNormal} 个源同时失败（超过 ${MAX_MASS_FAIL}），疑似检测网络异常，本轮不改配置。`);
    return;
  }

  if (!APPLY) {
    if (!actions.length) console.log('没有达到确认次数的站源，预演未改文件。');
    else console.log('预演完成，未改文件。加 --apply 才会应用。');
    return;
  }

  let cfgChanged = false;
  let stateChanged = pendingChanged;
  const ts = new Date().toISOString().replace('T', ' ').slice(0, 19);
  const event = (key, action, extra) => pushEvent(state, { ts, key, action, ...extra });

  for (const a of actions) {
    const key = a.key;
    const st = state.sites[key];
    const site = findSite(cfg, key);
    if (a.type === 'swap') {
      if (!site) continue;
      delete state.pending[key];
      const idx = cfg.sites.findIndex((s) => s && s.key === key);
      state.sites[key] = {
        state: 'backup',
        since: ts,
        original: clone(site),
        ...anchorsOf(cfg, idx),
        activeBackup: clone(a.backup),
        lastReason: a.why || '',
        lastProbe: a.probe || null
      };
      applyBackupToSite(site, a.backup);
      cfgChanged = true; stateChanged = true;
      event(key, 'swap', { name: site.name || key, to: String(a.backup.api || '').slice(0, 120), reason: a.why || '' });
      console.log(`已换源 ${key} ← ${String(a.backup.api || '').slice(0, 80)}`);
    } else if (a.type === 'remove') {
      if (!site) continue;
      delete state.pending[key];
      const idx = cfg.sites.findIndex((s) => s && s.key === key);
      state.sites[key] = {
        state: 'removed',
        since: ts,
        original: clone(site),
        ...anchorsOf(cfg, idx),
        activeBackup: null,
        lastReason: a.why || ''
      };
      cfg.sites.splice(idx, 1);
      cfgChanged = true; stateChanged = true;
      event(key, 'remove', { name: site.name || key, reason: a.why || '' });
      console.log(`已暂下架 ${key}（无可用备用源）`);
    } else if (a.type === 'swap2') {
      if (!site || !st) continue;
      delete state.pending[key];
      st.activeBackup = clone(a.backup);
      st.since = ts;
      st.lastReason = a.why || '';
      applyBackupToSite(site, a.backup);
      cfgChanged = true; stateChanged = true;
      event(key, 'swap', { name: site.name || key, to: String(a.backup.api || '').slice(0, 120), reason: a.why || '' });
      console.log(`已切下一备用源 ${key} ← ${String(a.backup.api || '').slice(0, 80)}`);
    } else if (a.type === 'remove2') {
      if (!site || !st) continue;
      delete state.pending[key];
      const idx = cfg.sites.findIndex((s) => s && s.key === key);
      if (idx >= 0) {
        const anchors = anchorsOf(cfg, idx);
        st.index = anchors.index; st.prevKey = anchors.prevKey; st.nextKey = anchors.nextKey;
        cfg.sites.splice(idx, 1);
        st.state = 'removed';
        st.since = ts;
        st.lastReason = a.why || '';
        st.activeBackup = null;
        cfgChanged = true; stateChanged = true;
        event(key, 'remove', { name: site.name || key, reason: a.why || '' });
        console.log(`已暂下架 ${key}（备用源也失效）`);
      }
    } else if (a.type === 'restore') {
      if (!st) continue;
      delete state.pending[key];
      const name = st.original?.name || key;
      if (a.from === 'backup') {
        if (site) {
          const idx = cfg.sites.findIndex((s) => s && s.key === key);
          cfg.sites[idx] = clone(st.original);
        } else {
          restoreRemovedSite(cfg, key, st);
        }
      } else {
        restoreRemovedSite(cfg, key, st);
      }
      delete state.sites[key];
      cfgChanged = true; stateChanged = true;
      event(key, 'restore', { name, reason: a.why || '原源恢复' });
      console.log(`已恢复原源 ${key}`);
    } else if (a.type === 'repair-missing') {
      if (!st) continue;
      if (st.state === 'backup' && !site) {
        restoreRemovedSite(cfg, key, st);
        delete state.sites[key];
        cfgChanged = true; stateChanged = true;
      } else if (st.state === 'backup' && site) {
        // 正常，无需处理
      }
    }
  }

  if (cfgChanged) {
    stampCfg(cfg);
    writeFileSync(CFG, JSON.stringify(cfg, null, 2) + '\n');
  }
  if (stateChanged) {
    let active = 0;
    for (const v of Object.values(state.sites)) if (v && v.state && v.state !== 'original') active++;
    state.updated = ts;
    state.active = active;
    writeFileSync(STATE, JSON.stringify(state, null, 2) + '\n');
  }
  console.log(`完成：配置${cfgChanged ? '已更新' : '未变'}，状态${stateChanged ? '已记录' : '未变'}`);
  if (!actions.length && stateChanged) { /* 仅记录待确认次数，不改配置 */ }
}

main().catch((e) => {
  console.error('site-autoheal error:', e && e.stack || e);
  process.exit(1);
});