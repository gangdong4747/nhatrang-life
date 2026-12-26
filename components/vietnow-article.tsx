import {ArticleGallery} from './article-gallery';
import {ArticleTable} from './article-table';
import { LastUpdated } from './last-updated';
import { modifiedAt } from '@/lib/page-revisions';
import { CopyAddress } from './copy-address';
import { isMagazineRegion, regionMagazinePath } from "@/lib/magazine-index";
import Link from 'next/link';
import { SiteBrand } from './site-brand';
import { cities, categories, siteUrl, type CitySlug, type CategorySlug } from '@/lib/guide-data';
import type { VietnowContent } from '@/lib/vietnow-content';
import { articleSnippet } from '@/lib/article-snippet';
import { VenueMap } from './venue-map';
import { locationForPath } from '@/lib/venue-location';
import { venues, venuePath } from '@/lib/venue-data';
import { photosFor } from '@/lib/article-photos';
import { ArticlePhoto } from './article-photo';
import { originalAt } from '@/lib/vietnow-original';
import { OriginalArticleBody } from './original-article-body';

export function VietnowBody({content:a}:{content:VietnowContent}){
 const original=originalAt(a.sourceNumber);
 if(original)return <OriginalArticleBody content={a} original={original}/>;
 const roomPhotos=photosFor(a.path).filter(p=>p.placement!=='hero');
 return <div className="vietnow-content">
  <div className="content-provenance"><b>{a.basis}</b><p>편집: 호붕플레이</p></div>
  <nav className="draft-toc" aria-label="본문 목차">{a.sections.map((s,i)=><a href={`#content-${a.sourceNumber}-${i}`} key={s.title}>{s.title}</a>)}<>{roomPhotos.length>0&&<a href={`#rooms-${a.sourceNumber}`}>사진으로 보는 룸과 시설</a>}</><a href={`#faq-${a.sourceNumber}`}>자주 묻는 질문</a></nav>
  {a.sections.map((s,i)=><section className="article-section" id={`content-${a.sourceNumber}-${i}`} key={s.title}>
   <h2>{s.title}</h2>{s.paragraphs?.map(p=><p key={p}>{p}</p>)}{s.bullets&&<ul className="content-list">{s.bullets.map(p=><li key={p}>{p}</li>)}</ul>}
   {s.table&&<ArticleTable head={s.table.head} rows={s.table.rows} label={s.title}/>}
  </section>)}
  {roomPhotos.length>0&&<section className="article-section" id={`rooms-${a.sourceNumber}`}><h2>사진으로 보는 룸과 시설</h2><ArticleGallery photos={roomPhotos}/></section>}
  <section className="article-section" id={`faq-${a.sourceNumber}`}><h2>자주 묻는 질문</h2>{a.faq.map(f=><div className="answer-block article-faq-card" key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}</section>
  <p className="source-note">표시된 방문일과 정보 기준을 참고해 주세요. 가격·영업시간·메뉴 구성은 변경될 수 있습니다.</p>
  {a.links.length>0&&<section className="article-section"><h2>관련 글과 업체 정보</h2><div className="related-grid">{isMagazineRegion(a.city)&&<Link href={regionMagazinePath(a.city)}>{cities[a.city as CitySlug].name} 매거진</Link>}{a.links.map(l=><Link key={l.href} href={l.href}>{l.label}</Link>)}</div></section>}
 </div>;
}
export function VietnowArticle({content:a}:{content:VietnowContent}){
 const city=cities[a.city as CitySlug],category=categories[a.category as CategorySlug];
 const address=a.kind==='venue'?locationForPath(a.path):null;
 const venueName=venues.find(v=>venuePath(v)===a.path)?.name??a.title;
 const photos=photosFor(a.path),hero=photos.find(p=>p.placement==='hero');
 const crumbs=[{name:'홈',url:siteUrl},{name:city.name,url:siteUrl+'/'+a.city}, ...(a.kind==='venue'?[{name:category.name,url:siteUrl+'/'+a.city+'/'+a.category}]:[{name:city.name+' 매거진',url:siteUrl+regionMagazinePath(a.city)}]),{name:a.title,url:siteUrl+a.path}];
 const breadcrumbSchema={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map((item,i)=>({'@type':'ListItem',position:i+1,name:item.name,item:item.url}))};
 const articleSchema={"@context":"https://schema.org","@type":"Article",headline:a.title,description:a.description,...(photos.length?{image:photos.map(p=>siteUrl+p.src)}:{}),mainEntityOfPage:siteUrl+a.path,dateModified:modifiedAt(a.path),author:{"@type":"Organization",name:"호붕플레이"},publisher:{"@type":"Organization",name:"호붕플레이"}};
 return <main className="detail-page">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify([articleSchema,breadcrumbSchema]).replace(/</g,"\\u003c")}}/>
  <header className="guide-header"><SiteBrand/><Link href={'/'+a.city}>{city.name} 전체</Link></header>
  <nav className="breadcrumb" aria-label="경로"><Link href="/">홈</Link><span>/</span><Link href={'/'+a.city}>{city.name}</Link><span>/</span>{a.kind==='venue'?<Link href={`/${a.city}/${a.category}`}>{category.name}</Link>:<><Link href="/magazine">매거진</Link><span>/</span><Link href={regionMagazinePath(a.city)}>{city.name} 매거진</Link></>}<span>/</span><b>{a.title}</b></nav>
  <article className="article-shell"><header className="article-header"><p className="section-label">HOBUNG PLAY · {a.kind==='venue'?'업체 기록':'여행 가이드'}</p><h1>{a.title}</h1><p className="article-lead">{articleSnippet(a)}</p><LastUpdated path={a.path}/></header>{hero&&<ArticlePhoto photo={hero} priority/>}{a.kind==='venue'&&<section className="article-section" aria-label="업체 위치"><h2>주소와 지도</h2>{address?<CopyAddress address={address}/>:<p>정확한 주소를 확인 중입니다. 아래 지도는 업체명 검색 결과입니다.</p>}<VenueMap address={address??`${city.name} ${venueName} Vietnam`} searchOnly={!address}/></section>}<VietnowBody content={a}/></article>
 </main>;
}
