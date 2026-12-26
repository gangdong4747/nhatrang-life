import {vietnowContents as records} from './vietnow-content';
import { venues, venuePath, type VenueDraft } from './venue-data';
import { photosFor } from './article-photos';
import {originalAt,originalSummary} from './vietnow-original';

export function venueListing(venue:VenueDraft, articles=records){
  const path=venuePath(venue), article=articles.find(a=>a.path===path);
  const original=article?originalAt(article.sourceNumber):undefined;
  const summary=original?originalSummary(original).slice(0,2).join(' '):article ? (article.sections.find(s=>s.title.includes('가격과 비용'))?.paragraphs?.[0] ?? article.description) :
    [venue.basics?.hours?`영업시간 안내: ${venue.basics.hours}`:'', '현재 운영 여부는 방문 전에 확인해 주세요.'].filter(Boolean).join(' ');
  const photos=photosFor(path);
  const cover=photos.find(photo=>photo.placement==='hero')??photos[0]??null;
  return {path,name:venue.name,city:venue.city,category:venue.category,summary,cover};
}
export function listingsFor(city?:string,category?:string){
  return venues.filter(v=>(!city||v.city===city)&&(!category||v.category===category)).map(v=>venueListing(v));
}
