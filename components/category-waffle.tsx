import Link from 'next/link';
import {CityPhotoImage} from '@/components/city-photo';
import {categoryBoard, tileCrop} from '@/lib/board-index';
import type {ActiveCitySlug} from '@/lib/guide-data';
import {cityKeyword} from '@/lib/hub-content';

export function CategoryWaffle({city, showHeading = true, featured = false}: {city: ActiveCitySlug; showHeading?: boolean; featured?: boolean}) {
  const items = categoryBoard(city, featured);
  return <section className="waffle-board" aria-label={cityKeyword(city)}>
    {showHeading && <div className="waffle-head"><h2><Link href={`/${city}`}>{cityKeyword(city)}</Link></h2><Link href={`/${city}`}>더보기</Link></div>}
    <div className="waffle-grid">{items.map((item, index) => <Link className="waffle-tile" href={item.href} prefetch={false} key={item.href}>
      <span className="waffle-media"><CityPhotoImage city={city} priority={city === 'ho-chi-minh' && index === 0} variant="tile" position={tileCrop(index)} alt=""/><span className="waffle-label">{item.label}</span></span>
    </Link>)}</div>
  </section>;
}
