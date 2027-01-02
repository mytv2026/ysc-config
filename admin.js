// 多仓管理台 · 新版后台（整页沿用老后台界面）
// 源码仓库：mytv2026/ysc-admin
// 数据：D1(cards/bans/logs/rl/ai/meta/adm)、KV(CFGLOG)

import OLDU from './oldui.js';

const REMOTE = 'https://raw.githubusercontent.com/mytv2026/ysc-config/main/doubao.json';
const YEAR = 31536000;
const LOGIN_MAX_FAILS = 6;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_LOCK_MS = 15 * 60 * 1000;
const loginFails = new Map();
const enc = new TextEncoder();

async function dispatchAutoheal(env) {
  if (!env || !env.GH_TOKEN) return false;
  try {
    const r = await fetch('https://api.github.com/repos/mytv2026/ysc-config/actions/workflows/site-autoheal.yml/dispatches', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + env.GH_TOKEN,
        'Accept': 'application/vnd.github+json',
        'User-Agent': 'ysc-admin',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ref: 'main' }),
      signal: AbortSignal.timeout(15000)
    });
    return r.ok;
  } catch (e) { return false; }
}

function parseCookie(req) {
  const c = req.headers.get('cookie') || '';
  const m = c.match(/(?:^|; )ak=([^;]+)/);
  if (!m) return '';
  try { return decodeURIComponent(m[1]); } catch (e) { return ''; }
}

function b64url(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function b64urlBytes(s) {
  s = String(s || '').replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const raw = atob(s);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}
function adminToday() {
  return new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(5, 10).replace('-', '');
}
async function hmacKey(secret) {
  return crypto.subtle.importKey('raw', enc.encode(String(secret)), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}
export async function adminKeyEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || !a || !b) return false;
  const ah = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(a)));
  const bh = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(b)));
  let diff = ah.length ^ bh.length;
  for (let i = 0; i < ah.length; i++) diff |= ah[i] ^ bh[i];
  return diff === 0;
}
async function makeSession(secret) {
  const exp = Date.now() + YEAR * 1000;
  const msg = 'v1.' + exp;
  const sig = await crypto.subtle.sign('HMAC', await hmacKey(secret), enc.encode(msg));
  return msg + '.' + b64url(new Uint8Array(sig));
}
export async function adminVerifySession(secret, token) {
  if (!secret || !token) return false;
  const m = /^v1\.(\d{10,16})\.([A-Za-z0-9_-]{20,100})$/.exec(String(token));
  if (!m) return false;
  const exp = Number(m[1]);
  const now = Date.now();
  if (!Number.isSafeInteger(exp) || exp <= now || exp > now + (YEAR + 86400) * 1000) return false;
  try {
    const key = await hmacKey(secret);
    return await crypto.subtle.verify('HMAC', key, b64urlBytes(m[2]), enc.encode('v1.' + m[1]));
  } catch (e) { return false; }
}
export async function adminAuthOk(request, env) {
  const secret = String((env && env.ADMIN_SECRET) || '');
  if (!secret) return false;
  const token = parseCookie(request);
  if (token && await adminVerifySession(secret, token)) return true;
  const hk = request.headers.get('x-admin-key') || '';
  if (hk && (await adminKeyEqual(hk, secret) || await adminKeyEqual(hk, secret + adminToday()))) return true;
  return false;
}
export function adminSameOrigin(request, url) {
  const site = request.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin' && site !== 'none') return false;
  const origin = request.headers.get('origin');
  if (origin && origin !== url.origin) return false;
  const ref = request.headers.get('referer');
  if (ref) {
    try { if (new URL(ref).origin !== url.origin) return false; } catch (e) { return false; }
  }
  return true;
}
function clientIp(request) {
  return (request.headers.get('cf-connecting-ip') || 'unknown').trim() || 'unknown';
}
function loginLockSeconds(ip) {
  const e = loginFails.get(ip);
  if (!e) return 0;
  const now = Date.now();
  if (e.until && e.until > now) return Math.ceil((e.until - now) / 1000);
  if (e.until || now - e.first > LOGIN_WINDOW_MS) loginFails.delete(ip);
  return 0;
}
function loginFailAdd(ip) {
  const now = Date.now();
  let e = loginFails.get(ip);
  if (!e || e.until || now - e.first > LOGIN_WINDOW_MS) e = { n: 0, first: now, until: 0 };
  e.n += 1;
  if (e.n >= LOGIN_MAX_FAILS) e.until = now + LOGIN_LOCK_MS;
  loginFails.set(ip, e);
  if (loginFails.size > 500) {
    for (const [k, v] of loginFails) {
      if ((v.until && v.until <= now) || (!v.until && now - v.first > LOGIN_WINDOW_MS)) loginFails.delete(k);
    }
    if (loginFails.size > 1000) loginFails.clear();
  }
  return e;
}

function adminCstNow() {
  return new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 19).replace('T', ' ');
}
async function adminLog(env, request, type, detail) {
  try {
    if (!env || !env.DB) return;
    const ip = String(request.headers.get('cf-connecting-ip') || '').trim();
    const ua = String(request.headers.get('user-agent') || '').slice(0, 200);
    await env.DB.prepare('INSERT INTO logs(t,ip,ua,type,detail,at) VALUES(?,?,?,?,?,?)')
      .bind(adminCstNow(), ip, ua, type, String(detail || '').slice(0, 200), Date.now()).run();
  } catch (e) {}
}

