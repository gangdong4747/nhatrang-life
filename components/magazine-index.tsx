import { LastUpdated } from './last-updated';
import { modifiedAt } from '@/lib/page-revisions';
import Link from 'next/link';
import { SiteBrand } from './site-brand';
import { magazineEntries, magazineRegions, regionMagazinePath, magazineIntro } from '@/lib/magazine-index';
import { activeCities as cities, type ActiveCitySlug, siteUrl } from '@/lib/guide-data';
export function MagazineRegionNav({active}:{active?:string}){
 return <nav className="city-pills" aria-label="매거진 지역 선택"><Link href="/magazine" className={active==='all'?'active':''} aria-current={active==='all'?'page':undefined}>전체</Link>{magazineRegions.map(city=><Link key={city} href={regionMagazinePath(city)} className={active===city?'active':''} aria-current={active===city?'page':undefined}>{cities[city].name}</Link>)}</nav>;
}
export function MagazineIndex({city}:{city?:ActiveCitySlug}){
 const entries=city?magazineEntries.filter(a=>a.city===city):magazineEntries;
 const title=city?`${cities[city].name} 매거진`:'전체 매거진';
 const description=city?magazineIntro(city):'지역별 일정과 업체 비교, 방문 기록을 읽어보세요.';
 const path=city?regionMagazinePath(city):'/magazine';
 const schema={'@context':'https://schema.org','@type':'CollectionPage',name:title,description,dateModified:modifiedAt(path),url:siteUrl+path,mainEntity:{'@type':'ItemList',itemListElement:entries.map((a,i)=>({'@type':'ListItem',position:i+1,url:siteUrl+a.path,name:a.title}))}};
 return <main><header className="guide-header"><SiteBrand/>{city&&<Link href={'/'+city}>{cities[city].name} 전체 가이드</Link>}</header>
 <nav className="breadcrumb" aria-label="경로"><Link href="/">홈</Link><span>/</span>{city?<><Link href="/magazine">전체 매거진</Link><span>/</span><b>{cities[city].name}</b></>:<b>매거진</b>}</nav>
 <section className="mag-section"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
 <p className="section-label">HOBUNG PLAY MAGAZINE</p><h1>{title}</h1><p className="subtle">{description}</p><LastUpdated path={path}/><MagazineRegionNav active={city??'all'}/>
 {entries.length>0?<p className="build-note">{entries.length}개의 읽을거리</p>:<div className="draft-notice"><b>매거진 준비 중</b><p>아직 등록된 매거진 글이 없습니다. 여행 가이드와 방문 기록을 차례로 추가하겠습니다.</p>{city&&<Link className="hub-link" href={'/'+city}>{cities[city].name} 지역 가이드 먼저 보기</Link>}</div>}
 {entries.map(a=><Link className="editorial-item" href={a.path} key={a.path}><small>{cities[a.city].name} · {a.kind}</small><h2>{a.title}</h2><p>{a.description}</p></Link>)}
 </section></main>;
}
