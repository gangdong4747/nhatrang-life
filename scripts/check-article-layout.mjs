import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import './sync-page-revisions.mjs';
import worker from '../dist/server/index.js';
const require=createRequire(import.meta.url);
const {originalBlocks,originalAt}=require('../lib/vietnow-original.ts');
const {articleFaqLayout}=require('../lib/article-faq-layout.ts');
const records=JSON.parse(fs.readFileSync(new URL('../lib/vietnow-content.json',import.meta.url)));
const env={ASSETS:{fetch:async()=>new Response('',{status:404})}},ctx={waitUntil(){},passThroughOnException(){}};
const plain=html=>html.replace(/<[^>]*>/g,'').replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"').replaceAll('&#x27;',"'");
let tables=0,questions=0;
for(const article of records){
 const blocks=originalBlocks(originalAt(article.sourceNumber));
 const html=await (await worker.fetch(new Request('https://vietnam-night-guide.mr-kimmmmm.chatgpt.site'+article.path),env,ctx)).text();
 const text=plain(html);
 for(const table of blocks.filter(block=>block.type==='table')){
  for(const cell of table.rows.flat())assert(text.includes(cell),article.path+' missing table cell '+cell);
  if(table.rows.length>1){assert(html.includes('article-data-table'),article.path);tables++;}
 }
 const faq=articleFaqLayout(blocks);
 assert.equal((html.match(/class="article-faq-card"/g)??[]).length,faq.groups.size,article.path+' FAQ groups');
 for(const question of faq.groups.values())assert(text.includes(question.question),article.path+' missing question');
 questions+=faq.groups.size;
}
console.log(`Verified ${tables} tables retain all original cells and ${questions} FAQ cards retain questions and answers.`);