function loginPage(msg) {
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>多仓管理台 · 登录</title>
<style>
:root{--bg:#02171c;--card:#06252c;--line:#0d4149;--text:#e3fbff;--dim:#8fc8d2;--cyan:#00e5f0}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 500px at 50% -10%,#06323a,#02171c 60%);color:var(--text);font:15px/1.6 -apple-system,"PingFang SC","Microsoft YaHei",sans-serif;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px}
.box{width:100%;max-width:360px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:22px}
.brand{display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:12px}
.brand img{width:34px;height:34px;border-radius:9px}
.brand span{font-size:16px;font-weight:600}
h1{font-size:17px;margin:0 0 4px;text-align:center}
.hint{color:var(--dim);font-size:12px;margin:6px 0 12px}
input{width:100%;background:#03202a;border:1px solid #14545f;color:var(--text);border-radius:9px;padding:11px 12px;font-size:15px;outline:none}
input:focus{border-color:var(--cyan)}
button{width:100%;margin-top:12px;background:var(--cyan);color:#002b2f;border:0;border-radius:9px;padding:11px;font-size:15px;font-weight:600}
</style></head><body><div class="box">
<div class="brand"><img src="/logo.png" alt="logo"><span>多仓管理台</span></div>
<h1>后台登录</h1>
<p class="hint">后台密钥（可带当天月日四位），登录一次一年免输</p>
<form method="post" action="/admin/login"><input name="key" type="password" placeholder="后台密钥" autofocus>
<button type="submit">进入后台</button>
<p class="hint" style="color:#ff9a9a">${msg || ''}</p></form></div></body></html>`;
}

async function cards(env) {
  const r = await env.DB.prepare('SELECT code,data,created FROM cards').all();
  return (r.results || []).map((x) => {
    try { return JSON.parse(x.data); } catch (e) { return { code: x.code, note: '', on: true, created: x.created, days: 0, exp: 0, uses: 0 }; }
  }).sort((a, b) => (b.created || 0) - (a.created || 0));
}

async function save(env, card) {
  await env.DB.prepare('UPDATE cards SET data = ? WHERE code = ?').bind(JSON.stringify(card), card.code).run();
}

let _cfgCache = { t: 0, d: null };
async function cfg() {
  if (_cfgCache.d && Date.now() - _cfgCache.t < 300000) return _cfgCache.d;
  try {
    const d = JSON.parse(await (await fetch(REMOTE)).text());
    _cfgCache = { t: Date.now(), d };
    return d;
  } catch (e) {
    return _cfgCache.d || { sites: [], lives: [] };
  }
}

async function stampNameDates(env, sites) {
  try {
    const on = await metaGet(env, 'site_date_on', '1');
    if (on === '0') return sites;
    const dates = JSON.parse(await metaGet(env, 'site_dates', '{}'));
    for (const s of sites) {
      if (!s || !s.name) continue;
      if (/\s[·・]\s(\d{2}-\d{2}|内置|外部)$/.test(s.name)) continue;
      const blob = [s.api, s.ext, s.jar].join(' ');
      let f = null;
      const m1 = blob.match(/\/py\/([A-Za-z0-9_.\-]+\.py)/);
      if (m1) f = 'py/' + m1[1];
      else { const m2 = blob.match(/main\/((?:pkg|js)\/[A-Za-z0-9_.\-]+\.(?:py|js|json|m3u))/); if (m2) f = m2[1]; }
      const dt = f && dates[f];
      if (dt) { s.name = s.name + ' · ' + dt.slice(5); continue; }
      const m3 = blob.match(/(?:^|[^0-9])(20[2-3][0-9])(0[1-9]|1[0-2])([0-2][0-9])/);
      if (m3) { s.name = s.name + ' · ' + m3[2] + '-' + m3[3]; continue; }
      if (String(s.api || '').indexOf('csp_') === 0) { s.name = s.name + ' · 内置'; continue; }
      if (String(s.api || '').indexOf('http') === 0) { s.name = s.name + ' · 外部'; }
    }
  } catch (e) {}
  return sites;
}

function groupCatalogSites(sites) {
  if (!Array.isArray(sites)) return sites;
  const isLamp = (s) => s && s.name && String(s.name).indexOf('💡') >= 0;
  const isScan = (s) => s && s.name && String(s.name).indexOf('💡') < 0 && String(s.name).indexOf('免扫') >= 0;
  const lamps = sites.filter(isLamp);
  const scans = sites.filter(isScan);
  if (!lamps.length && !scans.length) return sites;
  const out = [];
  let placed = false;
  for (const s of sites) {
    if (isLamp(s) || isScan(s)) {
      if (!placed) { out.push(...lamps, ...scans); placed = true; }
      continue;
    }
    out.push(s);
  }
  return out;
}

async function sitesMerged(env) {
  const d = await cfg();
  let sites = Array.isArray(d.sites) ? d.sites.slice() : [];
  try {
    const ex = JSON.parse(await metaGet(env, 'extra_sites', '[]'));
    if (Array.isArray(ex)) {
      for (let i = ex.length - 1; i >= 0; i--) {
        const it = ex[i];
        if (!it || !it.key) continue;
        if (it.__del) { sites = sites.filter((x) => x && x.key !== it.key); continue; }
        const idx = sites.findIndex((x) => x && x.key === it.key);
        if (idx >= 0) sites[idx] = Object.assign({}, sites[idx], it);
        else sites.unshift(it);
      }
    }
  } catch (e) {}
  try {
    const ord = JSON.parse(await metaGet(env, 'site_order', '[]'));
    if (Array.isArray(ord) && ord.length) {
      const map = {};
      for (const s of sites) if (s && s.key) map[s.key] = s;
      const out = [];
      const used = {};
      for (const k of ord) { const s = map[k]; if (s && !used[k]) { out.push(s); used[k] = 1; } }
      for (const s of sites) if (!s || !s.key || !used[s.key]) out.push(s);
      sites = out;
    }
  } catch (e) {}
  return groupCatalogSites(sites);
}

async function metaGet(env, k, d) {
  try { const r = await env.DB.prepare('SELECT v FROM meta WHERE k = ?').bind(k).first(); return r ? r.v : d; } catch (e) { return d; }
}
async function metaSet(env, k, v) {
  try { await env.DB.prepare('INSERT INTO meta(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v = excluded.v').bind(k, String(v)).run(); } catch (e) {}
}

async function handleAdmin(request, env, ctx) {
    const url = new URL(request.url);
    const secret = String((env && env.ADMIN_SECRET) || '');
    const today = adminToday();

    if (url.pathname === '/admin/logout') {
      return new Response('', { status: 302, headers: { location: '/admin/login', 'set-cookie': 'ak=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0' } });
    }

    if (url.pathname === '/admin/login') {
      if (!secret) {
        return new Response(loginPage('后台密钥未配置，暂时无法登录'), { status: 503, headers: { 'content-type': 'text/html; charset=utf-8' } });
      }
      if (request.method === 'POST') {
        const ip = clientIp(request);
        const lock = loginLockSeconds(ip);
        let kvFails = 0;
        try { kvFails = parseInt((await env.CFGLOG.get('login_fail:' + ip)) || '0', 10) || 0; } catch (e) {}
        const lockSec = lock || (kvFails >= 8 ? 900 : 0);
        if (lockSec) {
          await adminLog(env, request, '后台登录', '失败次数过多，已限流');
          return new Response(loginPage('试错次数太多，请稍后再试'), { status: 429, headers: { 'content-type': 'text/html; charset=utf-8', 'retry-after': String(lockSec), 'cache-control': 'no-store' } });
        }
        let key = '';
        try { const form = await request.formData(); key = String(form.get('key') || '').trim(); } catch (e) { key = ''; }
        const ok = await adminKeyEqual(key, secret) || await adminKeyEqual(key, secret + today);
        if (!ok) {
          try { await env.CFGLOG.put('login_fail:' + ip, String(kvFails + 1), { expirationTtl: 900 }); } catch (e) {}
          await adminLog(env, request, '后台登录', '密钥错误');
          const st = loginFailAdd(ip);
          const locked = !!st.until || kvFails + 1 >= 8;
          const headers = { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' };
          if (locked) headers['retry-after'] = String(Math.ceil(LOGIN_LOCK_MS / 1000));
          return new Response(loginPage(locked ? '试错次数太多，请 15 分钟后再试' : '密钥不对，再试一次'), { status: locked ? 429 : 200, headers });
        }
        loginFails.delete(ip);
        try { await env.CFGLOG.delete('login_fail:' + ip); } catch (e) {}
        const token = await makeSession(secret);
        return new Response('', { status: 302, headers: { location: '/admin', 'set-cookie': `ak=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${YEAR}` } });
      }
      return new Response(loginPage(''), { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
    }

    if (url.pathname === '/admin' || url.pathname.startsWith('/admin/')) {
      if (!(await adminAuthOk(request, env))) {
        return new Response('', { status: 302, headers: { location: '/admin/login' } });
      }
      if (!adminSameOrigin(request, url)) {
        const rootNav = request.method === 'GET' && (url.pathname === '/admin' || url.pathname === '/admin/');
        if (!rootNav) return Response.json({ ok: false, err: 'forbidden' }, { status: 403 });
      }

      const p = url.pathname.replace('/admin', '') || '/';
      const q = url.searchParams;
      try {
        if (p === '/card/list') {
          const mode = await metaGet(env, 'mode', 'card');
          return Response.json({ mode, cards: (await cards(env)).filter((c) => !c.tv) });
        }
        if (p === '/tv/list') {
          return Response.json({ ok: true, cards: (await cards(env)).filter((c) => c.tv === true) });
        }
        if (p === '/tv/new') {
          const days = Math.min(36500, Math.max(0, parseInt(q.get('days') || '0', 10) || 0));
          const deviceCode = String(q.get('deviceCode') || q.get('note') || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16);
          if (!deviceCode) return Response.json({ ok: false, err: '请先输入电视上的设备码' });
          const note = deviceCode;
          const fc = String(q.get('code') || '').replace(/[^0-9]/g, '');
          const maxDev = 1;
          const all = await cards(env);
          const dup = all.find((x) => x.tv && (x.deviceCode === deviceCode || (Array.isArray(x.xwDevs) && x.xwDevs.some((d) => d && String(d.code || '').toUpperCase() === deviceCode))));
          if (dup) return Response.json({ ok: false, err: '设备码 ' + deviceCode + ' 已有电视卡密：' + dup.code });
          let code = fc.length === 6 ? fc : '';
          if (code) {
            if (all.some((x) => x.code === code)) return Response.json({ ok: false, err: '这个卡密已存在' });
          } else {
            let tries = 0;
            do { code = String(Math.floor(100000 + Math.random() * 900000)); tries++; } while (all.some((x) => x.code === code) && tries < 200);
            if (all.some((x) => x.code === code)) return Response.json({ ok: false, err: '生成失败，请重试' });
          }
          const ts = Date.now();
          const exp = days ? ts + days * 86400000 : 0;
          const card = { code, tv: true, days, note, deviceCode, on: true, created: ts, exp, uses: 0, lastAt: 0, maxDev, xwDevs: [] };
          await env.DB.prepare('INSERT INTO cards(code,data,created) VALUES(?,?,?)').bind(code, JSON.stringify(card), ts).run();
          return Response.json({ ok: true, codes: [code], cards: [card] });
        }
        if (p.startsWith('/tv/')) {
          const code = String(q.get('code') || '').toUpperCase();
          const all = await cards(env);
          const c = all.find((x) => x.code === code);
          if (!c || !c.tv) return Response.json({ ok: false, err: '电视卡密不存在' });
          if (p === '/tv/del') { await env.DB.prepare('DELETE FROM cards WHERE code = ?').bind(code).run(); return Response.json({ ok: true }); }
          if (p === '/tv/unbind' || p === '/tv/maxdev') return Response.json({ ok: false, err: '电视卡密绑定设备后不支持解绑或改设备数' });
          if (p === '/tv/days') {
            const rawDays = String(q.get('days') === null ? '' : q.get('days')).trim();
            if (!/^\d+$/.test(rawDays)) return Response.json({ ok: false, err: '请输入有效天数，0 为永久' });
            const days = Math.min(36500, parseInt(rawDays, 10));
            c.days = days;
            c.exp = days ? Date.now() + days * 86400000 : 0;
            await save(env, c);
            return Response.json({ ok: true, days: c.days, exp: c.exp });
          }
          if (p === '/tv/toggle') c.on = !c.on;
          if (p === '/tv/rename') c.note = String(q.get('note') || q.get('v') || '').slice(0, 40);
          if (p === '/tv/black') { c.ban = true; c.on = false; c.lockWhy = '手工禁卡'; }
          c.maxDev = 1;
          c.days = Math.max(0, parseInt(c.days || '0', 10) || 0);
          if (c.days) { if (!Number(c.exp)) c.exp = Date.now() + c.days * 86400000; }
          else c.exp = 0;
          await save(env, c);
          return Response.json({ ok: true, on: c.on, days: c.days, exp: c.exp });
        }
        if (p === '/cache/cfgclear') {
          if (!env.CFGLOG) return Response.json({ ok: false, err: 'no kv' }, { status: 500 });
          let deleted = 0;
          let scanned = 0;
          for (const prefix of ['cfg_gz11:', 'cfg_stale_gz11:', 'cfg_refresh_lock:']) {
            let cursor = undefined;
            do {
              const opts = { prefix };
              if (cursor) opts.cursor = cursor;
              const r = await env.CFGLOG.list(opts);
              const keys = (r && r.keys) || [];
              for (const k of keys) {
                await env.CFGLOG.delete(k.name);
                deleted++;
              }
              scanned += keys.length;
              cursor = r && r.list_complete ? null : (r && r.cursor);
            } while (cursor);
          }
          return Response.json({ ok: true, deleted, scanned });
        }
        if (p === '/cache/ghclear') {
          if (!env.CFGLOG) return Response.json({ ok: false, err: 'no kv' }, { status: 500 });
          let cursor = undefined;
          let deleted = 0;
          let scanned = 0;
          do {
            const opts = { prefix: '__ghcache' };
            if (cursor) opts.cursor = cursor;
            const r = await env.CFGLOG.list(opts);
            const keys = (r && r.keys) || [];
            for (const k of keys) {
              await env.CFGLOG.delete(k.name);
              deleted++;
            }
            scanned += keys.length;
            cursor = r && r.list_complete ? null : (r && r.cursor);
          } while (cursor);
          return Response.json({ ok: true, deleted, scanned });
        }
        if (p === '/card/new') {
          const A = 'ABCDEFGHJKLMNPQRSTUVWXY23456789';
          const g = (n) => Array.from({ length: n }, () => A[Math.floor(Math.random() * A.length)]).join('');
          const n = Math.min(200, Math.max(1, parseInt(q.get('n') || '1', 10) || 1));
          const days = Math.max(0, parseInt(q.get('days') || '0', 10) || 0);
          const note = String(q.get('note') || '').slice(0, 40);
          const forceCode = String(q.get('code') || '').toUpperCase().replace(/[^A-Z0-9-]/g, '');
          let maxDev = parseInt(q.get('maxdev') || '0', 10) || 0;
          if (!maxDev || maxDev < 1) maxDev = 4;
          if (maxDev > 99) maxDev = 99;
          const did = String(q.get('did') || '').slice(0, 40);
          const cname = String(q.get('cname') || '').slice(0, 40);
          const label = String(q.get('label') || '').slice(0, 40);
          const lockIp = q.get('lockip') !== '0';
          const filter = String(q.get('filter') || '').trim();
          const out = [];
          for (let i = 0; i < n; i++) {
            const code = forceCode || `HY-${g(4)}-${g(4)}-${g(4)}`;
            const ts = Date.now() + i;
            const card = { code, days, note, on: true, created: ts, exp: days ? ts + days * 86400000 : 0, uses: 0, lastAt: 0, lastIp: '', lastUa: '', bindIp: '', seen: [], blockIps: [], lockWhy: '' };
            card.maxDev = maxDev;
            if (lockIp) { card.lockIp = true; card.lockKey = ''; }
            if (did) card.did = did;
            if (cname) card.cfgName = cname;
            if (label) card.label = label;
            if (filter) card.siteFilter = filter.split(/[|,]/).map((x) => x.trim()).filter(Boolean).slice(0, 200);
            const exist = (await cards(env)).find((x) => x.code === code);
            if (exist) { out.push(code); continue; }
            await env.DB.prepare('INSERT INTO cards(code,data,created) VALUES(?,?,?)').bind(code, JSON.stringify(card), ts).run();
            out.push(code);
          }
          const list = [];
          for (const code of out) list.push((await cards(env)).find((x) => x.code === code));
          return Response.json({ ok: true, codes: out, cards: list.filter(Boolean) });
        }
        if (p.startsWith('/card/')) {
          const code = String(q.get('code') || '').toUpperCase();
          const c = (await cards(env)).find((x) => x.code === code);
          if (!c) return Response.json({ ok: false, err: 'card not found' });
          if (c.tv) return Response.json({ ok: false, err: '这是电视卡密，请到电视卡密页管理' });
          if (p === '/card/del') { await env.DB.prepare('DELETE FROM cards WHERE code = ?').bind(code).run(); return Response.json({ ok: true }); }
          if (p === '/card/toggle') c.on = !c.on;
          if (p === '/card/rename') c.note = String(q.get('note') || q.get('v') || '').slice(0, 40);
          if (p === '/card/black') { c.ban = true; c.on = false; c.lockWhy = '手工禁卡'; }
          if (p === '/card/unbind') { c.bindIp = ''; c.seen = []; c.ips = []; c.lockKey = ''; c.blockIps = []; c.lockWhy = ''; }
          if (p === '/card/did') c.did = String(q.get('did') || '').slice(0, 40);
          if (p === '/card/cname') c.cfgName = String(q.get('v') || q.get('cname') || '').slice(0, 40);
          if (p === '/card/label') c.label = String(q.get('v') || q.get('label') || '').slice(0, 40);
          if (p === '/card/filter') {
            const raw = String(q.get('v') || '').trim();
            c.siteFilter = raw ? raw.split(/[|,]/).map((x) => x.trim()).filter(Boolean).slice(0, 200) : [];
          }
          if (p === '/card/overrides') {
            const raw = String(q.get('v') || '').trim();
            if (!raw) c.siteOverrides = {};
            else {
              const ov = JSON.parse(raw);
              if (!ov || typeof ov !== 'object' || Array.isArray(ov)) throw new Error('bad overrides');
              c.siteOverrides = ov;
            }
          }
          if (p === '/card/dev') { c.dev = String(q.get('dev') || '').slice(0, 40); }
          if (p === '/card/days') {
            const n = Math.max(0, parseInt(q.get('days') || '0', 10) || 0);
            c.days = n;
            c.exp = n ? Date.now() + n * 86400000 : 0;
          }
          if (p === '/card/iplock') {
            const on = q.get('on') !== '0';
            c.lockIp = on;
            c.lockKey = '';
            c.blockIps = [];
            c.ips = [];
            if (on) { c.seen = []; c.bindIp = ''; c.lockWhy = ''; }
          }
          if (p === '/card/maxdev') {
            const n = parseInt(q.get('n') || '0', 10);
            c.maxDev = isNaN(n) || n < 1 ? 4 : Math.min(99, n);
            if (q.get('reset') === '1') {
              c.ips = [];
              const SK = [];
              c.seen = (Array.isArray(c.seen) ? c.seen : []).filter((x) => x && SK.indexOf(String(x.k)) < 0);
              if (q.get('hard') === '1' || /curl|wget|python|headless/i.test(String(c.lastUa || ''))) { c.lastIp = ''; c.lastUa = ''; }
              if (SK.some((x) => String(c.lastIp || '').indexOf(x) === 0)) { c.lastIp = ''; c.lastUa = ''; }
              if (SK.some((x) => String(c.bindIp || '').indexOf(x) === 0)) c.bindIp = '';
            }
          }
          await save(env, c);
          return Response.json({ ok: true, on: c.on });
        }

        if (p === '/banlist') {
          const rows = (await env.DB.prepare('SELECT ip,at FROM bans ORDER BY at DESC').all()).results || [];
          return Response.json({ ok: true, list: rows.map((x) => ({ ip: x.ip, at: x.at })) });
        }
        if (p === '/ban') {
          const ip = String(q.get('ip') || '').trim();
          if (!ip) { const rows = (await env.DB.prepare('SELECT ip,at FROM bans').all()).results || []; return Response.json({ ok: true, list: rows }); }
          await env.DB.prepare('INSERT INTO bans(ip,at) VALUES(?,?) ON CONFLICT(ip) DO UPDATE SET at = excluded.at').bind(ip, Date.now()).run();
          try { await env.CFGLOG.put('ban_ip:' + ip, '1'); } catch (e) {}
          return Response.json({ ok: true });
        }
        if (p === '/unban') {
          const ip = String(q.get('ip') || '').trim();
          await env.DB.prepare('DELETE FROM bans WHERE ip = ?').bind(ip).run();
          try { await env.CFGLOG.delete('ban_ip:' + ip); } catch (e) {}
          return Response.json({ ok: true });
        }

        if (p === '/report/list') {
          const rows = (await env.DB.prepare("SELECT v FROM meta WHERE k LIKE 'apkreport:%' ORDER BY k DESC LIMIT 120").all()).results || [];
          const list = [];
          for (const r of rows) { try { list.push(JSON.parse(r.v)); } catch (e) {} }
          let hb = null;
          try {
            const hrow = await env.DB.prepare("SELECT v FROM meta WHERE k LIKE 'apkhb:%' ORDER BY k DESC LIMIT 1").first();
            if (hrow) hb = JSON.parse(hrow.v);
          } catch (e) {}
          return Response.json({ ok: true, list, hb });
        }
        if (p === '/report/clear') {
          await env.DB.prepare("DELETE FROM meta WHERE k LIKE 'apkreport:%'").run();
          await env.DB.prepare("DELETE FROM meta WHERE k LIKE 'apkhb:%'").run();
          return Response.json({ ok: true });
        }
        if (p === '/logs') {
          const rows = (await env.DB.prepare('SELECT t,ip,ua,type,detail,at FROM logs ORDER BY at DESC LIMIT 200').all()).results || [];
          const agg = {};
          rows.forEach((r) => { const kk = String(r.ua || '未知').slice(0, 60); agg[kk] = agg[kk] || { ua: kk, n: 0, ips: [] }; agg[kk].n++; if (r.ip && agg[kk].ips.indexOf(r.ip) < 0) agg[kk].ips.push(r.ip); });
          const clients = Object.values(agg).sort((a, b) => b.n - a.n).slice(0, 20).map((x) => ({ ua: x.ua, n: x.n, ips: x.ips.slice(0, 6).join(', ') }));
          return Response.json({ ok: true, logs: rows, clients });
        }
        if (p === '/clear') { await env.DB.prepare('DELETE FROM logs').run(); return Response.json({ ok: true }); }

        if (p === '/mode') {
          if (q.get('m')) await metaSet(env, 'mode', q.get('m'));
          return Response.json({ ok: true, mode: await metaGet(env, 'mode', 'card') });
        }

        if (p === '/check') {
          const sites = await sitesMerged(env);
          const i = parseInt(q.get('i') || '0', 10) || 0;
          const s = sites[i] || {};
          let u = '';
          if (typeof s.api === 'string' && /^http/i.test(s.api)) u = s.api;
          else if (typeof s.url === 'string' && /^http/i.test(s.url)) u = s.url;
          else if (typeof s.ext === 'string' && /^http/i.test(s.ext)) u = s.ext;
          else if (s.ext && typeof s.ext === 'object') {
            if (Array.isArray(s.ext.site) && s.ext.site[0]) u = String(s.ext.site[0]);
            else if (typeof s.ext.site === 'string') u = s.ext.site;
          }
          if (!u) return Response.json({ ok: true, name: s.name || '', state: 'skip', detail: '内置 CSP 站，无需外链检测', ms: 0 });
          const t0 = Date.now();
          try {
            const r = await fetch(u, { method: 'GET', redirect: 'follow' });
            const ms = Date.now() - t0;
            return Response.json({ ok: true, name: s.name || '', state: r.ok ? 'ok' : 'warn', detail: `HTTP ${r.status}`, ms });
          } catch (e) {
            return Response.json({ ok: true, name: s.name || '', state: 'bad', detail: String(e).slice(0, 60), ms: Date.now() - t0 });
          }
        }

        if (p === '/extwatch/state') {
          const last = JSON.parse(await metaGet(env, 'extwatch_last', '{}'));
          return Response.json({ ok: true, auto: (await metaGet(env, 'extwatch_auto', '1')) === '1', last,
            trigger: await metaGet(env, 'extwatch_trigger', ''), done: await metaGet(env, 'extwatch_done', '') });
        }
        if (p === '/extwatch/trigger') {
          const nonce = String(Date.now());
          await metaSet(env, 'extwatch_trigger', nonce);
          return Response.json({ ok: true, trigger: nonce, done: await metaGet(env, 'extwatch_done', '') });
        }
        if (p === '/extwatch/set') {
          const v = q.get('auto');
          if (v !== null) await metaSet(env, 'extwatch_auto', (v === '1' || v === 'true') ? '1' : '0');
          return Response.json({ ok: true, auto: (await metaGet(env, 'extwatch_auto', '1')) === '1' });
        }
        if (p === '/extwatch/report') {
          let d = {};
          if (request.method === 'POST') { try { d = await request.json(); } catch (e) {} }
          if (!d.t && q.get('t')) d = { t: q.get('t'), changed: +q.get('changed') || 0, pulled: +q.get('pulled') || 0, note: q.get('note') || '' };
          if (d.done) await metaSet(env, 'extwatch_done', String(d.done).slice(0, 32));
          if (d.t || d.changed !== undefined || d.pulled !== undefined || d.note !== undefined) {
            const rec = { t: String(d.t || new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 19).replace('T', ' ')).slice(0, 19),
              changed: +d.changed || 0, pulled: +d.pulled || 0, note: String(d.note || '').slice(0, 160) };
            await metaSet(env, 'extwatch_last', JSON.stringify(rec));
            return Response.json({ ok: true, last: rec });
          }
          return Response.json({ ok: true });
        }

        if (p === '/up/state') {
          const last = JSON.parse(await metaGet(env, 'up_last', '{}'));
          const hist = JSON.parse(await metaGet(env, 'up_hist', '[]'));
          return Response.json({ ok: true, t: new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 19).replace('T', ' '), auto: (await metaGet(env, 'up_auto', '1')) === '1', last, hist: hist.slice(0, 30) });
        }
        if (p === '/up/sync') {
          if (q.get('auto') !== null) await metaSet(env, 'up_auto', q.get('auto'));
          const data = await cfg();
          const t = new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 19).replace('T', ' ');
          await metaSet(env, 'up_last', JSON.stringify({ t, sources: {}, changed: 0, applied: 0 }));
          const hist = JSON.parse(await metaGet(env, 'up_hist', '[]'));
          hist.unshift({ t, changed: 0, applied: 0 });
          await metaSet(env, 'up_hist', JSON.stringify(hist.slice(0, 30)));
          return Response.json({ ok: true, sites: (data.sites || []).length });
        }

        if (p === '/ai/key') {
          const sk = q.get('sk');
          if (sk === '-') { await env.DB.prepare("DELETE FROM ai WHERE k = 'deepseek'").run(); return Response.json({ ok: true, has: false, mask: '' }); }
          if (sk) await env.DB.prepare("INSERT INTO ai(k,v) VALUES('deepseek',?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(sk).run();
          const row = await env.DB.prepare("SELECT v FROM ai WHERE k = 'deepseek'").first();
          const v = row ? row.v : '';
          return Response.json({ ok: true, has: !!v, mask: v ? v.slice(0, 6) + '****' + v.slice(-4) : '' });
        }
        if (p === '/ai/ops') {
          if (q.get('reset')) await env.DB.prepare("DELETE FROM ai WHERE k IN ('ops','plan')").run();
          return Response.json({ ok: true, del: [], rename: {} });
        }
        if (p === '/ai/plan') {
          const qq = String(q.get('q') || '').trim();
          if (!qq) return Response.json({ ok: false, err: '先说一句要做什么' });
          const row = await env.DB.prepare("SELECT v FROM ai WHERE k = 'deepseek'").first();
          if (!row) return Response.json({ ok: false, err: '还没配 DeepSeek Key' });
          return Response.json({ ok: false, err: 'AI 指令台还没接进新版后台' });
        }
        if (p === '/ai/apply') return Response.json({ ok: false, err: '没有待执行的方案' });

        if (p === '/reqlog') {
          let arr = [];
          try { arr = JSON.parse(await env.CFGLOG.get('reqlog') || '[]'); } catch (e) { arr = []; }
          const stat = {};
          arr.forEach((x) => { const h = x.h || '?'; stat[h] = stat[h] || { h, n: 0, last: 0, lastPath: '' }; stat[h].n++; if ((x.t || 0) > stat[h].last) { stat[h].last = x.t; stat[h].lastPath = (x.p || '') + (x.q ? '?' + x.q : ''); } });
          return Response.json({ ok: true, hosts: Object.values(stat).sort((a, b) => b.last - a.last), total: arr.length });
        }
        if (p === '/logo/url') {
          if (request.method !== 'POST') return Response.json({ ok: false, err: 'POST only' });
          let body = null;
          try { body = await request.json(); } catch (e) { body = null; }
          let u = body && body.u ? String(body.u).trim() : String(q.get('u') || '').trim();
          if (!/^https?:\/\//i.test(u)) return Response.json({ ok: false, err: '网址要以 http 开头' });
          let r = null;
          try { r = await fetch(u, { headers: { 'user-agent': 'Mozilla/5.0 ysc-config' } }); }
          catch (e) { return Response.json({ ok: false, err: '下载失败：' + (e && e.message || '网络不通') }); }
          if (!r.ok) return Response.json({ ok: false, err: '下载失败，对方返回 ' + r.status });
          let type = String(r.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
          if (!/^image\/(png|jpeg|jpg|webp|gif)/.test(type)) type = 'image/png';
          const ab = await r.arrayBuffer();
          if (ab.byteLength > 2097152) return Response.json({ ok: false, err: '这张图超过 2MB，换小一点的' });
          const bytes = new Uint8Array(ab);
          let bin = '';
          for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
          const b64 = btoa(bin);
          const ver = Date.now().toString(36);
          await env.CFGLOG.put('logo_img', b64);
          await env.CFGLOG.put('logo_type', type);
          await env.CFGLOG.put('logo_ver', ver);
          return Response.json({ ok: true, ver: ver, type: type, size: b64.length });
        }
        if (p === '/logo/upload') {
          if (request.method !== 'POST') return Response.json({ ok: false, err: 'POST only' });
          let body = null;
          try { body = await request.json(); } catch (e) { body = null; }
          let img = body && body.img ? String(body.img) : '';
          if (!img) return Response.json({ ok: false, err: '没有图片' });
          const mt = img.match(/^data:(image\/(png|jpeg|jpg|webp|gif));base64,/i);
          let type = 'image/png';
          if (mt) { type = mt[1].toLowerCase().replace('image/jpg', 'image/jpeg'); img = img.slice(mt[0].length); }
          img = img.replace(/\s/g, '');
          if (!/^[A-Za-z0-9+/=]+$/.test(img)) return Response.json({ ok: false, err: '图片格式不对' });
          if (img.length > 3800000) return Response.json({ ok: false, err: '图片太大，压到 2MB 以内' });
          const ver = Date.now().toString(36);
          await env.CFGLOG.put('logo_img', img);
          await env.CFGLOG.put('logo_type', type);
          await env.CFGLOG.put('logo_ver', ver);
          return Response.json({ ok: true, ver: ver, type: type, size: img.length });
        }
        if (p === '/logo/del') {
          try { await env.CFGLOG.delete('logo_img'); await env.CFGLOG.delete('logo_type'); } catch (e) {}
          await env.CFGLOG.put('logo_ver', Date.now().toString(36));
          return Response.json({ ok: true });
        }
        if (p === '/logo/info') {
          let has = false, type = '', size = 0, ver = '';
          try {
            const v = await env.CFGLOG.get('logo_img');
            has = !!v; size = v ? v.length : 0;
            type = (await env.CFGLOG.get('logo_type')) || '';
            ver = (await env.CFGLOG.get('logo_ver')) || '';
          } catch (e) {}
          return Response.json({ ok: true, has: has, type: type, size: size, ver: ver });
        }
        if (p === '/live/scan') {
          if (request.method === 'POST') {
            let b = null;
            try { b = await request.json(); } catch (e) { b = null; }
            const on = b && b.on ? '1' : '0';
            await metaSet(env, 'scan_on', on);
            try { await env.CFGLOG.put('scan_on', on); } catch (e) {}
            return Response.json({ ok: true, on: on === '1' });
          }
          let on = '0';
          try { on = await metaGet(env, 'scan_on', '0'); } catch (e) {}
          let last = '';
          try { last = (await env.CFGLOG.get('scan_last')) || ''; } catch (e) {}
          return Response.json({ ok: true, on: on === '1', last: last });
        }
        if (p === '/live/list') {
          let arr = [];
          try { arr = JSON.parse(await metaGet(env, 'extra_lives', '[]')); } catch (e) { arr = []; }
          return Response.json({ ok: true, lives: Array.isArray(arr) ? arr : [] });
        }
        if (p === '/kv/set') {
          if (request.method !== 'POST') return Response.json({ ok: false, err: 'POST only' });
          const k = String(q.get('k') || '').trim();
          if (!/^[a-z0-9_]{1,40}$/i.test(k)) return Response.json({ ok: false, err: 'bad key' });
          const v = await request.text();
          if (!v) return Response.json({ ok: false, err: 'empty body' });
          await env.CFGLOG.put(k, v);
          return Response.json({ ok: true, k: k, size: v.length });
        }
        if (p === '/live/add') {
          if (request.method !== 'POST') return Response.json({ ok: false, err: 'POST only' });
          let b = null;
          try { b = await request.json(); } catch (e) { b = null; }
          let name = b && b.name ? String(b.name).trim() : String(q.get('name') || '').trim();
          let lu = b && b.url ? String(b.url).trim() : String(q.get('url') || '').trim();
          if (!/^https?:\/\//i.test(lu)) return Response.json({ ok: false, err: '直播地址要以 http 开头' });
          if (!name) name = '直播｜' + lu.split('/').pop().slice(0, 20);
          let arr = [];
          try { arr = JSON.parse(await metaGet(env, 'extra_lives', '[]')); } catch (e) { arr = []; }
          if (!Array.isArray(arr)) arr = [];
          const t = parseInt((b && b.timeout) || q.get('timeout') || '20', 10);
          const pt = parseInt((b && b.playerType) || q.get('playerType') || '2', 10);
          const item = { name: name, type: 0, url: lu, playerType: [0, 1, 2].includes(pt) ? pt : 2, timeout: isNaN(t) ? 20 : t };
          const i = arr.findIndex((x) => x && x.url === lu);
          if (i >= 0) arr[i] = Object.assign({}, arr[i], item); else arr.push(item);
          await metaSet(env, 'extra_lives', JSON.stringify(arr));
          return Response.json({ ok: true, lives: arr });
        }
        if (p === '/live/del') {
          let lu = String(q.get('url') || '').trim();
          if (request.method === 'POST') { try { const b = await request.json(); if (b && b.url) lu = String(b.url).trim(); } catch (e) {} }
          if (!lu) return Response.json({ ok: false, err: '缺 url' });
          let arr = [];
          try { arr = JSON.parse(await metaGet(env, 'extra_lives', '[]')); } catch (e) { arr = []; }
          if (!Array.isArray(arr)) arr = [];
          arr = arr.filter((x) => x && x.url !== lu);
          if (q.get('hide') === '1') arr.push({ url: lu, __del: true });
          await metaSet(env, 'extra_lives', JSON.stringify(arr));
          return Response.json({ ok: true, lives: arr.filter((x) => !x.__del) });
        }
        if (p === '/site/add') {
          let list = [];
          try { list = JSON.parse(await metaGet(env, 'extra_sites', '[]')); } catch (e) { list = []; }
          if (!Array.isArray(list)) list = [];
          let j = null;
          try { j = JSON.parse(q.get('j') || ''); } catch (e) { j = null; }
          if (!j || !j.key || (!j.api && !j.__del)) return Response.json({ ok: false, err: '缺 key 或 api' });
          list = list.filter((x) => x && x.key !== j.key);
          list.unshift(j);
          await metaSet(env, 'extra_sites', JSON.stringify(list.slice(0, 50)));
          return Response.json({ ok: true, n: list.length, name: j.name || '' });
        }
        if (p === '/site/list') {
          let list = [];
          try { list = JSON.parse(await metaGet(env, 'extra_sites', '[]')); } catch (e) { list = []; }
          return Response.json({ ok: true, list: Array.isArray(list) ? list : [] });
        }
        if (p === '/site/autoheal') {
          const v = String(q.get('v') ?? '').trim();
          if (v === '0' || v === '1') {
            if (!env.CFGLOG) return Response.json({ ok: false, err: 'no kv' }, { status: 500 });
            await env.CFGLOG.put('site_autoheal_on', v);
            let kicked = false;
            if (v === '1') { try { kicked = await dispatchAutoheal(env); } catch (e) {} }
            return Response.json({ ok: true, on: v === '1', kicked: kicked });
          }
          let on = true;
          try { if (env.CFGLOG) { const cur = await env.CFGLOG.get('site_autoheal_on'); if (cur === '0') on = false; } } catch (e) {}
          return Response.json({ ok: true, on });
        }
        if (p === '/site/del') {
          let list = [];
          try { list = JSON.parse(await metaGet(env, 'extra_sites', '[]')); } catch (e) { list = []; }
          const k2 = q.get('k') || '';
          list = (Array.isArray(list) ? list : []).filter((x) => x && x.key !== k2);
          await metaSet(env, 'extra_sites', JSON.stringify(list));
          return Response.json({ ok: true, n: list.length });
        }
        if (p === '/site/order') {
          const sites = await stampNameDates(env, await sitesMerged(env));
          return Response.json({ ok: true, n: sites.length, sites: sites.map((x) => ({ key: (x && x.key) || '', name: (x && x.name) || '', type: x && x.type != null ? x.type : '', api: (x && (x.api || x.ext || '')) || '' })) });
        }
        if (p === '/site/order/set') {
          const raw = String(q.get('v') || '').trim();
          const arr = JSON.parse(raw);
          if (!Array.isArray(arr)) throw new Error('bad order');
          await metaSet(env, 'site_order', JSON.stringify(arr.map((x) => String(x || '').trim()).filter(Boolean).slice(0, 1000)));
          return Response.json({ ok: true, n: arr.length });
        }
        if (p === '/site/move') {
          const sites = await sitesMerged(env);
          const k3 = q.get('k') || '';
          const dir = q.get('dir') || 'up';
          const idx = sites.findIndex((x) => x && x.key === k3);
          if (idx < 0) return Response.json({ ok: false, err: '站点不存在' });
          let to = idx;
          if (dir === 'up') to = Math.max(0, idx - 1);
          else if (dir === 'down') to = Math.min(sites.length - 1, idx + 1);
          else if (dir === 'top') to = 0;
          else if (dir === 'bottom') to = sites.length - 1;
          if (to === idx) return Response.json({ ok: true, from: idx, to: to });
          const arr = sites.slice();
          const it = arr.splice(idx, 1)[0];
          arr.splice(to, 0, it);
          await metaSet(env, 'site_order', JSON.stringify(arr.map((x) => x && x.key).filter(Boolean)));
          return Response.json({ ok: true, from: idx, to: to });
        }
        if (p === '/site/order/reset') {
          await metaSet(env, 'site_order', '[]');
          return Response.json({ ok: true });
        }
        if (p === '/site/dates') {
          if (request.method === 'POST') {
            try {
              const b = await request.json();
              const obj = b && b.dates ? b.dates : b;
              if (!obj || typeof obj !== 'object') return Response.json({ ok: false, err: 'bad json' });
              const out = {};
              for (const k of Object.keys(obj).slice(0, 800)) {
                const v = String(obj[k] || '');
                if (/^\d{4}-\d{2}-\d{2}$/.test(v)) out[k] = v;
              }
              await metaSet(env, 'site_dates', JSON.stringify(out));
              return Response.json({ ok: true, n: Object.keys(out).length });
            } catch (e) { return Response.json({ ok: false, err: String(e) }); }
          }
          const raw = await metaGet(env, 'site_dates', '{}');
          let n = 0;
          try { n = Object.keys(JSON.parse(raw)).length; } catch (e) {}
          return Response.json({ ok: true, n, on: (await metaGet(env, 'site_date_on', '1')) !== '0' });
        }
        if (p === '/site/dates/on') {
          const v = q.get('v') === '0' ? '0' : '1';
          await metaSet(env, 'site_date_on', v);
          return Response.json({ ok: true, on: v === '1' });
        }
        if (p === '/export') {
          return new Response(JSON.stringify(await cfg()), { headers: { 'content-type': 'application/json; charset=utf-8', 'content-disposition': 'attachment; filename=doubao.json' } });
        }

        if (p === '/') {
          const modeRaw = String(await metaGet(env, 'mode', 'card') || 'card');
          const mode = modeRaw.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 20) || 'card';
          const body = OLDU.replace('__ADMIN_KEY__', '').replace('__ADMIN_MODE__', mode);
          return new Response(body, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
        }
      } catch (e) {
        return Response.json({ ok: false, err: String(e) });
      }
      return Response.json({ ok: false, err: 'unknown' });
    }

    return new Response('Not Found', { status: 404 });
}

export default {
  async fetch(request, env, ctx) {
    let res;
    try {
      res = await handleAdmin(request, env, ctx);
    } catch (e) {
      res = new Response('Server Error', { status: 500, headers: { 'content-type': 'text/plain; charset=utf-8' } });
    }
    const headers = new Headers(res.headers);
    headers.set('x-frame-options', 'DENY');
    headers.set('content-security-policy', "frame-ancestors 'none'; base-uri 'self'; form-action 'self'");
    headers.set('x-content-type-options', 'nosniff');
    headers.set('referrer-policy', 'no-referrer');
    headers.set('permissions-policy', 'camera=(), microphone=(), geolocation=()');
    if (!headers.has('cache-control')) headers.set('cache-control', 'no-store');
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
  },
};