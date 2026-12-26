import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gzipSync} from 'node:zlib';
import worker from '../dist/server/index.js';

test('public pages retain viewport, sized photos and a single priority image',async()=>{
 const env={ASSETS:{fetch:async()=>new Response('Missing',{status:404})}},ctx={waitUntil(){},passThroughOnException(){}};
 for(const path of ['/','/ho-chi-minh','/vung-tau','/ho-chi-minh/karaoke','/vung-tau/massage']){
  const response=await worker.fetch(new Request('https://vietnam-night-guide.mr-kimmmmm.chatgpt.site'+path),env,ctx);
  assert.equal(response.status,200);
  const html=await response.text();
  assert.match(html,/<meta name="viewport" content="width=device-width, initial-scale=1"/);
  const photos=html.match(/<img[^>]+class="city-photo-image"[^>]*>/g)||[];
  assert(photos.length>0);
  assert.equal(photos.filter(p=>/fetchPriority="high"/i.test(p)).length,1,path);
  for(const img of photos){assert.match(img,/width="1200" height="\d+"/);assert.match(img,/srcSet="[^\"]+480w[^\"]+800w[^\"]+1200w"/i);}
  assert.doesNotMatch(html,/<(?:link|script)[^>]+(?:fonts\.googleapis|fonts\.gstatic|googletagmanager|embla)/);
 }
});

test('shared compressed CSS stays below 12KB and unused carousel/table bundles stay out',()=>{
 const assets=fs.readdirSync('dist/client/assets');
 const styles=assets.filter(n=>n.endsWith('.css'));
 const bytes=styles.reduce((total,name)=>total+gzipSync(fs.readFileSync('dist/client/assets/'+name)).length,0);
 assert(bytes<12_000,'Shared CSS gzip size: '+bytes);
 assert(!assets.some(name=>/^(carousel|table)-.*\.js$/.test(name)));
 assert(!fs.existsSync('dist/client/__responsive-qa.html'),'Do not publish the local viewport harness');
});
