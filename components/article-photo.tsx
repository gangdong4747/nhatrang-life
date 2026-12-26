import {PhotoWatermark} from './photo-watermark';
import type { ArticlePhoto as Photo } from '@/lib/article-photos';
import {readingPhotoSizes} from '@/lib/photo-layout';

export function ArticlePhoto({photo, priority=false}:{photo:Photo; priority?:boolean}) {
  const responsive=photo.src.endsWith('-1200.webp');
  return <figure className={photo.width<480?'article-photo small':'article-photo'}>
    <div className="article-photo-media">
      <img src={responsive?photo.src.replace('-1200.webp','-800.webp'):photo.src}
        srcSet={responsive?[480,800,1200].map(w=>`${photo.src.replace('-1200.webp',`-${w}.webp`)} ${w}w`).join(', '):undefined}
        sizes={photo.width<480?'260px':readingPhotoSizes}
        width={photo.width} height={photo.height} alt={photo.alt}
        loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'} decoding="async" />
      <PhotoWatermark/>
    </div>
    <figcaption>{photo.caption}</figcaption>
  </figure>;
}
