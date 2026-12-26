import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import ts from 'typescript';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const require=createRequire(import.meta.url);
require.extensions['.ts']=(module,filename)=>{
 const compiled=ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true,target:ts.ScriptTarget.ES2022}}).outputText;
 module._compile(compiled.replace(/require\("(\.[^"]+)"\)/g,(match,relative)=>fs.existsSync(path.resolve(path.dirname(filename),relative+'.ts'))?`require("${relative}.ts")`:match),filename);
};
const {activeCities,categories,categoryOrder}=require('../lib/guide-data.ts');
const {homeContent}=require('../lib/home-content.ts');
const {siteConfig}=require('../lib/site-config.ts');
const {editorProfile}=require('../lib/editor-profile.ts');
const {cityPhotos}=require('../lib/city-photos.ts');
const {hubContents,cityHubContents,categoryKeyword,categoryNote,cityKeyword}=require('../lib/hub-content.ts');
const {venues,venuePath}=require('../lib/venue-data.ts');
const digest=value=>crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');
export function currentModel(){return {cities:activeCities,categories,categoryOrder,homeContent,editorProfile,cityPhotos,hubContents,cityHubContents,venues};}
export function collectSnapshots(model=currentModel()){
 const m=model,result={};
 result['/']={homeContent:m.homeContent,editorProfile:m.editorProfile,photos:m.cityPhotos,cities:m.cities,categoryOrder:m.categoryOrder,siteTitle:siteConfig.title,description:siteConfig.homeDescription};
 for(const [city,cityData] of Object.entries(m.cities)){
  result['/'+city]={index:require('../lib/city-index.json')[city],keyword:cityKeyword(city),cityData,photo:m.cityPhotos[city],content:m.cityHubContents[city]??null,categories:m.categoryOrder.map(key=>({key,keyword:categoryKeyword(city,key),note:categoryNote(key)}))};
  for(const category of m.categoryOrder){const route=`/${city}/${category}`;result[route]={keyword:categoryKeyword(city,category),photo:m.cityPhotos[city],content:m.hubContents[route]??null,venues:m.venues.filter(v=>v.city===city&&v.category===category)};}
 }
 for(const venue of m.venues)result[venuePath(venue)]={venue};
 return result;
}
export function reconcile(snapshots,previous,now){
 const next={};
 for(const [route,snapshot] of Object.entries(snapshots)){
  const hash=digest(snapshot),old=previous[route];
  next[route]=old?.hash===hash?old:{hash,updatedAt:now};
 }
 return next;
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const file=path.join(root,'lib/page-revisions.json');
 const previous=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{};
 const now=new Date().toISOString();
 const next=reconcile(collectSnapshots(),previous,now);
 const changed=Object.keys(next).filter(p=>next[p].hash!==previous[p]?.hash);
 fs.writeFileSync(file,JSON.stringify(next,null,2)+'\n');
 console.log(`Content revisions: ${changed.length} changed / ${Object.keys(next).length} pages; unchanged dates retained.`);
}
