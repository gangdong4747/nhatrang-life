import { type CategorySlug, type CitySlug } from "./guide-data";

export type VenueBasics = {
  sourceUrl: string;
  collectedAt: string;
  address: string | null;
  hours: string | null;
  korean: string | null;
  locationCity: string | null;
  note: string | null;
};

export type VenueDraft = {
  slug: string;
  name: string;
  city: CitySlug;
  category: CategorySlug;
  classification?: string;
  referenceOnly?: boolean;
  basics?: VenueBasics;
};

// 업체글은 작성된 기록부터 하나씩 추가합니다.
export const venues: VenueDraft[] = [];

export function venuePath(venue: VenueDraft) {
  return `/${venue.city}/${venue.category}/${venue.slug}`;
}

export const venueSections = [
  { id: "overview", title: "업체 소개", fields: ["직접 확인한 업체 특징", "정보 확인 방법과 확인일"] },
  { id: "location", title: "위치와 영업시간", fields: ["현재 주소", "지도 링크", "영업시간", "숙소에서 이동한 방법"] },
  { id: "price", title: "가격과 포함 항목", fields: ["가격 확인일", "인원과 이용시간", "기본요금과 통화", "포함 항목", "별도 비용", "실제 결제 금액"] },
  { id: "facilities", title: "시설과 이용방법", fields: ["직접 확인한 시설", "예약 필요 여부", "입장부터 이용까지의 순서"] },
  { id: "experience", title: "직접 방문한 경험", fields: ["실제 방문일", "좋았던 점", "아쉬웠던 점", "이용 전 알아두면 좋은 점"] },
  { id: "disclosure", title: "정보 확인과 광고 고지", fields: ["직접 방문·업체 문의·공식 자료 구분", "광고·협찬 여부", "다시 확인해야 할 정보"] },
];

export const referenceSections = [
  { id: "overview", title: "업체명과 분류 확인", fields: ["정식 업체명", "일반 업종 분류 확인", "동명 업체 여부"] },
  { id: "sources", title: "정보 출처", fields: ["정보 확인일", "확인된 일반 정보", "추가 확인이 필요한 내용"] },
  { id: "disclosure", title: "작성 기준", fields: ["광고·협찬 여부", "오류 수정 기록"] },
];
