import Link from 'next/link';
import { BoardSearch } from '@/components/board-search';
import { ContactFloat } from '@/components/contact-float';
import { SiteBrand } from '@/components/site-brand';
import { editorProfile } from '@/lib/editor-profile';
import { allHubs, categoryOrder, featuredCategories, getSearchIndex } from '@/lib/nhatrang';
import { siteConfig } from '@/lib/site-config';

export function MagazineShell({ children }: { children: React.ReactNode }) {
  const searchEntries = getSearchIndex();

  return (
    <div className="nt-app" id="top">
      <header className="site-header">
        <div className="container header-inner">
          <SiteBrand />
          <nav className="desktop-nav" aria-label="주요 카테고리">
            {featuredCategories.map(slug => (
              <Link key={slug} href={`/${slug}`} prefetch={false}>
                {allHubs[slug].label}
              </Link>
            ))}
            <Link href="/#all-categories" className="nav-all">
              전체 8개
            </Link>
          </nav>
          <BoardSearch entries={searchEntries} />
        </div>
        <nav className="sub-nav" aria-label="나트랑 전체 카테고리">
          <div className="container sub-nav-list">
            {categoryOrder.map(slug => (
              <Link key={slug} href={`/${slug}`} prefetch={false}>
                {allHubs[slug].label}
              </Link>
            ))}
            <Link href="/#nara-note" className="sub-nav-editor">
              나라팀장 소개
            </Link>
          </div>
        </nav>
      </header>

      <div className="nt-body">{children}</div>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <SiteBrand />
            <p className="footer-desc">
              2015년 3월부터 나트랑에 살고 있는 현지 교민{' '}
              <Link href="/#nara-note">{editorProfile.name}</Link>의 나트랑 가이드입니다.
            </p>
          </div>
          <nav className="footer-nav" aria-label="하단 카테고리 메뉴">
            <Link href="/">나트랑 밤문화 홈</Link>
            {categoryOrder.map(slug => (
              <Link key={slug} href={`/${slug}`} prefetch={false}>
                나트랑 {allHubs[slug].label}
              </Link>
            ))}
          </nav>
          <p className="footer-legal">
            {siteConfig.name} · 가격과 영업시간은 현지 사정에 따라 달라질 수 있으니 방문 전 최신 기준을 확인해 주세요. 만 19세 미만은 이용할 수 없습니다.
          </p>
        </div>
      </footer>
      <ContactFloat />
    </div>
  );
}
