import Link from 'next/link';
import {categoryBoard, guideDate} from '@/lib/board-index';
import {activeCitySlugs} from '@/lib/guide-data';
import {cityKeyword} from '@/lib/hub-content';

export function GuideRail() {
  return <aside className="guide-rail" aria-label="가이드 목록">{activeCitySlugs.map(city => <section key={city}>
    <div className="waffle-head"><h2>{cityKeyword(city)}</h2><Link href={`/${city}`}>더보기</Link></div>
    <ul>{categoryBoard(city, true).map(item => <li key={item.href}><Link href={item.href} prefetch={false}><b>{item.title}</b><small>{guideDate(item.href)}</small></Link></li>)}</ul>
  </section>)}</aside>;
}
