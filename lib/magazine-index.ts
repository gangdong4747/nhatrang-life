import { magazineArticles } from './magazine-data';
import { importedMagazines, contentAt } from './vietnow-content';
import { articleSnippet } from './article-snippet';
import { activeCities as cities, type ActiveCitySlug } from './guide-data';
export const magazineEntries = [
 ...importedMagazines.map(a=>({path:a.path,title:a.title,description:articleSnippet(a),city:a.city as ActiveCitySlug,kind:'호붕플레이 가이드'})),
 ...magazineArticles.filter(a=>!contentAt('/magazine/'+a.slug)).map(a=>({path:'/magazine/'+a.slug,title:a.title,description:a.summary,city:a.city as ActiveCitySlug,kind:a.kind})),
];
export const magazineRegions=Object.keys(cities) as ActiveCitySlug[];
export const isMagazineRegion=(slug:string):slug is ActiveCitySlug=>magazineRegions.includes(slug as ActiveCitySlug);
export const regionMagazinePath=(city:string)=>'/magazine/'+city;
const regionalIntros:Record<ActiveCitySlug,string>={
 'ho-chi-minh':'호치민의 여행 일정과 업체 이용 전 확인사항을 모았습니다. 직접 방문한 후기는 확인된 기록부터 추가합니다.',
 'vung-tau':'붕따우 여행 준비와 숙소 선택, 저녁 일정의 확인사항을 모았습니다. 업체별 방문 기록은 확인 후 추가합니다.',
};
export function magazineIntro(city:ActiveCitySlug){return regionalIntros[city];}
