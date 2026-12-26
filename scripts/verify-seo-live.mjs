const robots = await (await fetch('http://127.0.0.1:5173/robots.txt')).text();
const sm = await (await fetch('http://127.0.0.1:5173/sitemap.xml')).text();
console.log('=== robots.txt ===\n' + robots.trim());
console.log('=== sitemap ===', sm.match(/<lastmod>[^<]+<\/lastmod>/)?.[0], 'urls:', (sm.match(/<loc>/g) || []).length);

for (const p of ['/', '/karaoke', '/karaoke/anova-karaoke', '/casino', '/casino/riviera-casino']) {
  const html = await (await fetch('http://127.0.0.1:5173' + p)).text();
  const visible = html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<[^>]+>/g, ' ');
  console.log(p, {
    y2027_visible: (visible.match(/2027/g) || []).length,
    y2015_visible: (visible.match(/2015/g) || []).length,
    y2026_visible: (visible.match(/2026/g) || []).length,
    robotsMeta: html.match(/<meta name="robots" content="([^"]+)"/)?.[1],
    datePublished: html.match(/"datePublished":"([^"]+)"/)?.[1],
    dateModified: html.match(/"dateModified":"([^"]+)"/)?.[1],
    bizType: html.match(/"@type":"(EntertainmentBusiness|DaySpa|BarberShop|NightClub|BarOrPub|Casino)"/)?.[1],
  });
}
