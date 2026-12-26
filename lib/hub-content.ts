import notes from './city-notes.json';
import copy from './category-copy.json';
import {editorProfile} from './editor-profile';
import {activeCities, categoryOrder, categories, type ActiveCitySlug, type CategorySlug} from './guide-data';

export type HubSection = {heading: string; paragraphs: string[]};
export type HubContent = {title?:string; description?:string;intro: string; related?: CategorySlug; sections: HubSection[]};

// 카테고리 URL 하나가 해당 메인 키워드의 유일한 허브입니다.
// 원고를 받으면 이 객체에 본문을 추가합니다. 샘플 본문·추천 순위는 만들지 않습니다.
export const hubContents: Record<string, HubContent> = copy as Record<string, HubContent>;
export const cityHubContents: Partial<Record<ActiveCitySlug, HubContent>> = {
 'ho-chi-minh':{...notes[0],sections:notes.flatMap(note=>note.sections)},
 'vung-tau':{
  intro:editorProfile.vungTauIntro,
  sections:[
   {heading:'호치민에서 자주 찾는 가까운 바다',paragraphs:[editorProfile.vungTauTravel]},
  ],
 },
};

const categoryNotes: Record<CategorySlug,string> = {
 karaoke:'한인 KTV·로컬 KTV 비교와 업체별 이용 안내',
 massage:'마사지 종류·코스·시설·비용과 업체별 방문 기록',
 barbershop:'코스 구성·가격과 업체별 방문 기록',
 club:'분위기·입장 조건과 테이블 이용 안내',
 bar:'바 종류·분위기와 업체별 이용 안내',
 casino:'시설 위치·이용 조건과 기본정보',
 'imperial-tour':'일정 구성·포함 항목과 비용 안내',
 'eco-girl':'이용 정보와 확인사항',
};
export const cityKeyword = (city:ActiveCitySlug) => `${activeCities[city].name} 밤문화`;
export const categoryKeyword = (city:ActiveCitySlug, category:CategorySlug) => `${activeCities[city].name} ${categories[category].name}`;
export const hubPath = (city:ActiveCitySlug, category:CategorySlug) => `/${city}/${category}`;
export const categoryNote = (category:CategorySlug) => categoryNotes[category];
export const hubDefinitions = Object.keys(activeCities).flatMap(city=>categoryOrder.map(category=>({city:city as ActiveCitySlug,category,path:hubPath(city as ActiveCitySlug,category),mainKeyword:categoryKeyword(city as ActiveCitySlug,category)})));
