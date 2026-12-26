import Link from 'next/link';
import { listingsFor } from '@/lib/venue-listing';
import { VenueCover } from './venue-cover';
export function VenueListingCards({city,category}:{city:string;category?:string}){
  return <div className="venue-listing-cards">{listingsFor(city,category).map(v=><Link href={v.path} key={v.path}>{v.cover&&<VenueCover photo={v.cover}/>}<strong>{v.name}</strong><p>{v.summary}</p><span>상세 보기 →</span></Link>)}</div>;
}
