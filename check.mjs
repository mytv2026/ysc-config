import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const CFG = 'doubao.json';
const TIMEOUT = 20000;
const CONC = 8;

function md5(buf) { return createHash('md5').update(Buffer.from(buf)).digest('hex'); }

async function get(url, asText = false, timeout = TIMEOUT) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeout);
  try {
    const r = await fetch(url, {
      signal: ctrl.signal,
      headers: { 'user-agent': 'okhttp/Mod-1.5.0.0' },
      redirect: 'follow'
    });
    const buf = await r.arrayBuffer();
    return { ok: r.ok, status: r.status, size: buf.byteLength, buf, text: asText ? Buffer.from(buf).toString('utf8') : '' };
  } catch (e) {
    return { ok: false, status: 0, size: 0, buf: null, text: '', err: e.message };
  } finally {
    clearTimeout(timer);
  }
}

async function pool(items, limit, fn) {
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

const PRIORITY = ['免费分享', '哔哩直播', '91电视', '河马短剧', '网络直播', '酷我音乐', '【更新日期', '配置┃中心', '我的┃网盘', '花卷', '玩偶', '观影', '七味', '盘库', '瓜子', '独播', '大师兄', '荐片', '韩剧', '袋鼠'];

const cfg = JSON.parse(readFileSync(CFG, 'utf8'));
const sites = cfg.sites || [];

// 收集需要校验的 jar
const jarSet = new Map();
if (cfg.spider) jarSet.set(cfg.spider, '全局spider');
for (const s of sites) {
  if (s.jar) jarSet.set(s.jar, s.name);
}

async function checkJar(spec) {
  const [url, md5part] = spec.split(';md5;');
  let r = null;
  for (let i = 1; i <= 3; i++) {
    r = await get(url, false, 60000);
    if (r.ok) break;
    if (i < 3) await new Promise((z) => setTimeout(z, 1500 * i));
  }
  if (!r.ok) return { url, ok: false, reason: 'HTTP ' + r.status, size: r.size };
  let digest = null;
  let md5ok = null;
  if (md5part && r.buf) {
    digest = md5(r.buf);
    md5ok = digest.toLowerCase() === md5part.toLowerCase();
  }
  return { url, ok: true, size: r.size, md5ok };
}

async function getRetry(url, asText = true, tries = 3) {
  const attempts = [];
  let r = null;
  for (let i = 1; i <= tries; i++) {
    r = await get(url, asText);
    attempts.push({ try: i, status: r.status, ok: r.ok, err: r.err || '' });
    if (r.ok) break;
    if (i < tries) await new Promise((z) => setTimeout(z, 1200 * i));
  }
  return { r, attempts };
}

async function checkSite(s) {
  const name = String(s.name || '');
  const api = String(s.api || '');
  const isPriority = PRIORITY.some((t) => name.includes(t));
  if (/^https?:\/\//i.test(api)) {
    const { r, attempts } = await getRetry(api, true, 3);
    if (!r.ok) return { name, api, ok: false, isPriority, reason: 'HTTP ' + r.status + (r.err ? ' ' + r.err : ''), attempts };
    if (r.size < 50) return { name, api, ok: false, isPriority, reason: '内容过短 ' + r.size + 'B', attempts };
    return { name, api, ok: true, isPriority, size: r.size, attempts };
  }
  return { name, api, ok: null, isPriority, reason: 'csp类，依赖 jar' };
}

(async () => {
  console.log('站点总数', sites.length, '｜待校验 jar', jarSet.size);

  const jarResults = await pool([...jarSet.entries()], 4, async ([spec, owner]) => {
    const r = await checkJar(spec);
    return { owner, ...r };
  });

  const siteResults = await pool(sites, CONC, checkSite);

  const failedAll = siteResults.filter((x) => x.ok === false);
  const failedSites = failedAll.filter((x) => x.isPriority);
  const failedOther = failedAll.filter((x) => !x.isPriority);
  const cspCount = siteResults.filter((x) => x.ok === null).length;
  const okCount = siteResults.filter((x) => x.ok === true).length;
  const badJars = jarResults.filter((j) => !j.ok || j.md5ok === false);

  const report = {
    source: CFG,
    version: cfg.version || '',
    updateTime: cfg.updateTime,
    checkedAt: new Date(Date.now() + 8 * 3600 * 1000).toISOString().replace('T', ' ').slice(0, 16) + ' (北京时间)',
    total: sites.length,
    directOk: okCount,
    cspCount,
    failedPriority: failedSites.map(({ name, api, reason, attempts }) => ({ name, api, reason, attempts })),
    failedOther: failedOther.map(({ name, api, reason, attempts }) => ({ name, api, reason, attempts })),
    jars: jarResults.map((j) => ({ owner: j.owner, url: j.url, ok: j.ok, size: j.size, md5ok: j.md5ok, reason: j.reason })),
    badJars: badJars.length
  };

  writeFileSync('check-report.json', JSON.stringify(report, null, 2));

  const lines = [
    `# 源巡检报告`,
    ``,
    `- 配置版本：${report.version}（${report.updateTime}）`,
    `- 巡检时间：${report.checkedAt}`,
    `- 站点总数：${report.total}（直链检查 ${report.directOk + failedSites.length}，csp 类依赖 jar ${report.cspCount}）`,
    `- 直链可用：${report.directOk}`,
    `- **重点源直链失败：${failedSites.length}**`,
    `- 其他直链失败（py 等，可忽略）：${failedOther.length}`,
    `- jar 异常：${badJars.length}`,
    ``
  ];
  if (failedSites.length) {
    lines.push('## 重点源连不上（需要处理）', '');
    for (const f of failedSites) lines.push(`- ${f.name} — ${f.reason}\n  \`${f.api}\``);
    lines.push('');
  }
  if (failedOther.length && process.env.SHOW_ALL === '1') {
    lines.push('## 其他直链失败（py 类，不影响使用）', '');
    for (const f of failedOther) lines.push(`- ${f.name} — ${f.reason}`);
    lines.push('');
  }
  if (badJars.length) {
    lines.push('## jar 异常', '');
    for (const j of badJars) lines.push(`- ${j.owner} — ${j.reason || 'md5 不符'}${j.md5ok === false ? '（md5 不符）' : ''}\n  \`${j.url}\``);
    lines.push('');
  }
  writeFileSync('check-report.md', lines.join('\n'));

  console.log(`重点源失败 ${failedSites.length}，其他直链失败 ${failedOther.length}，csp ${cspCount}，jar 异常 ${badJars.length}`);
  if (failedSites.length) console.log('重点源失败清单：\n' + failedSites.map((f) => ' - ' + f.name + ' ' + f.reason).join('\n'));
})();
