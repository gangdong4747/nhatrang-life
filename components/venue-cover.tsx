import {PhotoWatermark} from './photo-watermark';
import type { ArticlePhoto } from '@/lib/article-photos';
import {readingPhotoSizes} from '@/lib/photo-layout';

export function VenueCover({photo,compact=false}:{photo:ArticlePhoto;compact?:boolean}){
 const responsive=photo.src.endsWith('-1200.webp');
 return <span className={compact?'venue-cover-frame compact':'venue-cover-frame'}><img className={compact?'venue-cover compact':'venue-cover'}
  src={responsive?photo.src.replace('-1200.webp','-480.webp'):photo.src}
  srcSet={responsive?[480,800,1200].map(width=>`${photo.src.replace('-1200.webp',`-${width}.webp`)} ${width}w`).join(', '):undefined}
  sizes={compact?'76px':readingPhotoSizes}
  width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" decoding="async"/><PhotoWatermark/></span>;
}
