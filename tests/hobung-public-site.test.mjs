import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import worker from '../dist/server/index.js';
const origin='https://vietnam-night-guide.mr-kimmmmm.chatgpt.site';
const env={ASSETS:{fetch:async()=>new Response('Missing',{status:404})}},ctx={waitUntil(){},passThroughOnException(){}};
const fetchPage=path=>worker.fetch(new Request(origin+path),env,ctx);
const categories=['karaoke','massage','barbershop','club','bar','casino','imperial-tour','eco-girl'];
const names=['가라오케','마사지','이발소','클럽','바','카지노','황제투어','에코걸'];
const cities=[['ho-chi-minh','호치민'],['vung-tau','붕따우']];
test('the full public navigation contains only home, two city hubs and 16 categories',async()=>{
 const queue=['/'],seen=new Set();
 while(queue.length){
  const path=queue.shift();if(seen.has(path))continue;seen.add(path);
  const response=await fetchPage(path);assert.equal(response.status,200,path);
  const html=await response.text();
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,path+' one primary heading');
  assert.doesNotMatch(html,/비엣나우|킹맨|VIETNOW|KINGMAN|codex-preview|21곳|30초 핵심 요약|카카오톡|허브글 작성 후 업체별 방문 기록을 차례로 추가합니다\.<\/p><p>/,path);
  assert.doesNotMatch(html,/href="\/(?:magazine|nha-trang|da-nang|hanoi|phu-quoc)(?:\/|")/,path);
  assert.doesNotMatch(html,/href="\/(?:ho-chi-minh|vung-tau)\/(?:tours|restaurants|golf|stays|adult-massage)(?:\/|")/,path);
  assert.doesNotMatch(html,/호치민 건전 마사지|붕따우 건전 마사지/,path);
  for(const [,src] of html.matchAll(/<img[^>]+src="([^"?]+)[^"]*"/g))if(src.startsWith('/'))assert(fs.existsSync('public'+src),path+' missing image '+src);
  assert.match(html,/noindex/,path+' retain global pre-domain preparation setting');
  for(const [,href] of html.matchAll(/href="([^"#]+)"/g)){
   if(!href.startsWith('/')||href.startsWith('//')||href.startsWith('/_')||/\.[a-z]+(?:\?|$)/i.test(href))continue;
   queue.push(new URL(href,origin).pathname);
  }
 }
 assert.equal(seen.size,19);console.log('Verified all 19 navigation pages and their internal links.');
});
test('each regional/category hub has a unique keyword, H1, title and self-canonical',async()=>{
 const keywords=new Set();
 for(const [city,name] of cities){
  for(const [index,category] of [''].concat(categories).entries()){
   const path='/'+city+(category?'/'+category:'');const keyword=name+' '+(category?names[index-1]:'밤문화');
   const html=await (await fetchPage(path)).text();
   assert(!keywords.has(keyword));keywords.add(keyword);
   assert(html.includes('<h1>'+keyword+'</h1>'),path);
   assert(html.includes('<title>'+keyword),path);
   assert(html.includes('rel="canonical" href="'+origin+path+'"'),path);
   if(category){assert(!html.includes('방문 기록을 차례로 올릴게요.'));assert.match(html,/<section class="article-section"><h2>/);assert.match(html,/aria-label="관련 가이드"/);}
  }
 }
 assert.equal(keywords.size,18);
});
test('merged adult massage category URLs permanently redirect to the matching massage hub',async()=>{
 for(const [city] of cities){
  const response=await fetchPage('/'+city+'/adult-massage');
  assert.equal(response.status,308);
  assert.equal(new URL(response.headers.get('location'),origin).pathname,'/'+city+'/massage');
 }
 assert.equal((await fetchPage('/nha-trang/adult-massage')).status,404);
});
test('every previously imported post and sample page is gone, including direct URLs',async()=>{
 const source=JSON.parse(fs.readFileSync(new URL('./fixtures/removed-content-routes.json',import.meta.url),'utf8'));
 const removed=[...source,'/magazine','/magazine/ho-chi-minh','/magazine/vung-tau','/magazine/ho-chi-minh-evening-checklist','/magazine/vung-tau-trip-checklist',...cities.flatMap(([city])=>['tours','restaurants','golf','stays','golf/test-venue','stays/test-venue','stays/hotels','stays/apartments','stays/villas','stays/resorts'].map(p=>'/'+city+'/'+p))];
 for(const path of new Set(removed))assert.equal((await fetchPage(path)).status,404,path);
 console.log('Verified '+new Set(removed).size+' removed article and extra page URLs return 404.');
});
test('old content and venue sources are empty, while brand icons remain available',()=>{
 for(const name of ['vietnow-content.json','vietnow-original-content.json','venue-basics.json','vietnow-extra-venues.json','legacy-url-map.json'])assert.deepEqual(JSON.parse(fs.readFileSync('lib/'+name,'utf8')),[]);
 for(const file of ['favicon.svg','favicon.ico','favicon-32.png','favicon-96.png','apple-touch-icon.png'])assert(fs.existsSync('public/'+file));
 assert.match(fs.readFileSync('public/favicon.svg','utf8'),/호붕플레이/);
 assert(!fs.existsSync('public/site.webmanifest'));
 assert(!fs.existsSync('public/images'));
});
