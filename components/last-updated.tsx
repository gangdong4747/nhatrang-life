import { siteConfig } from '@/lib/site-config';
import { modifiedAt, displayModifiedAt } from '@/lib/page-revisions';
export function LastUpdated({path}:{path:string}){
  const date=modifiedAt(path);
  return date?<><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"WebPage","@id":siteConfig.url+path+"#webpage",url:siteConfig.url+path,dateModified:date}).replace(/</g,"\\u003c")}}/><p className="last-updated">최종 수정일: <time dateTime={date}>{displayModifiedAt(date)}</time><span> · 베트남 시간</span></p></>:null;
}
