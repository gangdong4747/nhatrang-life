import records from './vietnow-original-content.json';

export type OriginalBodyBlock =
  | {type:'h2'; text:string; id?:string}
  | {type:'h3'; text:string; id?:string}
  | {type:'paragraph'; text:string; id?:string}
  | {type:'quote'; text:string; id?:string}
  | {type:'list'; items:string[]}
  | {type:'table'; rows:string[][]};

export type OriginalArticle = {
  sourceNumber:number;
  sourceUrl:string;
  sourceTitle:string;
  sourceH1:string;
  sourceDateLabel:string|null;
  bodyMarkdown:string;
  sourceMetaDescription?:string;
  links?:{label:string;href:string;sourceUrl:string;context:string}[];
};

const byNumber = new Map<number,OriginalArticle>((records as OriginalArticle[]).map(record=>[record.sourceNumber,record]));
export const originalAt = (sourceNumber:number) => byNumber.get(sourceNumber);

export function originalLead(article:OriginalArticle):string {
 return originalBlocks(article).find(block=>block.type==='paragraph')?.text??'';
}

export function originalSummary(article:OriginalArticle):string[] {
 const blocks=originalBlocks(article), candidates:string[]=[];
 const sentence=(text:string)=>text.split(/(?<=[.!?])\s+/).find(part=>part.length>=20&&part.length<=220);
 const lead=sentence(originalLead(article));if(lead)candidates.push(lead);
 // Extract one point per section, preserving facts rather than generating claims.
 let section='';let selected=false;
 for(const block of blocks){
  if(block.type==='h2'){section=block.text;selected=false;continue;}
  if(!section||selected||block.type==='h3'||block.type==='table')continue;
  const values=block.type==='list'?block.items:block.text.split('\n');
  const point=values.map(sentence).find(Boolean);
  if(point){candidates.push(point);selected=true;}
 }
 for(const block of blocks){
  if(block.type==='paragraph'||block.type==='quote')candidates.push(...block.text.split('\n').map(sentence).filter((x):x is string=>!!x));
 }
 return [...new Set(candidates)].slice(0,5);
}

const cachedBlocks = new WeakMap<OriginalArticle,OriginalBodyBlock[]>();
export function originalBlocks(article:OriginalArticle):OriginalBodyBlock[] {
  const cached=cachedBlocks.get(article);
  if(cached)return cached;
  const blocks:OriginalBodyBlock[]=[];
  let list:string[]=[];
  let rows:string[][]=[];
  let quote:string[]=[];
  const flush=()=>{
    if(list.length){blocks.push({type:'list',items:list});list=[];}
    if(rows.length){blocks.push({type:'table',rows});rows=[];}
    if(quote.length){blocks.push({type:'quote',text:quote.join('\n')});quote=[];}
  };
  let heading=0;
  for(const rawLine of article.bodyMarkdown.split('\n')){
    const line=rawLine.trim();
    if(!line){flush();continue;}
    if(line.startsWith('## ')){flush();blocks.push({type:'h2',text:line.slice(3),id:`original-${article.sourceNumber}-${heading++}`});continue;}
    if(line.startsWith('### ')){flush();blocks.push({type:'h3',text:line.slice(4)});continue;}
    if(/^\s*\*\s+/.test(rawLine)){if(rows.length||quote.length)flush();list.push(line.replace(/^\*\s+/,''));continue;}
    if(line.startsWith('>')){if(list.length||rows.length)flush();quote.push(line.replace(/^>\s?/,'').trim());continue;}
    const cells=line.split(/\s*\|\s*/);
    const linkedProse=(article.links??[]).some(link=>link.label.includes('|')&&line.includes(link.label));
    if(cells.length>1&&!linkedProse){
      if(list.length||quote.length)flush();
      if(!cells.every(cell=>/^:?-{2,}:?$/.test(cell)))rows.push(cells);
      continue;
    }
    flush();
    blocks.push({type:'paragraph',text:line});
  }
  flush();
  cachedBlocks.set(article,blocks);
  return blocks;
}
