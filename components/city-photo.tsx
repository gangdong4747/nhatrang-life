import {PhotoWatermark} from './photo-watermark';
import {cityPhotos} from '@/lib/city-photos';
import type {ActiveCitySlug} from '@/lib/guide-data';
import {readingPhotoSizes,destinationPhotoSizes,wafflePhotoSizes} from '@/lib/photo-layout';
export function CityPhotoImage({city,priority=false,variant='full',position,alt}:{city:ActiveCitySlug;priority?:boolean;variant?:'card'|'full'|'tile';position?:string;alt?:string}){
 const photo=cityPhotos[city];
 const sizes=variant==='tile'?wafflePhotoSizes:variant==='card'?destinationPhotoSizes:readingPhotoSizes;
 return <><img className="city-photo-image" src={photo.src}
  srcSet={[480,800,1200].map(width=>`${photo.src.replace('-1200.webp',`-${width}.webp`)} ${width}w`).join(', ')}
  sizes={sizes} width={photo.width} height={photo.height} alt={alt??photo.alt}
  loading={priority?'eager':'lazy'} fetchPriority={priority?'high':undefined} decoding="async" style={{objectPosition:position??photo.position}}/><PhotoWatermark/></>;
}
export function CityPhoto({city,compact=false}:{city:ActiveCitySlug;compact?:boolean}){
 return <figure className={'city-photo'+(compact?' city-photo-compact':'')}><div className="city-photo-frame"><CityPhotoImage city={city} priority/></div></figure>;
}
