import {cityPhotos} from '@/lib/city-photos';
export function PhotoAttribution(){
 return <details className="photo-attribution" id="photo-attribution"><summary>사진 정보</summary><div>
  <p>지역 대표사진의 원저작자와 이용 조건입니다. 사진 중앙의 호붕플레이 표시는 사이트 브랜드 워터마크이며, 촬영자 표시는 아닙니다.</p>
  <ul>{Object.values(cityPhotos).map(photo=><li key={photo.src}><a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.name} 지역 사진</a> · {photo.author} · <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a><br/><small>크기·형식 조정, 화면에 맞춘 일부 잘림 및 호붕플레이 워터마크 표시</small></li>)}</ul>
 </div></details>;
}
