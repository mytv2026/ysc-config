// 多仓管理台（重写版）
// 源码仓库：mytv2026/ysc-admin
// 数据：D1(cards/bans/logs/meta)、KV(CFGLOG)
// 部署脚本名：ysc-admin-new（先试跑，稳定后接管 cfg2.img27.icu/admin）

const REMOTE = 'https://raw.githubusercontent.com/mytv2026/ysc-config/main/doubao.json';
const YEAR = 31536000;

function html(body, title) {
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>
<style>
:root{--bg:#02171c;--card:#06252c;--line:#0d4149;--text:#e3fbff;--dim:#8fc8d2;--cyan:#00e5f0}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:14px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
.wrap{max-width:1100px;margin:0 auto;padding:16px}
.brand{display:flex;align-items:center;gap:10px;margin:2px 0 14px}
.brand img{width:34px;height:34px;border-radius:9px;object-fit:cover}
.brand span{font-size:16px;font-weight:600;letter-spacing:.5px}
h1{font-size:18px;margin:0 0 12px}
.tabs{display:flex;gap:8px;overflow:auto;padding-bottom:10px}
.tabs a{padding:8px 14px;border:1px solid var(--line);border-radius:999px;color:var(--dim);text-decoration:none;white-space:nowrap}
.tabs a.on{background:var(--cyan);color:#002027;border-color:var(--cyan);font-weight:600}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;margin-bottom:14px}
.kv{display:flex;gap:18px;flex-wrap:wrap}.kv div{min-width:120px}.kv b{display:block;font-size:20px;color:var(--cyan)}
table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:8px 6px;border-bottom:1px solid #0a3038}
th{color:var(--dim);font-weight:500}
input,select,button{font:inherit}
input{padding:9px 10px;border-radius:9px;border:1px solid #11464f;background:#041e24;color:var(--text)}
button{padding:9px 14px;border-radius:9px;border:0;background:var(--cyan);color:#002027;font-weight:600;cursor:pointer}
button.ghost{background:#062f37;color:#9fe9f2;border:1px solid #11464f}
button.danger{background:#3a1216;color:#ff9a9a;border:1px solid #5a1c22}
.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0}
.hint{color:var(--dim);font-size:12px}
.code{word-break:break-all;font-size:12px;color:#9fe9f2}
</style></head><body><div class="wrap"><div class="brand"><img src="/logo.png" alt="logo"><span>多仓管理台</span></div>${body}</div></body></html>`;
}

function loginPage(msg) {
  return html(`<div class="card" style="max-width:340px;margin:18vh auto">
<div class="brand" style="justify-content:center"><img src="/logo.png" alt="logo"><span>多仓管理台</span></div>
<p class="hint">后台密钥（可带当天月日四位），登录一次一年免输</p>
<form method="post" action="/admin/login"><div class="row"><input name="key" type="password" placeholder="后台密钥" autofocus style="flex:1"></div>
<div class="row"><button type="submit" style="width:100%">进入后台</button></div>
<p class="hint" style="color:#ff9a9a">${msg || ''}</p></form></div>`, '多仓管理台 · 登录');
}

function nav(active) {
  const items = [['home', '总览'], ['cards', '卡密'], ['issue', '发卡'], ['sites', '站点'], ['bans', '黑名单']];
  return '<div class="tabs">' + items.map(([k, t]) => `<a href="/admin?p=${k}" class="${k === active ? 'on' : ''}">${t}</a>`).join('') + '</div>';
}

async function listCards(env) {
  const r = await env.DB.prepare('SELECT code,data,created FROM cards').all();
  return (r.results || []).map((x) => {
    try { return JSON.parse(x.data); } catch (e) { return { code: x.code, note: '', on: true, created: x.created, days: 0, exp: 0, uses: 0 }; }
  }).sort((a, b) => (b.created || 0) - (a.created || 0));
}

async function saveCard(env, card) {
  await env.DB.prepare('UPDATE cards SET data = ? WHERE code = ?').bind(JSON.stringify(card), card.code).run();
}

function fmt(ts) {
  if (!ts) return '—';
  const d = new Date(ts + 8 * 3600 * 1000);
  return d.toISOString().slice(0, 16).replace('T', ' ');
}

async function pageHome(env) {
  const cards = await listCards(env);
  let sites = 0;
  try { const t = await (await fetch(REMOTE)).text(); sites = (JSON.parse(t).sites || []).length; } catch (e) {}
  let bans = 0;
  try { bans = (await env.DB.prepare('SELECT COUNT(*) c FROM bans').all()).results[0].c; } catch (e) {}
  const on = cards.filter((c) => c.on).length;
  return nav('home') + `<div class="card"><div class="kv">
<div><span class="hint">站点</span><b>${sites}</b></div>
<div><span class="hint">卡密</span><b>${cards.length}</b></div>
<div><span class="hint">启用中</span><b>${on}</b></div>
<div><span class="hint">黑名单</span><b>${bans}</b></div>
</div></div>
<div class="card"><h1>最近使用</h1><table><tr><th>卡密</th><th>备注</th><th>次数</th><th>最近</th><th>IP</th></tr>
${cards.slice(0, 8).map((c) => `<tr><td>${c.code}</td><td>${c.note || ''}</td><td>${c.uses || 0}</td><td>${fmt(c.lastAt)}</td><td>${c.lastIp || ''}</td></tr>`).join('')}
</table></div>`;
}

async function pageIssue(env) {
  return nav('issue') + `<div class="card"><h1>发卡</h1>
<p class="hint">卡号形如 HY-XXXX-XXXX-XXXX</p>
<div class="row"><div style="flex:1"><div class="hint" style="margin:0 0 6px">数量（1-200）</div><input id="cnt" type="number" value="1" min="1" max="200"></div>
<div style="flex:1"><div class="hint" style="margin:0 0 6px">有效天数（0=永久）</div><input id="days" type="number" value="0" min="0"></div></div>
<div class="row"><div style="flex:1"><div class="hint" style="margin:0 0 6px">备注</div><input id="note" placeholder="如 手机、电视（客厅）"></div>
<button onclick="gen()" style="align-self:flex-end">生成卡密</button></div>
<div id="out"></div></div>
<script>
async function api(act, body){const r=await fetch('/admin/api?act='+act,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body||{})});return r.json();}
function row(c){return '<div class="row" id="r-'+c+'" style="align-items:center"><div class="code" style="flex:1">'+c+'</div>'+
'<button class="ghost" onclick="cp(\''+c+'\')">复制</button>'+
'<button class="danger" onclick="rm(\''+c+'\')">删除</button></div>'}
async function gen(){const n=Math.min(200,Math.max(1,+document.getElementById('cnt').value||1)),d=+document.getElementById('days').value||0,
t=document.getElementById('note').value;const r=await api('card_new',{count:n,days:d,note:t});
if(!r.ok){alert(r.error||'失败');return}
const box=document.getElementById('out');
box.innerHTML='<p class="hint">刚生成的卡（点一下复制单张，或复制全部）</p><div id="list">'+r.codes.map(row).join('')+'</div>'+
'<div class="row"><button class="ghost" onclick="cpAll()">复制全部</button></div>';}
function cp(c){navigator.clipboard&&navigator.clipboard.writeText(c);alert('已复制：'+c)}
function cpAll(){const a=[...document.querySelectorAll('#list .code')].map(x=>x.textContent).join('\\n');
navigator.clipboard&&navigator.clipboard.writeText(a);alert('已复制 '+a.split('\\n').length+' 张')}
async function rm(c){if(!confirm('删除 '+c+' ？删了就作废'))return;const r=await api('card_del',{code:c});
if(r.ok){const e=document.getElementById('r-'+c);if(e)e.remove()}else alert(r.error||'失败')}
</script>`;
}

async function pageCards(env) {
  const cards = await listCards(env);
  return nav('cards') + `<div class="card"><h1>卡密</h1>
<div class="row"><input id="note" placeholder="备注，如 电视（客厅）"><input id="days" type="number" placeholder="天数，0=永久" style="width:130px"><button onclick="add()">新建</button></div>
<table><tr><th>卡密</th><th>备注</th><th>剩余</th><th>状态</th><th>次数</th><th>最近</th><th></th></tr>
${cards.map((c) => `<tr><td class="code">${c.code}</td><td>${c.note || ''}</td><td>${c.days ? '有期限' : '永久'}</td>
<td>${c.on ? '启用' : '停用'}</td><td>${c.uses || 0}</td><td>${fmt(c.lastAt)}</td>
<td><button class="ghost" onclick="tog('${c.code}')">${c.on ? '停用' : '启用'}</button>
<button class="danger" onclick="del('${c.code}')">删</button></td></tr>`).join('')}
</table><p class="hint">带卡地址：https://cfg.m2027.icu?t=卡密</p></div>
<script>
async function api(act, body){const r=await fetch('/admin/api?act='+act,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body||{})});return r.json();}
async function add(){const note=document.getElementById('note').value,days=+document.getElementById('days').value||0;const r=await api('card_new',{note,days});if(r.ok){location.reload()}else alert(r.error||'失败')}
async function del(code){if(!confirm('删除 '+code+' ？'))return;const r=await api('card_del',{code});if(r.ok)location.reload();else alert(r.error||'失败')}
async function tog(code){const r=await api('card_toggle',{code});if(r.ok)location.reload();else alert(r.error||'失败')}
</script>`;
}

async function pageSites(env) {
  let data = { sites: [], lives: [] };
  try { data = JSON.parse(await (await fetch(REMOTE)).text()); } catch (e) {}
  const groups = [...new Set((data.sites || []).map((s) => s.group || '未分组'))];
  return nav('sites') + `<div class="card"><h1>站点 ${ (data.sites || []).length } 个</h1>
<p class="hint">更新时间：${data.updateTime || '—'}　版本：${data.version || '—'}</p>
<p class="hint">分组：${groups.join(' / ')}</p>
<table><tr><th>名称</th><th>键</th><th>类型</th></tr>
${(data.sites || []).slice(0, 200).map((s) => `<tr><td>${s.name}</td><td class="code">${s.key}</td><td>${s.type}</td></tr>`).join('')}
</table></div>`;
}

async function pageBans(env) {
  let rows = [];
  try { rows = (await env.DB.prepare('SELECT * FROM bans LIMIT 200').all()).results || []; } catch (e) {}
  return nav('bans') + `<div class="card"><h1>黑名单 ${rows.length}</h1><table><tr><th>IP</th><th>原因</th></tr>
${rows.map((r) => `<tr><td class="code">${r.ip || r.IP || ''}</td><td>${r.why || r.reason || ''}</td></tr>`).join('')}</table></div>`;
}

function parseCookie(req) {
  const c = req.headers.get('cookie') || '';
  const m = c.match(/(?:^|; )ak=([^;]+)/);
  return m ? decodeURIComponent(m[1]) : '';
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const secret = env.ADMIN_SECRET || '';

    if (url.pathname === '/admin/logout') {
      return new Response('', { status: 302, headers: { location: '/admin/login', 'set-cookie': 'ak=; Path=/; Max-Age=0; HttpOnly; Secure' } });
    }

    if (url.pathname === '/admin/login') {
      if (request.method === 'POST') {
        const form = await request.formData();
        const key = String(form.get('key') || '').trim();
        const today = new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(5, 10).replace('-', '');
        const ok = secret && (key === secret || key === secret + today);
        if (!ok) return new Response(loginPage('密钥不对，再试一次'), { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } });
        return new Response('', { status: 302, headers: { location: '/admin', 'set-cookie': `ak=${encodeURIComponent(secret)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${YEAR}` } });
      }
      return new Response(loginPage(''), { headers: { 'content-type': 'text/html; charset=utf-8' } });
    }

    if (url.pathname === '/admin' || url.pathname.startsWith('/admin/')) {
      const cookie = parseCookie(request);
      const k = url.searchParams.get('key') || '';
      if (cookie !== secret && k !== secret) {
        return new Response('', { status: 302, headers: { location: '/admin/login' } });
      }

      if (url.pathname === '/admin/api') {
        const act = url.searchParams.get('act') || '';
        let body = {};
        try { body = await request.json(); } catch (e) {}
        try {
          if (act === 'card_new') {
            const A = 'ABCDEFGHJKLMNPQRSTUVWXY23456789';
            const g = (n) => Array.from({ length: n }, () => A[Math.floor(Math.random() * A.length)]).join('');
            const days = Math.max(0, parseInt(body.days || 0, 10) || 0);
            const note = String(body.note || '').slice(0, 40);
            const cnt = Math.min(200, Math.max(1, parseInt(body.count || 1, 10) || 1));
            const codes = [];
            for (let i = 0; i < cnt; i++) {
              const code = `HY-${g(4)}-${g(4)}-${g(4)}`;
              const ts = Date.now() + i;
              const card = { code, days, note, on: true, created: ts, exp: days ? ts + days * 86400000 : 0, uses: 0, lastAt: 0, lastIp: '', lastUa: '', bindIp: '', seen: [], lockWhy: '' };
              await env.DB.prepare('INSERT INTO cards(code,data,created) VALUES(?,?,?)').bind(code, JSON.stringify(card), ts).run();
              codes.push(code);
            }
            return Response.json({ ok: true, code: codes[0], codes });
          }
          const cards = await listCards(env);
          const find = (code) => cards.find((c) => c.code === String(code || '').toUpperCase());
          if (act === 'card_del') { await env.DB.prepare('DELETE FROM cards WHERE code = ?').bind(find(body.code).code).run(); return Response.json({ ok: true }); }
          if (act === 'card_toggle') { const c = find(body.code); c.on = !c.on; await saveCard(env, c); return Response.json({ ok: true }); }
          if (act === 'card_rename') { const c = find(body.code); c.note = String(body.note || '').slice(0, 40); await saveCard(env, c); return Response.json({ ok: true }); }
          if (act === 'card_list') return Response.json({ ok: true, cards });
          return Response.json({ ok: false, error: 'unknown action' });
        } catch (e) {
          return Response.json({ ok: false, error: String(e) });
        }
      }

      const p = url.searchParams.get('p') || 'home';
      let body;
      if (p === 'cards') body = await pageCards(env);
      else if (p === 'issue') body = await pageIssue(env);
      else if (p === 'sites') body = await pageSites(env);
      else if (p === 'bans') body = await pageBans(env);
      else body = await pageHome(env);
      return new Response(html(body, '多仓管理台'), { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
    }

    return new Response('Not Found', { status: 404 });
  },
};
