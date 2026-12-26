'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';

type MenuGroup = {city: string; name: string; href: string; links: {href: string; title: string}[]};

export function BoardMenu({groups}: {groups: MenuGroup[]}) {
  const path = usePathname();
  return <nav className="board-menu" aria-label="카테고리 메뉴">{groups.map(group => <div className="board-menu-group" key={group.city}>
    <Link href={group.href} aria-current={path === group.href ? 'page' : undefined}>{group.name}</Link>
    <ul>{group.links.map(link => <li key={link.href}><Link href={link.href} prefetch={false} aria-current={path === link.href ? 'page' : undefined}>{link.title}</Link></li>)}</ul>
  </div>)}<Link className="board-menu-editor" href="/#hobung-team">호붕팀장</Link></nav>;
}
