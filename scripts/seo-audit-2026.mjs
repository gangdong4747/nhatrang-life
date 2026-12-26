import fs from 'node:fs';

const venues = JSON.parse(fs.readFileSync('lib/data/nhatrang-venues.json', 'utf8'));
const hubs = JSON.parse(fs.readFileSync('lib/data/nhatrang-hubs.json', 'utf8'));
const home = JSON.parse(fs.readFileSync('lib/data/nhatrang-home.json', 'utf8'));

const report = {
  summary: {},
  titleStats: [],
  descStats: [],
  wordCounts: [],
  boilerplateOpeners: {},
  boilerplateVerdicts: {},
  duplicateFaqs: [],
  duplicateCautions: {},
  keywordDensityIssues: [],
  headingIssues: [],
  missingFields: [],
  casinoOrThinVenues: [],
  typoOrAwkward: [],
};

// 1. Check all 31 venues
const faqQMap = new Map();
const openerMap = new Map();
const verdictPrefixMap = new Map();
const cautionMap = new Map();

for (const v of venues) {
  const fullText = [
    v.verdict || '',
    ...(v.highlights || []),
    ...(v.cautions || []),
    ...v.sections.map(s => s.h2 + '\n' + s.content),
    ...(v.faqs || []).map(f => f.question + ' ' + f.answer),
  ].join('\n').replace(/<[^>]+>/g, '');

  const charCount = fullText.replace(/\s+/g, '').length;
  const wordCount = fullText.trim().split(/\s+/).length;

  // Title & meta description lengths (Korean SERP optimal: Title ~25-42 chars, Meta Desc ~70-155 chars)
  report.titleStats.push({ slug: v.slug, len: v.metaTitle.length, title: v.metaTitle });
  report.descStats.push({ slug: v.slug, len: v.metaDescription.length, desc: v.metaDescription });
  report.wordCounts.push({ slug: v.slug, category: v.category, chars: charCount, words: wordCount, sections: v.sections.length, faqs: v.faqs.length });

  // Opener boilerplate detection (first paragraph of first section)
  const firstPara = (v.sections[0]?.content || '').split(/\n\n/)[0] || '';
  const openerPattern = firstPara.replace(v.mainKeyword, '[KW]');
  openerMap.set(openerPattern, (openerMap.get(openerPattern) || 0) + 1);

  // Verdict boilerplate detection
  const verdictPrefix = (v.verdict || '').slice(0, 42);
  verdictPrefixMap.set(verdictPrefix, (verdictPrefixMap.get(verdictPrefix) || 0) + 1);

  // Keyword frequency & stuffing check
  const kwEsc = v.mainKeyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const kwCount = (fullText.match(new RegExp(kwEsc, 'g')) || []).length;
  const natrangCount = (fullText.match(/나트랑/g) || []).length;
  if (kwCount > 15 || natrangCount > 35 || kwCount < 2) {
    report.keywordDensityIssues.push({ slug: v.slug, kw: v.mainKeyword, kwCount, natrangCount, chars: charCount });
  }

  // Duplicate FAQs / Cautions across pages
  for (const f of v.faqs || []) {
    const qNorm = f.question.replace(v.name, '[NAME]').replace(v.mainKeyword, '[KW]');
    faqQMap.set(qNorm, (faqQMap.get(qNorm) || 0) + 1);
  }
  for (const c of v.cautions || []) {
    cautionMap.set(c, (cautionMap.get(c) || 0) + 1);
  }

  // Check awkward Korean particles (e.g. "바을", "스파을", "가라오케을", "카지노을")
  const badParticles = fullText.match(/(?:바|스파|가라오케|카지노|이발소|투어|마사지|라운지|나트랑 라이프)을\b/g);
  if (badParticles) {
    report.typoOrAwkward.push({ slug: v.slug, matches: badParticles });
  }

  // Check missing critical LocalBusiness / GEO fields
  const missing = [];
  if (!v.address || v.address.length < 8) missing.push('address');
  if (!v.googleMapLink) missing.push('googleMapLink');
  if (!v.googleMapEmbedUrl) missing.push('googleMapEmbedUrl');
  if (!v.operatingHours || v.operatingHours.includes('방문 전')) missing.push('exactOperatingHours');
  if (v.faqs.length < 3) missing.push(`faqs(${v.faqs.length})`);
  if (missing.length) report.missingFields.push({ slug: v.slug, missing });
}

// 2. Check all 8 hubs
const hubStats = [];
for (const h of Object.values(hubs)) {
  const fullText = [
    h.intro || '',
    ...h.sections.map(s => s.h2 + '\n' + s.content),
    ...(h.faqs || []).map(f => f.question + ' ' + f.answer),
  ].join('\n').replace(/<[^>]+>/g, '');
  const charCount = fullText.replace(/\s+/g, '').length;
  hubStats.push({
    slug: h.slug,
    titleLen: h.metaTitle.length,
    descLen: h.metaDescription.length,
    chars: charCount,
    sections: h.sections.length,
    faqs: h.faqs.length,
    title: h.metaTitle,
    desc: h.metaDescription,
  });
  const badParticles = fullText.match(/(?:바|스파|가라오케|카지노|이발소|투어|마사지|라운지)을\b/g);
  if (badParticles) report.typoOrAwkward.push({ slug: `hub:${h.slug}`, matches: badParticles });
}

// Summarize patterns
const titleLengths = report.titleStats.map(t => t.len);
const descLengths = report.descStats.map(d => d.len);
const charCounts = report.wordCounts.map(w => w.chars);

const output = {
  counts: { venues: venues.length, hubs: Object.keys(hubs).length },
  titleLengthRange: { min: Math.min(...titleLengths), max: Math.max(...titleLengths), over55: report.titleStats.filter(t => t.len > 55), identicalSuffixPattern: report.titleStats.filter(t => t.title.includes('가격·위치·이용 가이드 | 나트랑 라이프')).length },
  descLengthRange: { min: Math.min(...descLengths), max: Math.max(...descLengths), over155: report.descStats.filter(d => d.len > 155), under70: report.descStats.filter(d => d.len < 70), sampleDescs: report.descStats.slice(0, 5) },
  venueContentLength: {
    minChars: Math.min(...charCounts),
    maxChars: Math.max(...charCounts),
    avgChars: Math.round(charCounts.reduce((a, b) => a + b, 0) / charCounts.length),
    thinnest5: [...report.wordCounts].sort((a, b) => a.chars - b.chars).slice(0, 5),
  },
  hubStats,
  repeatedOpeners: [...openerMap.entries()].filter(([, c]) => c > 1),
  repeatedVerdictPrefixes: [...verdictPrefixMap.entries()].filter(([, c]) => c > 1),
  repeatedCautions: [...cautionMap.entries()].filter(([, c]) => c >= 3),
  repeatedFaqPatterns: [...faqQMap.entries()].filter(([, c]) => c >= 3),
  keywordDensityIssues: report.keywordDensityIssues,
  missingFields: report.missingFields,
  typoOrAwkward: report.typoOrAwkward,
};

console.log(JSON.stringify(output, null, 2));
