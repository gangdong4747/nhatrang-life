import { CopyAddress } from './copy-address';
import type { VenueBasics } from "@/lib/venue-data";
import { VenueMap } from './venue-map';

export function VenueBasicInfo({basics, cityName, categoryName, venueName, mapAddress}: {basics: VenueBasics; cityName: string; categoryName: string; venueName: string; mapAddress?: string|null}) {
  return <section className="article-section basic-info" id="basic-info">
    <p className="section-label">BASIC INFORMATION</p><h2>업체 기본정보</h2>
    <p>현재 영업시간과 운영 조건은 방문 전에 다시 확인해 주세요.</p>
    <dl className="draft-fields">
      <div><dt>지역</dt><dd>{basics.locationCity ?? cityName}</dd></div>
      <div><dt>업종</dt><dd>{categoryName}</dd></div>
      <div><dt>주소</dt><dd>{mapAddress?<CopyAddress address={mapAddress}/>:basics.address??'확인 중'}</dd></div>
    </dl>
    <VenueMap address={mapAddress??`${cityName} ${venueName} Vietnam`} searchOnly={!mapAddress}/>
    <dl className="draft-fields">
      <div><dt>영업시간</dt><dd>{basics.hours ?? '확인 중'}</dd></div>
      <div><dt>한국어 안내</dt><dd>{basics.korean ?? '확인 중'}</dd></div>
      <div><dt>자료 확인일</dt><dd>{basics.collectedAt}</dd></div>
    </dl>
    <p className="subtle">편집: 호붕플레이</p>
  </section>;
}
