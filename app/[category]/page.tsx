import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { NhatrangPhoto } from '@/components/nhatrang-photo';
import { RichSection } from '@/components/rich-section';
import { editorProfile } from '@/lib/editor-profile';
import {
  allHubs,
  categoryOrder,
  getGuidesByCategory,
  getHub,
  getVenuesByCategory,
  guideHref,
  isCategory,
  venueHref,
} from '@/lib/nhatrang';
import { siteConfig } from '@/lib/site-config';

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return categoryOrder.map(category => ({ category }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  if (!isCategory(category)) return {};
  const hub = getHub(category);
  const url = `${siteConfig.url}/${category}`;
  return {
    title: hub.metaTitle,
    description: hub.metaDescription,
    alternates: { canonical: `/${category}` },
    robots: { index: siteConfig.launchReady, follow: true },
    openGraph: {
      title: hub.metaTitle,
      description: hub.metaDescription,
      url,
      type: 'article',
      locale: 'ko_KR',
      siteName: siteConfig.name,
      images: [{ url: hub.heroImage, width: 960, height: 720, alt: hub.heroAlt }],
    },
  };
}

export default async function CategoryHubPage({ params }: Props) {
  const { category } = await params;
  if (!isCategory(category)) notFound();

  const hub = getHub(category);
  const venues = getVenuesByCategory(category);
  const guides = getGuidesByCategory(category);
  const otherCategories = categoryOrder.filter(c => c !== category);
  const pageUrl = `${siteConfig.url}/${category}`;

  const editorId = `${siteConfig.url}/#nara-note`;
  const orgId = `${siteConfig.url}/#org`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#page`,
        name: hub.h1,
        url: pageUrl,
        description: hub.metaDescription,
        datePublished: siteConfig.lastUpdatedIso,
        dateModified: siteConfig.lastUpdatedIso,
        inLanguage: 'ko-KR',
        isPartOf: { '@id': `${siteConfig.url}/#website` },
        author: { '@id': editorId, '@type': 'Person', name: editorProfile.name, url: editorId },
        publisher: { '@id': orgId, '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '홈', item: siteConfig.url },
          { '@type': 'ListItem', position: 2, name: hub.mainKeyword, item: pageUrl },
        ],
      },
      ...(venues.length > 0
        ? [
            {
              '@type': 'ItemList',
              name: `${hub.mainKeyword} ${venues.length}곳 목록`,
              numberOfItems: venues.length,
              itemListElement: venues.map((v, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: v.mainKeyword,
                url: `${siteConfig.url}${venueHref(v)}`,
              })),
            },
          ]
        : []),
      ...(hub.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: hub.faqs.map(faq => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: { '@type': 'Answer', text: faq.answer },
              })),
            },
          ]
        : []),
    ],
  };

  const tocItems = [
    ...(venues.length > 0 ? [{ id: 'venues', label: `전체 업소 (${venues.length}곳)` }] : []),
    ...(venues.length > 1 ? [{ id: 'compare', label: '한눈에 가격·위치 비교' }] : []),
    ...hub.sections.map(s => ({ id: s.id, label: s.h2 })),
    ...(hub.faqs.length > 0 ? [{ id: 'faq', label: '자주 묻는 질문' }] : []),
    { id: 'more-categories', label: '다른 나트랑 카테고리' },
  ];

  return (
    <main className="nt-hub">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container">
        <nav className="breadcrumb" aria-label="현재 위치">
          <Link href="/">홈</Link>
          <span aria-hidden="true">/</span>
          <b>{hub.mainKeyword}</b>
        </nav>

        <header className="hub-hero">
          <div className="hub-hero-copy">
            <p className="eyebrow">NHA TRANG {category.toUpperCase()} GUIDE</p>
            <h1>{hub.h1}</h1>
            <p className="article-byline">
              <Link href="/#nara-note">{editorProfile.name}</Link> · {editorProfile.shortLabel} · {hub.updatedAt} 업데이트
            </p>
            <div className="quick-summary-box">
              <p className="summary-lead">{hub.summary}</p>
              <dl className="quick-facts">
                <div>
                  <dt>예상 가격대</dt>
                  <dd>{hub.quick.price}</dd>
                </div>
                <div>
                  <dt>추천 시간대</dt>
                  <dd>{hub.quick.bestTime}</dd>
                </div>
                <div>
                  <dt>주요 권역</dt>
                  <dd>{hub.quick.area}</dd>
                </div>
                <div>
                  <dt>필수 체크</dt>
                  <dd>{hub.quick.caution}</dd>
                </div>
              </dl>
            </div>
          </div>
          <NhatrangPhoto
            src={hub.heroImage}
            alt={hub.heroAlt}
            width={960}
            height={720}
            priority
            className="hub-hero-photo"
            sizes="(max-width: 1039px) 94vw, 440px"
          />
        </header>

        <nav className="hub-toc" aria-label="페이지 목차">
          <div className="jump-toc">
            {tocItems.map(item => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        {guides.length > 0 ? (
          <section className="section hub-guides-section" aria-label="추천 비교 가이드">
            {guides.map(guide => (
              <Link
                key={guide.slug}
                href={guideHref(guide)}
                prefetch={false}
                className="hub-guide-banner"
              >
                <div className="hub-guide-copy">
                  <span className="guide-pill">TOP {guide.ranks.length} 핵심 비교 가이드</span>
                  <h2>{guide.h1}</h2>
                  <p>{guide.metaDescription}</p>
                </div>
                <span className="button button-sunset">TOP {guide.ranks.length} 비교 보기 →</span>
              </Link>
            ))}
          </section>
        ) : null}

        {venues.length > 0 ? (
          <section className="section" id="venues" aria-labelledby="venues-list-heading">
            <div className="section-head">
              <div>
                <p className="eyebrow">VERIFIED LIST · {venues.length} VENUES</p>
                <h2 id="venues-list-heading">
                  {hub.mainKeyword} 전체 업소 {venues.length}곳
                </h2>
              </div>
            </div>
            <div className="venue-grid">
              {venues.map(venue => (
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
          </section>
        ) : null}

        {venues.length > 1 ? (
          <section className="section" id="compare" aria-labelledby="compare-heading">
            <h2 id="compare-heading">{hub.mainKeyword} 가격·위치 한눈에 비교</h2>
            <div className="table-scroll" role="region" aria-label={`${hub.mainKeyword} 비교표`}>
              <table className="article-data-table table-responsive-cards">
                <caption>{hub.mainKeyword} 등록 업소 {venues.length}곳 핵심 비교</caption>
                <thead>
                  <tr>
                    <th scope="col">업체명</th>
                    <th scope="col">권역</th>
                    <th scope="col">가격대</th>
                    <th scope="col">영업시간</th>
                    <th scope="col">상세</th>
                  </tr>
                </thead>
                <tbody>
                  {venues.map(v => (
                    <tr key={v.slug}>
                      <td data-label="업체명" className="cell-primary">
                        <Link href={venueHref(v)} prefetch={false} className="table-link">
                          <b>{v.mainKeyword}</b>
                        </Link>
                      </td>
                      <td data-label="권역">{v.district}</td>
                      <td data-label="가격대" className="num-cell">{v.priceRange}</td>
                      <td data-label="영업시간">{v.operatingHours}</td>
                      <td data-label="상세" className="cell-action">
                        <Link href={venueHref(v)} prefetch={false} className="table-go">
                          보기 →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        <div className="prose hub-prose">
          {hub.sections.map(sec => (
            <section key={sec.id} id={sec.id} className="article-block">
              <h2>{sec.h2}</h2>
              <RichSection content={sec.content} />
            </section>
          ))}

          {hub.faqs.length > 0 ? (
            <section id="faq" className="article-block">
              <h2>{hub.mainKeyword} 자주 묻는 질문</h2>
              <div className="faq-list">
                {hub.faqs.map(item => (
                  <article key={item.question} className="faq-card">
                    <h3>{item.question}</h3>
                    <p>{item.answer}</p>
                  </article>
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <section className="section" id="more-categories" aria-labelledby="more-cat-heading">
          <div className="cross-link-band">
            <h2 id="more-cat-heading">나트랑 밤문화 다른 카테고리 함께 보기</h2>
            <div className="pill-group">
              <Link href="/" className="pill">
                나트랑 밤문화 홈
              </Link>
              {otherCategories.map(slug => (
                <Link key={slug} href={`/${slug}`} prefetch={false} className="pill">
                  {allHubs[slug].mainKeyword}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
