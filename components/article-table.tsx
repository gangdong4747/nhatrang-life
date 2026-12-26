import type {OriginalArticle} from '@/lib/vietnow-original';
import {OriginalInline} from './original-inline';

export function ArticleTable({head,rows,original,label='가격 및 이용 정보'}:{head:string[];rows:string[][];original?:OriginalArticle;label?:string}){
 const inline=(text:string)=>original?<OriginalInline text={text} original={original}/>:text;
 if(!rows.length)return <p>{inline(head.join(' | '))}</p>;
 return <div className={'article-data-table'+(head.length>3?' is-wide':'')}>
  <table aria-label={label}>
   <thead><tr>{head.map((cell,index)=><th scope="col" key={index}>{inline(cell)}</th>)}</tr></thead>
   <tbody>{rows.map((row,index)=><tr key={index}>{row.map((cell,column)=><td key={column} data-label={head[column]??''} className={column===0?'table-item-name':/가격|금액|비용|요금|주대/.test(head[column]??'')?'table-item-price':''}><span>{inline(cell)}</span></td>)}</tr>)}</tbody>
  </table>
 </div>;
}
