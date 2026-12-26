import records from './vietnow-content.json';
import {isActiveCity} from './guide-data';
import { photosFor } from './article-photos';
import landings from './vietnow-landings.json';
import { siteConfig } from './site-config';
import { articleSnippet } from './article-snippet';
export type ContentSection = {title:string; paragraphs?:string[]; bullets?:string[]; table?:{head:string[];rows:string[][]}};
export type VietnowContent = {sourceNumber:number;path:string;kind:string;city:string;category:string;title:string;seoTitle:string;description:string;basis:string;sections:ContentSection[];faq:{q:string;a:string}[];links:{href:string;label:string}[];sourceDocumentDate:string;updatedAt?:string};
export const vietnowContents:VietnowContent[] = (records as VietnowContent[]).filter(a => isActiveCity(a.city));
export const importedMagazines=vietnowContents.filter(a=>a.kind==='magazine');
export const contentAt=(path:string)=>vietnowContents.find(a=>a.path===path);
export function landingAt(path:string){if(!isActiveCity(path.split("/")[1])) return undefined; return (landings as Record<string,{title:string;seoTitle:string;description:string;intro:string;legacyCategoryPath:string}>)[path];}
export function contentMetadata(a:VietnowContent){const description=articleSnippet(a),cover=photosFor(a.path)[0];return {title:a.seoTitle,description,alternates:{canonical:a.path},robots:{index:siteConfig.launchReady,follow:true},openGraph:{title:a.title,description,type:'article' as const,...(cover?{images:[{url:siteConfig.url+cover.src,width:cover.width,height:cover.height,alt:cover.alt}]}:{})}};}
