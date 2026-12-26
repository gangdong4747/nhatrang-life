import type { VietnowContent } from './vietnow-content';
import {originalAt,originalLead} from './vietnow-original';

// Keep the search description and visible lead grounded in the article's own record.
// Google may choose a different excerpt for a particular query.
export function articleSnippet(article: VietnowContent): string {
  const original=originalAt(article.sourceNumber);
  if(original)return original.sourceMetaDescription??originalLead(original);
  const topic = article.title.split('｜')[0].trim();
  const detail = article.description
    .replace(/^.*?기준 위치·가격·이용 방식과 이용 정보를 정리했습니다\.\s*/, '')
    .replace(/\s*가격과 운영 조건은 방문 전 최신 내용을 다시 확인하세요\.\s*$/, '')
    .trim();
  let result = detail ? `${topic}. ${detail}` : article.description;
  const facts = article.sections.find(section=>section.title.includes('30초 핵심 요약'))?.bullets ?? [];
  for (const fact of facts.slice(0,2)) {
    const sentence = /[.!?]$/.test(fact) ? fact : `${fact}.`;
    if (result.length >= 125 || result.includes(fact) || `${result} ${sentence}`.length > 185) break;
    result += ` ${sentence}`;
  }
  return result;
}
