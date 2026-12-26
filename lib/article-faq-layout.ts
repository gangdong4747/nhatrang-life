import type {OriginalBodyBlock} from './vietnow-original';

/** Group existing question/answer blocks without rewriting or dropping text. */
export function articleFaqLayout(blocks:OriginalBodyBlock[]){
 const groups=new Map<number,{question:string;answers:OriginalBodyBlock[]}>(),skip=new Set<number>();
 let faq=false;
 for(let index=0;index<blocks.length;index++){
  const block=blocks[index];
  if(block.type==='h2'){faq=/FAQ|자주.*질문/i.test(block.text);continue;}
  const question=(faq&&block.type==='h3')||(block.type==='paragraph'&&/^Q\s*\d*[.．:：)\s]/i.test(block.text));
  if(!question||!('text' in block))continue;
  const answers:OriginalBodyBlock[]=[];let next=index+1;
  for(;next<blocks.length;next++){
   const candidate=blocks[next];
   if(candidate.type==='h2'||candidate.type==='h3'||(candidate.type==='paragraph'&&/^Q\s*\d*[.．:：)\s]/i.test(candidate.text)))break;
   answers.push(candidate);
  }
  if(!answers.length)continue;
  groups.set(index,{question:block.text,answers});
  for(let cursor=index+1;cursor<next;cursor++)skip.add(cursor);
  index=next-1;
 }
 return {groups,skip};
}
