export type VenueReview = {
  visitedAt: string;
  checkedAt: string;
  author: string;
  good: string;
  lessGood: string;
  body: string;
  disclosure: string;
};

// 키는 "도시/업종/업체". 실제 사용자가 제공한 후기만 여기에 추가합니다.
// 예시 후기를 실제 방문 기록처럼 채우지 않습니다.
export const venueReviews: Record<string, VenueReview> = {};
