import type {ArticlePhoto as Photo} from '@/lib/article-photos';
import {ArticlePhoto} from './article-photo';

export function ArticleGallery({photos,id}:{photos:Photo[];id?:string}){
 if(!photos.length)return null;
 return <section className="article-gallery" id={id}><div className="gallery-heading"><h2>업체 사진</h2><span>{photos.length}장 · 좌우로 넘겨보세요</span></div>
  <div className="article-gallery-track" tabIndex={photos.length>1?0:undefined} role="region" aria-label="업체 사진 · 좌우로 넘기거나 방향키를 사용하세요">
   {photos.map((photo,index)=><div className="article-gallery-slide" key={photo.id} role="group" aria-label={`${index+1} / ${photos.length}`}><ArticlePhoto photo={photo}/></div>)}
  </div>
 </section>;
}
