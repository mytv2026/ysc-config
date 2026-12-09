// 多仓管理台 · 新版后台（整页沿用老后台界面）
// 源码仓库：mytv2026/ysc-admin
// 数据：D1(cards/bans/logs/rl/ai/meta/adm)、KV(CFGLOG)

import OLDU from './oldui.js';

const REMOTE = 'https://raw.githubusercontent.com/mytv2026/ysc-config/main/doubao.json';
const YEAR = 31536000;

function parseCookie(req) {
  const c = req.headers.get('cookie') || '';
  const m = c.match(/(?:^|; )ak=([^;]+)/);
  return m ? decodeURIComponent(m[1]) : '';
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

async function cfg() {
  try { return JSON.parse(await (await fetch(REMOTE)).text()); } catch (e) { return { sites: [], lives: [] }; }
}

async function metaGet(env, k, d) {
  try { const r = await env.DB.prepare('SELECT v FROM meta WHERE k = ?').bind(k).first(); return r ? r.v : d; } catch (e) { return d; }
}
async function metaSet(env, k, v) {
  try { await env.DB.prepare('INSERT INTO meta(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v = excluded.v').bind(k, String(v)).run(); } catch (e) {}
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const secret = env.ADMIN_SECRET || '';
    const today = new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(5, 10).replace('-', '');

    if (url.pathname === '/admin/logout') {
      return new Response('', { status: 302, headers: { location: '/admin/login', 'set-cookie': 'ak=; Path=/; Max-Age=0; HttpOnly; Secure' } });
    }

    if (url.pathname === '/admin/login') {
      if (request.method === 'POST') {
        const form = await request.formData();
        const key = String(form.get('key') || '').trim();
        const ok = secret && (key === secret || key === secret + today);
        if (!ok) return new Response(loginPage('密钥不对，再试一次'), { headers: { 'content-type': 'text/html; charset=utf-8' } });
        return new Response('', { status: 302, headers: { location: '/admin', 'set-cookie': `ak=${encodeURIComponent(secret)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${YEAR}` } });
      }
      return new Response(loginPage(''), { headers: { 'content-type': 'text/html; charset=utf-8' } });
    }

    if (url.pathname === '/admin' || url.pathname.startsWith('/admin/')) {
      const k = url.searchParams.get('key') || request.headers.get('x-admin-key') || parseCookie(request);
      if (!secret || (k !== secret && k !== secret + today)) {
        return new Response('', { status: 302, headers: { location: '/admin/login' } });
      }

      const p = url.pathname.replace('/admin', '') || '/';
      const q = url.searchParams;
      try {
        if (p === '/card/list') {
          const mode = await metaGet(env, 'mode', 'card');
          return Response.json({ mode, cards: await cards(env) });
        }
        if (p === '/card/new') {
          const A = 'ABCDEFGHJKLMNPQRSTUVWXY23456789';
          const g = (n) => Array.from({ length: n }, () => A[Math.floor(Math.random() * A.length)]).join('');
          const n = Math.min(200, Math.max(1, parseInt(q.get('n') || '1', 10) || 1));
          const days = Math.max(0, parseInt(q.get('days') || '0', 10) || 0);
          const note = String(q.get('note') || '').slice(0, 40);
          const out = [];
          for (let i = 0; i < n; i++) {
            const code = `HY-${g(4)}-${g(4)}-${g(4)}`;
            const ts = Date.now() + i;
            const card = { code, days, note, on: true, created: ts, exp: days ? ts + days * 86400000 : 0, uses: 0, lastAt: 0, lastIp: '', lastUa: '', bindIp: '', seen: [], lockWhy: '' };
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
          if (p === '/card/del') { await env.DB.prepare('DELETE FROM cards WHERE code = ?').bind(code).run(); return Response.json({ ok: true }); }
          if (p === '/card/toggle') c.on = !c.on;
          if (p === '/card/rename') c.note = String(q.get('note') || q.get('v') || '').slice(0, 40);
          if (p === '/card/black') { c.ban = true; c.on = false; c.lockWhy = '手工禁卡'; }
          if (p === '/card/unbind') { c.bindIp = ''; c.seen = []; }
          if (p === '/card/did') c.did = '';
          if (p === '/card/dev') { c.dev = String(q.get('dev') || '').slice(0, 40); }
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
          return Response.json({ ok: true });
        }
        if (p === '/unban') {
          await env.DB.prepare('DELETE FROM bans WHERE ip = ?').bind(String(q.get('ip') || '').trim()).run();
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
          const data = await cfg();
          const i = parseInt(q.get('i') || '0', 10) || 0;
          const s = (data.sites || [])[i] || {};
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
        if (p === '/export') {
          return new Response(JSON.stringify(await cfg()), { headers: { 'content-type': 'application/json; charset=utf-8', 'content-disposition': 'attachment; filename=doubao.json' } });
        }

        if (p === '/') {
          const mode = await metaGet(env, 'mode', 'card');
          const body = OLDU.replace('__ADMIN_KEY__', secret).replace('__ADMIN_MODE__', mode);
          return new Response(body, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
        }
      } catch (e) {
        return Response.json({ ok: false, err: String(e) });
      }
      return Response.json({ ok: false, err: 'unknown' });
    }

    return new Response('Not Found', { status: 404 });
  },
};
