import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CopyAddress } from '@/components/copy-address';
import { NhatrangPhoto } from '@/components/nhatrang-photo';
import { RichSection } from '@/components/rich-section';
import { VenueMap } from '@/components/venue-map';
import { editorProfile } from '@/lib/editor-profile';
import {
  allGuides,
  allVenues,
  getGuide,
  getGuidesByCategory,
  getHub,
  getRelatedVenues,
  getVenue,
  guideHref,
  isCategory,
  venueHref,
  type GuideArticle,
  type VenueItem,
} from '@/lib/nhatrang';
import { siteConfig } from '@/lib/site-config';

type Props = { params: Promise<{ category: string; venue: string }> };

export function generateStaticParams() {
  return [
    ...allVenues.map(v => ({ category: v.category, venue: v.slug })),
    ...allGuides.map(g => ({ category: g.category, venue: g.slug })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, venue: slug } = await params;
  if (!isCategory(category)) return {};

  const guide = getGuide(category, slug);
  if (guide) {
    const path = guideHref(guide);
    return {
      title: guide.metaTitle,
      description: guide.metaDescription,
      alternates: { canonical: path },
      robots: { index: siteConfig.launchReady, follow: true },
      openGraph: {
        title: guide.metaTitle,
        description: guide.metaDescription,
        url: `${siteConfig.url}${path}`,
        type: 'article',
        locale: 'ko_KR',
        siteName: siteConfig.name,
        images: [
          {
            url: guide.hero.src,
            width: guide.hero.width,
            height: guide.hero.height,
            alt: guide.hero.alt,
          },
        ],
      },
    };
  }

  const item = getVenue(category, slug);
  if (!item) return {};
  const path = venueHref(item);
  return {
    title: item.metaTitle,
    description: item.metaDescription,
    alternates: { canonical: path },
    robots: { index: siteConfig.launchReady, follow: true },
    openGraph: {
      title: item.metaTitle,
      description: item.metaDescription,
      url: `${siteConfig.url}${path}`,
      type: 'article',
      locale: 'ko_KR',
      siteName: siteConfig.name,
      images: [
        {
          url: item.hero.src,
          width: item.hero.width,
          height: item.hero.height,
          alt: item.hero.alt,
        },
      ],
    },
  };
}

function GuideArticleView({ guide }: { guide: GuideArticle }) {
  const hub = getHub(guide.category);
  const pageUrl = `${siteConfig.url}${guideHref(guide)}`;
  const editorId = `${siteConfig.url}/#nara-note`;
  const orgId = `${siteConfig.url}/#org`;

  const rankedVenues = guide.ranks
    .map(item => ({
      item,
      venue: getVenue(guide.category, item.venueSlug),
    }))
    .filter((entry): entry is { item: GuideArticle['ranks'][number]; venue: VenueItem } =>
      Boolean(entry.venue),
    );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: guide.h1,
        description: guide.metaDescription,
        image: {
          '@type': 'ImageObject',
          url: `${siteConfig.url}${guide.hero.src}`,
          width: guide.hero.width,
          height: guide.hero.height,
        },
        datePublished: siteConfig.lastUpdatedIso,
        dateModified: siteConfig.lastUpdatedIso,
        inLanguage: 'ko-KR',
        author: {
          '@id': editorId,
          '@type': 'Person',
          name: editorProfile.name,
          url: editorId,
        },
        publisher: {
          '@id': orgId,
          '@type': 'Organization',
          name: siteConfig.name,
          url: siteConfig.url,
          logo: {
            '@type': 'ImageObject',
            url: `${siteConfig.url}/nhatrang-mark.svg`,
          },
        },
        mainEntityOfPage: pageUrl,
      },
      {
        '@type': 'ItemList',
        name: guide.h1,
        numberOfItems: rankedVenues.length,
        itemListElement: rankedVenues.map(({ item, venue }) => ({
          '@type': 'ListItem',
          position: item.rank,
          name: venue.mainKeyword,
          url: `${siteConfig.url}${venueHref(venue)}`,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '홈', item: siteConfig.url },
          { '@type': 'ListItem', position: 2, name: hub.mainKeyword, item: `${siteConfig.url}/${guide.category}` },
          { '@type': 'ListItem', position: 3, name: `${guide.mainKeyword} TOP${guide.ranks.length}`, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };

  const toc = [
    { id: 'top5-compare', label: `TOP${rankedVenues.length} 한눈에 비교` },
    ...rankedVenues.map(({ item }) => ({
      id: `rank-${item.rank}`,
      label: `TOP ${item.rank}. ${item.name.replace(/^나트랑\s+/, '')}`,
    })),
    ...guide.sections.map(s => ({ id: s.id, label: s.h2 })),
    { id: 'faq', label: '자주 묻는 질문' },
  ];

  return (
    <main className="nt-venue nt-guide">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container">
        <nav className="breadcrumb" aria-label="현재 위치">
          <Link href="/">홈</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${guide.category}`} prefetch={false}>
            {hub.mainKeyword}
          </Link>
          <span aria-hidden="true">/</span>
          <b>{guide.mainKeyword} TOP{rankedVenues.length}</b>
        </nav>

        <header className="venue-header">
          <div className="venue-tags">
            <Link href={`/${guide.category}`} prefetch={false} className="tag-cat">
              {hub.mainKeyword}
            </Link>
            <span className="tag-area">TOP {rankedVenues.length} 실전 비교</span>
          </div>
          <h1>{guide.h1}</h1>
          <p className="article-byline">
            <Link href="/#nara-note">{editorProfile.name}</Link> · {editorProfile.shortLabel} · {guide.updatedAt} 업데이트
          </p>
        </header>

        {/* Split Hero + Meta Lead Summary + Quick Facts */}
        <section className="venue-top-grid" aria-label="TOP5 핵심 요약">
          <div className="venue-hero-col">
            <NhatrangPhoto
              src={guide.hero.src}
              alt={guide.hero.alt}
              width={guide.hero.width}
              height={guide.hero.height}
              priority
              className="venue-hero-photo"
              sizes="(max-width: 1039px) 94vw, 660px"
            />
            <p className="venue-lead-summary">{guide.metaDescription}</p>
          </div>

          <div className="venue-facts-card">
            <p className="eyebrow">QUICK FACTS · AIO SUMMARY</p>
            <dl className="facts-dl">
              <div>
                <dt>TOP5 가격대</dt>
                <dd className="fact-price">{guide.quick.price}</dd>
              </div>
              <div>
                <dt>추천 방문 시간</dt>
                <dd>{guide.quick.bestTime}</dd>
              </div>
              <div>
                <dt>주요 권역</dt>
                <dd>{guide.quick.area}</dd>
              </div>
              <div>
                <dt>필수 체크</dt>
                <dd>{guide.quick.caution}</dd>
              </div>
            </dl>
            <div className="verdict-box">
              <b>나라팀장 핵심 결론</b>
              <p>{guide.verdict}</p>
            </div>
          </div>
        </section>

        {/* Scroll-Snap Spa Atmosphere Gallery (7 photos + 1 hero = 8 new images) */}
        {guide.gallery && guide.gallery.length > 0 ? (
          <section className="section gallery-section" aria-labelledby="guide-gallery-heading">
            <div className="gallery-head">
              <h2 id="guide-gallery-heading">
                {guide.mainKeyword} 프라이빗 스파·룸 분위기 미리보기 ({guide.gallery.length}장)
              </h2>
              <span>좌우로 넘겨 확인하세요</span>
            </div>
            <div className="gallery" role="region" aria-label={`${guide.mainKeyword} 분위기 갤러리`} tabIndex={0}>
              {guide.gallery.map(photo => (
                <figure key={photo.src}>
                  <NhatrangPhoto
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 767px) 80vw, 360px"
                  />
                  <figcaption>{photo.alt}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {/* TOP5 Comparison Table (zero scrollbar on all viewports) */}
        <section className="section" id="top5-compare" aria-labelledby="top5-table-heading">
          <div className="section-head">
            <div>
              <p className="eyebrow">TOP {rankedVenues.length} COMPARISON TABLE</p>
              <h2 id="top5-table-heading">{guide.mainKeyword} TOP{rankedVenues.length} 가격·위치·팁 한눈에 비교</h2>
            </div>
          </div>
          <div className="table-scroll" role="region" aria-label={`${guide.mainKeyword} TOP5 비교표`}>
            <table className="article-data-table table-responsive-cards">
              <caption>{guide.mainKeyword} 대표 5곳 핵심 비교 (업소명을 누르면 상세 후기로 이동합니다)</caption>
              <thead>
                <tr>
                  <th scope="col">순위 · 업체명</th>
                  <th scope="col">권역</th>
                  <th scope="col">가격대</th>
                  <th scope="col">팁 · 할인 기준</th>
                  <th scope="col">상세</th>
                </tr>
              </thead>
              <tbody>
                {rankedVenues.map(({ item, venue }) => (
                  <tr key={venue.slug}>
                    <td data-label="순위 · 업체명" className="cell-primary">
                      <Link href={venueHref(venue)} prefetch={false} className="table-link">
                        <b>TOP {item.rank}. {venue.mainKeyword}</b>
                      </Link>
                    </td>
                    <td data-label="권역">{venue.district}</td>
                    <td data-label="가격대" className="num-cell">{venue.priceRange}</td>
                    <td data-label="팁 · 할인 기준">{item.tipRule}</td>
                    <td data-label="상세" className="cell-action">
                      <Link href={venueHref(venue)} prefetch={false} className="table-go">
                        후기 →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Sticky Sidebar TOC + Reading Column */}
        <div className="section article-layout">
          <aside className="article-sidebar" aria-label="글 목차">
            <p className="toc-title">바로가기 목차</p>
            <nav className="jump-toc">
              {toc.map(item => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="sidebar-back">
              <Link href={`/${guide.category}`} prefetch={false} className="button button-primary">
                {hub.mainKeyword} 전체 10곳 보기
              </Link>
            </div>
          </aside>

          <article className="prose venue-prose">
            <section className="article-block">
              <h2>{guide.mainKeyword} TOP{rankedVenues.length} 선정 기준</h2>
              <p>{guide.introLead}</p>
            </section>

            {rankedVenues.map(({ item, venue }) => (
              <section key={venue.slug} id={`rank-${item.rank}`} className="article-block rank-card">
                <div className="rank-card-head">
                  <span className="rank-num">TOP {item.rank}</span>
                  <span className="tag-area">{venue.district}</span>
                  <span className="tag-cat">{item.badge}</span>
                </div>
                <h2>
                  <Link href={venueHref(venue)} prefetch={false} className="rank-title-link">
                    {venue.mainKeyword}
                  </Link>
                </h2>

                <div className="rank-card-grid">
                  <NhatrangPhoto
                    src={venue.hero.src}
                    alt={venue.hero.alt}
                    width={venue.hero.width}
                    height={venue.hero.height}
                    className="rank-card-photo"
                    sizes="(max-width: 767px) 92vw, 320px"
                  />
                  <dl className="rank-meta-dl">
                    <div>
                      <dt>가격대</dt>
                      <dd className="fact-price">{venue.priceRange}</dd>
                    </div>
                    <div>
                      <dt>팁 · 할인</dt>
                      <dd>{item.tipRule}</dd>
                    </div>
                    <div>
                      <dt>영업시간</dt>
                      <dd>{venue.operatingHours}</dd>
                    </div>
                    <div>
                      <dt>주소</dt>
                      <dd>{venue.address}</dd>
                    </div>
                  </dl>
                </div>

                <p className="rank-review">{item.review}</p>
                <p className="rank-best-for">
                  <b>추천 대상:</b> {item.bestFor}
                </p>

                <div className="rank-actions">
                  <Link href={venueHref(venue)} prefetch={false} className="button button-primary">
                    {venue.mainKeyword} 상세 후기·사진 5장·지도 보기 →
                  </Link>
                </div>
              </section>
            ))}

            {guide.sections.map(sec => (
              <section key={sec.id} id={sec.id} className="article-block">
                <h2>{sec.h2}</h2>
                <RichSection content={sec.content} />
              </section>
            ))}

            <section id="faq" className="article-block">
              <h2>{guide.mainKeyword} 자주 묻는 질문</h2>
              <div className="faq-list">
                {guide.faqs.map(item => (
                  <article key={item.question} className="faq-card">
                    <h3>{item.question}</h3>
                    <p>{item.answer}</p>
                  </article>
                ))}
              </div>
            </section>
          </article>
        </div>

        {/* Cross-category internal anchors */}
        <section className="section" aria-labelledby="guide-more-heading">
          <div className="cross-link-band">
            <h2 id="guide-more-heading">나트랑 밤문화 함께 보면 좋은 가이드</h2>
            <div className="pill-group">
              <Link href="/massage" prefetch={false} className="pill">
                나트랑 마사지 10곳 전체 보기
              </Link>
              <Link href="/barbershop" prefetch={false} className="pill">
                나트랑 이발소
              </Link>
              <Link href="/karaoke" prefetch={false} className="pill">
                나트랑 가라오케 10곳
              </Link>
              <Link href="/club" prefetch={false} className="pill">
                나트랑 클럽 6곳
              </Link>
              <Link href="/" className="pill">
                나트랑 밤문화 홈
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default async function VenueDetailPage({ params }: Props) {
  const { category, venue: slug } = await params;
  if (!isCategory(category)) notFound();

  const guide = getGuide(category, slug);
  if (guide) {
    return <GuideArticleView guide={guide} />;
  }

  const venue = getVenue(category, slug);
  if (!venue) notFound();

  const hub = getHub(venue.category);
  const categoryGuides = getGuidesByCategory(venue.category);
  const related = getRelatedVenues(venue);
  const pageUrl = `${siteConfig.url}${venueHref(venue)}`;
  const editorId = `${siteConfig.url}/#nara-note`;
  const orgId = `${siteConfig.url}/#org`;

  const businessTypeMap: Record<string, string> = {
    karaoke: 'EntertainmentBusiness',
    massage: 'DaySpa',
    barbershop: 'BarberShop',
    club: 'NightClub',
    bar: 'BarOrPub',
    casino: 'Casino',
  };
  const businessType = businessTypeMap[venue.category] || 'LocalBusiness';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: venue.h1,
        description: venue.metaDescription,
        image: {
          '@type': 'ImageObject',
          url: `${siteConfig.url}${venue.hero.src}`,
          width: venue.hero.width,
          height: venue.hero.height,
        },
        datePublished: siteConfig.lastUpdatedIso,
        dateModified: siteConfig.lastUpdatedIso,
        inLanguage: 'ko-KR',
        author: {
          '@id': editorId,
          '@type': 'Person',
          name: editorProfile.name,
          url: editorId,
        },
        publisher: {
          '@id': orgId,
          '@type': 'Organization',
          name: siteConfig.name,
          url: siteConfig.url,
          logo: {
            '@type': 'ImageObject',
            url: `${siteConfig.url}/nhatrang-mark.svg`,
          },
        },
        mainEntityOfPage: pageUrl,
      },
      {
        '@type': businessType,
        name: venue.mainKeyword,
        alternateName: venue.englishName,
        image: `${siteConfig.url}${venue.hero.src}`,
        priceRange: venue.priceRange,
        address: {
          '@type': 'PostalAddress',
          streetAddress: venue.address,
          addressLocality: 'Nha Trang',
          addressRegion: 'Khanh Hoa',
          addressCountry: 'VN',
        },
        hasMap: venue.googleMapLink || undefined,
        url: pageUrl,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '홈', item: siteConfig.url },
          { '@type': 'ListItem', position: 2, name: hub.mainKeyword, item: `${siteConfig.url}/${venue.category}` },
          { '@type': 'ListItem', position: 3, name: venue.mainKeyword, item: pageUrl },
        ],
      },
      ...(venue.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: venue.faqs.map(faq => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: { '@type': 'Answer', text: faq.answer },
              })),
            },
          ]
        : []),
    ],
  };

  const toc = [
    ...venue.sections.map(s => ({ id: s.id, label: s.h2 })),
    { id: 'location', label: '위치 · 지도 · 주소 복사' },
    ...(venue.faqs.length > 0 ? [{ id: 'faq', label: '자주 묻는 질문' }] : []),
    { id: 'related', label: '함께 볼 나트랑 업소' },
  ];

  return (
    <main className="nt-venue">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container">
        <nav className="breadcrumb" aria-label="현재 위치">
          <Link href="/">홈</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${venue.category}`} prefetch={false}>
            {hub.mainKeyword}
          </Link>
          <span aria-hidden="true">/</span>
          <b>{venue.mainKeyword}</b>
        </nav>

        <header className="venue-header">
          <div className="venue-tags">
            <Link href={`/${venue.category}`} prefetch={false} className="tag-cat">
              {hub.mainKeyword}
            </Link>
            <span className="tag-area">{venue.district}</span>
          </div>
          <h1>{venue.h1}</h1>
          <p className="article-byline">
            <Link href="/#nara-note">{editorProfile.name}</Link> · {editorProfile.shortLabel} · {venue.updatedAt} 업데이트 · {venue.englishName}
          </p>
        </header>

        {/* Split Hero + Meta Lead Summary + Quick Facts */}
        <section className="venue-top-grid" aria-label="업소 핵심 요약">
          <div className="venue-hero-col">
            <NhatrangPhoto
              src={venue.hero.src}
              alt={venue.hero.alt}
              width={venue.hero.width}
              height={venue.hero.height}
              priority
              className="venue-hero-photo"
              sizes="(max-width: 1039px) 94vw, 660px"
            />
            <p className="venue-lead-summary">{venue.metaDescription}</p>
          </div>

          <div className="venue-facts-card">
            <p className="eyebrow">QUICK FACTS · AIO SUMMARY</p>
            <dl className="facts-dl">
              <div>
                <dt>가격대</dt>
                <dd className="fact-price">{venue.priceRange}</dd>
              </div>
              <div>
                <dt>영업시간</dt>
                <dd>{venue.operatingHours}</dd>
              </div>
              <div>
                <dt>위치 권역</dt>
                <dd>{venue.district}</dd>
              </div>
              <div>
                <dt>주소</dt>
                <dd>{venue.address}</dd>
              </div>
            </dl>
            <div className="verdict-box">
              <b>나라팀장 한줄평</b>
              <p>{venue.verdict}</p>
            </div>
          </div>
        </section>

        {/* Scroll-Snap Facility Gallery */}
        {venue.gallery.length > 0 ? (
          <section className="section gallery-section" aria-labelledby="gallery-heading">
            <div className="gallery-head">
              <h2 id="gallery-heading">
                {venue.mainKeyword} 내부 시설 사진 ({venue.gallery.length}장)
              </h2>
              <span>좌우로 넘겨 확인하세요</span>
            </div>
            <div className="gallery" role="region" aria-label={`${venue.mainKeyword} 사진 갤러리`} tabIndex={0}>
              {venue.gallery.map(photo => (
                <figure key={photo.src}>
                  <NhatrangPhoto
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 767px) 80vw, 360px"
                  />
                  <figcaption>{photo.alt}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {/* Sticky Sidebar TOC + 760px Reading Column */}
        <div className="section article-layout">
          <aside className="article-sidebar" aria-label="글 목차">
            <p className="toc-title">바로가기 목차</p>
            <nav className="jump-toc">
              {toc.map(item => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="sidebar-back">
              <Link href={`/${venue.category}`} prefetch={false} className="button button-primary">
                {hub.mainKeyword} 목록으로
              </Link>
            </div>
          </aside>

          <article className="prose venue-prose">
            {/* Highlights & Cautions */}
            <section className="checklist-grid" aria-label="핵심 장점과 주의사항">
              <div className="check-box good">
                <h3>이런 점이 좋아요</h3>
                <ul>
                  {venue.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
              <div className="check-box warn">
                <h3>방문 전 꼭 체크하세요</h3>
                <ul>
                  {venue.cautions.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
                {venue.notRecommendedFor ? (
                  <p className="not-rec">
                    <b>비추천 대상:</b> {venue.notRecommendedFor}
                  </p>
                ) : null}
              </div>
            </section>

            {/* Detailed Sections */}
            {venue.sections.map(sec => (
              <section key={sec.id} id={sec.id} className="article-block">
                <h2>{sec.h2}</h2>
                <RichSection content={sec.content} />
              </section>
            ))}

            {/* Location & Map */}
            <section id="location" className="article-block">
              <h2>{venue.mainKeyword} 위치 · 그랩 주소 복사 · 지도</h2>
              <p>
                그랩(Grab) 앱을 부르실 때 아래 주소를 복사해 바로 붙여넣으면 입구 앞에 정확히 도착합니다.
              </p>
              <CopyAddress address={venue.address} />
              <VenueMap
                address={venue.address}
                name={venue.mainKeyword}
                embedUrl={venue.googleMapEmbedUrl}
                mapLink={venue.googleMapLink}
              />
            </section>

            {/* FAQ */}
            {venue.faqs.length > 0 ? (
              <section id="faq" className="article-block">
                <h2>{venue.mainKeyword} 자주 묻는 질문</h2>
                <div className="faq-list">
                  {venue.faqs.map(item => (
                    <article key={item.question} className="faq-card">
                      <h3>{item.question}</h3>
                      <p>{item.answer}</p>
                    </article>
                  ))}
                </div>
              </section>
            ) : null}
          </article>
        </div>

        {/* Related Venues Internal Anchor Grid */}
        <section className="section" id="related" aria-labelledby="related-heading">
          <div className="section-head">
            <div>
              <p className="eyebrow">INTERNAL GUIDE · NEXT STOP</p>
              <h2 id="related-heading">함께 비교하거나 이어서 가기 좋은 나트랑 업소</h2>
            </div>
            <div className="pill-group">
              {categoryGuides.map(g => (
                <Link key={g.slug} href={guideHref(g)} prefetch={false} className="pill">
                  {g.mainKeyword} TOP{g.ranks.length} 비교 →
                </Link>
              ))}
              <Link href={`/${venue.category}`} prefetch={false} className="pill">
                {hub.mainKeyword} 전체 보기 →
              </Link>
            </div>
          </div>
          <div className="related-venues-grid">
            {related.map(({ venue: rv, reason }) => (
              <Link
                key={rv.slug}
                href={venueHref(rv)}
                prefetch={false}
                className="venue-card"
              >
                <NhatrangPhoto
                  src={rv.hero.src}
                  alt={rv.hero.alt}
                  width={rv.hero.width}
                  height={rv.hero.height}
                  sizes="(max-width: 639px) 92vw, 270px"
                />
                <div className="venue-card-body">
                  <span className="related-reason">{reason}</span>
                  <h3>{rv.mainKeyword}</h3>
                  <p className="venue-price">{rv.priceRange}</p>
                  <p className="venue-hours">{rv.district}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
