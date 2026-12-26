import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import worker from '../dist/server/index.js';

const read=async name=>JSON.parse(await readFile(new URL('../lib/'+name,import.meta.url),'utf8'));
const [content,originals,mappings]=await Promise.all([
 read('vietnow-content.json'),
 read('vietnow-original-content.json'),
 read('legacy-url-map.json'),
]);
const paths=new Set(content.map(article=>article.path));
const mapped=new Set();
const env={ASSETS:{fetch:async()=>new Response('Not found',{status:404})}};
const fetchPath=path=>worker.fetch(new Request('https://vietnam-night-guide.mr-kimmmmm.chatgpt.site'+path),env,{waitUntil(){},passThroughOnException(){}});

assert.equal(content.length,46,'all identified existing posts have target records');
assert.equal(originals.length,46,'all 46 identified posts have full original bodies');
assert.equal(new Set(originals.map(article=>article.sourceNumber)).size,46,'no duplicate original bodies');
assert.equal(mappings.length,56,'posts and existing category URLs are accounted for');
for(const mapping of mappings){
 const key=decodeURIComponent(mapping.sourcePath);
 assert(!mapped.has(key),'duplicate original URL '+key);
 mapped.add(key);
 const redirect=await fetchPath(mapping.sourcePath);
 assert.equal(redirect.status,308,mapping.sourcePath);
 assert.equal(new URL(redirect.headers.get('location')).pathname,mapping.destination,mapping.sourcePath);
}
for(const original of originals){
 const target=content.find(article=>article.sourceNumber===original.sourceNumber);
 assert(target&&paths.has(target.path),original.sourceUrl);
 assert.equal(target.title,original.sourceH1);
 const response=await fetchPath(target.path);
 assert.equal(response.status,200,target.path);
 const html=await response.text();
 const visible=html.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'").replace(/\s+/g,' ');
 assert(html.includes('noindex'),target.path);
 assert(html.includes(original.bodyMarkdown.split('\n')[0].slice(0,30)),target.path);
 for(const heading of original.bodyMarkdown.matchAll(/^## (.+)$/gm))assert(html.includes(heading[1]),target.path+' heading '+heading[1]);
 for(const line of original.bodyMarkdown.split('\n')){
  const text=line.trim().replace(/^#{2,3}\s+|^\*\s+|^>\s?/,'').trim();
  if(!text||text==='>'||text.includes('|'))continue;
  assert(visible.includes(text.replace(/\s+/g,' ')),target.path+' missing original line: '+text.slice(0,60));
 }
}
console.log(`Verified ${mappings.length} old URL redirects and ${originals.length} migrated full-text pages; launch remains noindex.`);
