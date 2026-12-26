import fs from 'node:fs';

const venues = JSON.parse(fs.readFileSync('lib/data/nhatrang-venues.json', 'utf8'));
const hubs = JSON.parse(fs.readFileSync('lib/data/nhatrang-hubs.json', 'utf8'));
const guides = JSON.parse(fs.readFileSync('lib/data/nhatrang-guides.json', 'utf8'));

const routes = [
  { path: '/', kw: '나트랑 밤문화' },
  ...Object.values(hubs).map(h => ({ path: `/${h.slug}`, kw: h.mainKeyword })),
  ...guides.map(g => ({ path: `/${g.category}/${g.slug}`, kw: g.mainKeyword })),
  ...venues.map(v => ({ path: `/${v.category}/${v.slug}`, kw: v.mainKeyword })),
];

const forbidden = ['호붕플레이', '호붕팀장', '베트남 김한', '김한실장', '사라있네', '김실장'];
let ok = 0;
const errors = [];
const allInternalLinks = new Set();
const allImgSrcs = new Set();

const sampleHtml = await (await fetch('http://127.0.0.1:5173/')).text();
const rawMatches = [...sampleHtml.matchAll(/.{0,50}호붕플레이.{0,50}/g)].map(m => m[0]);
console.log('Raw 호붕플레이 matches on /:', rawMatches.slice(0, 5));

for (const r of routes) {
  const res = await fetch(`http://127.0.0.1:5173${r.path}`);
  const html = await res.text();
  if (res.status !== 200) {
    errors.push(`${r.path}: status ${res.status}`);
    continue;
  }

  // Strip Vite dev file-path comments/module imports (which include the workspace folder name)
  const contentHtml = html
    .replace(/<script\b[^>]*type="module"[^>]*>[\s\S]*?<\/script>/g, '')
    .replace(/\/@fs\/[^"'\s)]+/g, '')
    .replace(/C:\/Users\/[^"\\]+/g, '')
    .replace(/\/Users\/[^"'\s)]+/g, '');

  const h1s = [...contentHtml.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  const titleMatch = contentHtml.match(/<title>([^<]+)<\/title>/);
  const descMatch = contentHtml.match(/<meta\s+name="description"\s+content="([^"]+)"/);

  if (h1s.length !== 1) errors.push(`${r.path}: h1 count=${h1s.length}`);
  else if (!h1s[0].startsWith(r.kw)) errors.push(`${r.path}: h1="${h1s[0]}" does not start with "${r.kw}"`);

  if (!titleMatch || !titleMatch[1].startsWith(r.kw)) errors.push(`${r.path}: title="${titleMatch?.[1]}" does not start with "${r.kw}"`);
  if (!descMatch || !descMatch[1].startsWith(r.kw)) errors.push(`${r.path}: desc="${descMatch?.[1]?.slice(0, 40)}" does not start with "${r.kw}"`);
  if (!contentHtml.includes('nhatrang-watermark.svg') || !contentHtml.includes('나트랑 라이프')) errors.push(`${r.path}: missing watermark`);
  if (!contentHtml.includes('application/ld+json')) errors.push(`${r.path}: missing JSON-LD`);

  for (const bad of forbidden) {
    if (contentHtml.includes(bad)) errors.push(`${r.path}: forbidden "${bad}"`);
  }

  for (const m of contentHtml.matchAll(/href="(\/[^"#?]*)"/g)) {
    allInternalLinks.add(m[1]);
  }
  for (const m of contentHtml.matchAll(/src="(\/[^"?]+)"/g)) {
    allImgSrcs.add(m[1]);
  }
  ok++;
}

// Verify every internal link resolves to 200 and every /media or /nhatrang asset exists
const validPaths = new Set(routes.map(r => r.path));
const brokenLinks = [];
for (const link of allInternalLinks) {
  if (link.startsWith('/@') || link.startsWith('/node_modules') || link.startsWith('/app/') || link.startsWith('/media/') || link.endsWith('.ico') || link.endsWith('.svg') || link.endsWith('.css')) continue;
  if (!validPaths.has(link)) brokenLinks.push(link);
}

const missingAssets = [];
for (const src of allImgSrcs) {
  if (src.startsWith('/media/') || src.startsWith('/nhatrang-')) {
    if (!fs.existsSync(`public${src}`)) missingAssets.push(src);
  }
}

console.log(JSON.stringify({
  totalRoutes: routes.length,
  checked200: ok,
  internalLinkCount: allInternalLinks.size,
  brokenLinks,
  assetCount: allImgSrcs.size,
  missingAssets,
  errorCount: errors.length,
  errors: errors.slice(0, 15),
}, null, 2));
if (errors.length > 0 || brokenLinks.length > 0 || missingAssets.length > 0) process.exit(1);
