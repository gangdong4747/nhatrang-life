import Link from 'next/link';
import {activeCities, categoryOrder, categories} from '@/lib/guide-data';

export function ManuscriptText({text}:{text:string}){
 return <>{text.split(/(\[[^\]]+\])/g).map((part,i)=>{
  if(!part.startsWith('['))return part;
  const label=part.slice(1,-1);
  for(const [city,info] of Object.entries(activeCities)){
   const cat=categoryOrder.find(key=>label.startsWith(info.name+' '+categories[key].name));
   if(cat)return <Link key={i} href={'/'+city+'/'+cat} style={{textDecoration:'underline'}}>{label}</Link>;
  }
  return part;
 })}</>;
}
