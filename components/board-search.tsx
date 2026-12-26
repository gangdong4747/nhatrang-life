'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { SearchEntry } from '@/lib/nhatrang';

export function BoardSearch({ entries }: { entries: SearchEntry[] }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLFormElement>(null);
  const router = useRouter();

  const normalized = query.trim().toLowerCase().replace(/\s+/g, '');

  const hits = normalized
    ? entries
        .filter(item => item.keywords.replace(/\s+/g, '').includes(normalized) || item.title.toLowerCase().replace(/\s+/g, '').includes(normalized))
        .sort((a, b) => {
          const at = a.title.toLowerCase().replace(/\s+/g, '');
          const bt = b.title.toLowerCase().replace(/\s+/g, '');
          const aExact = at === normalized ? 0 : at.startsWith(normalized) ? 1 : at.includes(normalized) ? 2 : 3;
          const bExact = bt === normalized ? 0 : bt.startsWith(normalized) ? 1 : bt.includes(normalized) ? 2 : 3;
          return aExact - bExact;
        })
        .slice(0, 8)
    : [];

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (hits[0]) {
      setOpen(false);
      router.push(hits[0].href);
    }
  }

  return (
    <form className="nt-search" role="search" ref={rootRef} onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="nt-search-input">
        나트랑 업체·카테고리 검색
      </label>
      <input
        id="nt-search-input"
        type="search"
        value={query}
        onFocus={() => setOpen(true)}
        onChange={e => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onKeyDown={e => {
          if (e.key === 'Escape') setOpen(false);
        }}
        placeholder="업체명·카테고리·지역 검색"
        autoComplete="off"
      />
      <button type="submit">검색</button>
      {open && normalized ? (
        <div className="nt-search-panel" role="region" aria-label="검색 결과">
          {hits.length > 0 ? (
            <ul>
              {hits.map(item => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    onClick={() => {
                      setQuery('');
                      setOpen(false);
                    }}
                  >
                    <span className={`search-badge ${item.kind}`}>
                      {item.kind === 'category' ? '카테고리' : '업체'}
                    </span>
                    <span className="search-copy">
                      <b>{item.title}</b>
                      <small>{item.sub}</small>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="nt-search-empty">검색 결과가 없어요. 업체명이나 지역을 다시 확인해 주세요.</p>
          )}
        </div>
      ) : null}
    </form>
  );
}
