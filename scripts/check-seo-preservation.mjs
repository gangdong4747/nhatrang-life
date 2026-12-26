import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import './sync-page-revisions.mjs';
import worker from '../dist/server/index.js';
const require=createRequire(import.meta.url);
const {originalAt,originalLead,originalSummary}=require('../lib/vietnow-original.ts');
const {articleSnippet}=require('../lib/article-snippet.ts');
const articles=JSON.parse(fs.readFileSync(new URL('../lib/vietnow-content.json',import.meta.url)));
const env={ASSETS:{fetch:async()=>new Response('',{status:404})}},ctx={waitUntil(){},passThroughOnException(){}};
const escape=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#x27;');
let count=0;
for(const article of articles){
 const original=originalAt(article.sourceNumber);
 assert.equal(article.seoTitle,original.sourceTitle);
 assert.equal(article.title,original.sourceH1);
 assert.equal(articleSnippet(article),original.sourceMetaDescription??originalLead(original));
 const points=originalSummary(original);assert.equal(points.length,5,article.path);
 for(const point of points)assert(original.bodyMarkdown.includes(point),article.path+' summary must be extractive');
 const html=await (await worker.fetch(new Request('https://vietnam-night-guide.mr-kimmmmm.chatgpt.site'+article.path),env,ctx)).text();
 assert(html.includes('name="description" content="'+escape(articleSnippet(article))+'"'),article.path+' metadata');
 for(const link of original.links??[]){
  assert(html.includes('href="'+escape(link.href)+'">'+escape(link.label)+'</a>'),article.path+' contextual link '+link.label);count++;
 }
}
const source=originalAt(7);const edited={...source,bodyMarkdown:'실제 방문 후 확인한 C코스 가격은 1인 230만동입니다.\n'+source.bodyMarkdown};
assert.notDeepEqual(originalSummary(edited),originalSummary(source),'editing original changes extracted summary');
console.log('Verified 46 titles, H1s, source-based descriptions, five-point summaries and '+count+' contextual links.');
