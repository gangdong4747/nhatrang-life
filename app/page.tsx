import Link from 'next/link';
import { EditorIntroduction } from '@/components/editor-introduction';
import { NhatrangPhoto } from '@/components/nhatrang-photo';
import { editorProfile } from '@/lib/editor-profile';
import {
  allHubs,
  allVenues,
  categoryOrder,
  featuredCategories,
  getFeaturedVenues,
  getVenuesByCategory,
  homeOverview,
  secondaryCategories,
  venueHref,
} from '@/lib/nhatrang';
import { siteConfig } from '@/lib/site-config';

export default function HomePage() {
  const featuredVenues = getFeaturedVenues();
  const editorId = `${siteConfig.url}/#nara-note`;
  const orgId = `${siteConfig.url}/#org`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: siteConfig.name,
        alternateName: siteConfig.alternateName,
        url: siteConfig.url,
        logo: {
          '@type': 'ImageObject',
          url: `${siteConfig.url}/nhatrang-mark.svg`,
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.url}/#website`,
        name: siteConfig.name,
        alternateName: siteConfig.alternateName,
        url: siteConfig.url,
        description: siteConfig.homeDescription,
        inLanguage: 'ko-KR',
        author: { '@id': editorId },
        publisher: { '@id': orgId },
      },
      {
        '@type': 'Person',
        '@id': editorId,
        name: editorProfile.name,
        jobTitle: editorProfile.role,
        description: editorProfile.introduction,
        url: editorId,
      },
      {
        '@type': 'ItemList',
        name: '나트랑 밤문화 8개 카테고리',
        itemListElement: categoryOrder.map((slug, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: allHubs[slug].mainKeyword,
          url: `${siteConfig.url}/${slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: homeOverview.faqs.map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };

  return (
    <main className="nt-home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Coastal Twilight Hero */}
      <section className="hero-wrap">
        <div className="container">
          <div className="hero">
            <div className="hero-copy on-dark">
              <p className="hero-eyebrow">NHA TRANG COASTAL GUIDE</p>
              <h1>{homeOverview.h1}</h1>
              <p className="hero-lead">{homeOverview.heroLead}</p>
              <div className="hero-actions">
                <a href="#all-categories" className="button button-sunset">
                  카테고리 둘러보기
                </a>
                <a href="#featured-venues" className="button button-ghost">
                  대표 업소 보기
                </a>
              </div>
            </div>
            <NhatrangPhoto
              src="/media/hero/nhatrang-coast-1600.webp"
              alt="나트랑 쩐푸 해변과 야경 전경"
              width={1600}
              height={900}
              priority
              className="hero-photo"
              sizes="(max-width: 767px) 94vw, 660px"
            />
          </div>

          <dl className="trust-strip" aria-label="나트랑 라이프 운영 기준">
            <div>
              <dt>현지 거주 경력</dt>
              <dd>나트랑 현지 교민 상주</dd>
            </div>
            <div>
              <dt>정리된 나트랑 업소</dt>
              <dd>{allVenues.length}곳 가격·위치 수록</dd>
            </div>
            <div>
              <dt>운영 카테고리</dt>
              <dd>{categoryOrder.length}개 전문 허브</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Core 4 Categories + Secondary 4 Categories */}
      <section className="section" id="all-categories" aria-labelledby="cat-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">NHA TRANG CATEGORIES</p>
              <h2 id="cat-heading">오늘 밤 나트랑, 어디부터 보실래요?</h2>
            </div>
            <p className="section-sub">
              가장 많이 찾는 핵심 4개 업종을 먼저 정리했고, 아래에서 나머지 4개 카테고리도 바로 열 수 있어요.
            </p>
          </div>

          <div className="category-grid">
            {featuredCategories.map(slug => {
              const hub = allHubs[slug];
              const count = getVenuesByCategory(slug).length;
              return (
                <Link
                  key={slug}
                  href={`/${slug}`}
                  prefetch={false}
                  className="category-card"
                >
                  <NhatrangPhoto
                    src={hub.heroImage}
                    alt={hub.heroAlt}
                    width={960}
                    height={720}
                    sizes="(max-width: 639px) 46vw, (max-width: 1039px) 46vw, 270px"
                  />
                  <div className="category-card-body">
                    <div className="category-title-row">
                      <h3>{hub.mainKeyword}</h3>
                      {count > 0 ? <span className="count-pill">{count}곳</span> : <span className="count-pill">가이드</span>}
                    </div>
                    <p className="category-description">{hub.quick.shortDesc}</p>
                    <span className="card-cta">가격·동선 보기 →</span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="secondary-categories" aria-label="추가 나트랑 카테고리">
            {secondaryCategories.map(slug => {
              const hub = allHubs[slug];
              const count = getVenuesByCategory(slug).length;
              return (
                <Link
                  key={slug}
                  href={`/${slug}`}
                  prefetch={false}
                  className="secondary-cat-card"
                >
                  <NhatrangPhoto
                    src={hub.heroImage}
                    alt={hub.heroAlt}
                    width={960}
                    height={720}
                    className="secondary-thumb"
                    sizes="96px"
                  />
                  <span className="secondary-copy">
                    <b>{hub.mainKeyword}</b>
                    <small>{count > 0 ? `${count}곳 비교 · ` : ''}{hub.quick.area}</small>
                  </span>
                  <span className="secondary-arrow" aria-hidden="true">→</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Curated Venues */}
      <section className="section" id="featured-venues" aria-labelledby="featured-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">CURATED VENUES · 31 PLACES</p>
              <h2 id="featured-heading">나라팀장이 먼저 추천하는 나트랑 대표 업소</h2>
            </div>
            <p className="section-sub">
              가라오케·마사지·클럽·카지노별로 동선과 가격 구조가 뚜렷한 곳부터 골라 담았습니다.
            </p>
          </div>

          <div className="venue-grid">
            {featuredVenues.map(venue => (
              <Link
                key={venue.slug}
                href={venueHref(venue)}
                prefetch={false}
                className="venue-card"
              >
                <NhatrangPhoto
                  src={venue.hero.src}
                  alt={venue.hero.alt}
                  width={venue.hero.width}
                  height={venue.hero.height}
                  sizes="(max-width: 639px) 92vw, (max-width: 1039px) 46vw, 360px"
                />
                <div className="venue-card-body">
                  <div className="venue-tags">
                    <span className="tag-cat">{venue.categoryLabel}</span>
                    <span className="tag-area">{venue.district}</span>
                  </div>
                  <h3>{venue.mainKeyword}</h3>
                  <p className="venue-price">{venue.priceRange}</p>
                  <p className="venue-hours">영업시간 · {venue.operatingHours}</p>
                  <p className="venue-verdict">{venue.verdict}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Resident Note */}
      <EditorIntroduction />

      {/* Area Comparison */}
      <section className="section" id="nhatrang-areas" aria-labelledby="areas-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">NHA TRANG DISTRICTS</p>
              <h2 id="areas-heading">나트랑 4대 권역, 숙소 위치별 이동 기준</h2>
            </div>
          </div>

          <div className="area-grid">
            {homeOverview.areas.map(area => (
              <article key={area.name} className="area-card">
                <span className="area-tag">{area.tag}</span>
                <h3>{area.name}</h3>
                <p>{area.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AIO/GEO FAQ */}
      <section className="section" id="home-faq" aria-labelledby="home-faq-heading">
        <div className="container">
          <div className="prose-wide">
            <p className="eyebrow">QUICK ANSWERS · FAQ</p>
            <h2 id="home-faq-heading">나트랑 밤문화 자주 묻는 질문</h2>
            <div className="faq-list">
              {homeOverview.faqs.map(item => (
                <article key={item.question} className="faq-card">
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
