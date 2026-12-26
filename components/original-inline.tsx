import Link from 'next/link';
import type {ReactNode} from 'react';
import type {OriginalArticle} from '@/lib/vietnow-original';

export function OriginalInline({text,original}:{text:string;original:OriginalArticle}){
 const links=(original.links??[]).filter(link=>(text.includes(link.context)||text===link.label)&&text.includes(link.label));
 if(!links.length)return <>{text}</>;
 const labels=[...new Set(links.map(link=>link.label))].sort((a,b)=>b.length-a.length);
 const parts:ReactNode[]=[];let cursor=0;
 while(cursor<text.length){
  const next=labels.map(label=>({label,index:text.indexOf(label,cursor)})).filter(item=>item.index>=0).sort((a,b)=>a.index-b.index||b.label.length-a.label.length)[0];
  if(!next){parts.push(text.slice(cursor));break;}
  if(next.index>cursor)parts.push(text.slice(cursor,next.index));
  const link=links.find(link=>link.label===next.label)!;
  parts.push(<Link key={next.index} href={link.href}>{next.label}</Link>);
  cursor=next.index+next.label.length;
 }
 return <>{parts}</>;
}
