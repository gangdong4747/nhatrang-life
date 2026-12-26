import { venueReviews } from "@/lib/venue-review-data";
export function VenueReviewSection({venueKey}: {venueKey: string}) {
  const review = venueReviews[venueKey];
  return <section className="article-section" id="my-review">
    <p className="section-label">HOBUNG NOTES</p><h2>호붕플레이 방문 기록</h2>
    {review ? <>
      <p className="subtle">작성: {review.author} · 방문일 {review.visitedAt} · 확인일 {review.checkedAt}</p>
      <h3>좋았던 점</h3><p>{review.good}</p><h3>아쉬웠던 점</h3><p>{review.lessGood}</p>
      {review.body.split(/\n\s*\n/).map((p,i)=><p key={i} style={{whiteSpace:"pre-wrap"}}>{p}</p>)}
      <p className="subtle">광고·협찬: {review.disclosure}</p>
    </> : <p>아직 등록된 방문 기록이 없습니다.</p>}
  </section>;
}
