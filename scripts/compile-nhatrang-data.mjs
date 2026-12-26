import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const kimhanVenuesDir = 'c:/Users/jinho/OneDrive/바탕 화면/2027년 디자인/content/venues';
const kimhanHubsDir = 'c:/Users/jinho/OneDrive/바탕 화면/2027년 디자인/content/hubs';

fs.mkdirSync(path.join(root, 'lib/data'), { recursive: true });

const KO_NAMES = {
  'anova-karaoke': '아노바 가라오케',
  'avatar-karaoke': '아바타 가라오케',
  'crown-karaoke': '크라운 가라오케',
  'dubai-karaoke': '두바이 가라오케',
  'galina-karaoke': '갈리나 가라오케',
  'kingdom-karaoke': '킹덤 가라오케',
  'liberty-karaoke': '리버티 가라오케',
  'master-karaoke': '마스터 가라오케',
  'quinter-karaoke': '퀸터 가라오케',
  'sky-karaoke': '스카이 가라오케',
  'cherry-spa': '체리 스파',
  'cloud-nine-massage': '클라우드 나인 마사지',
  'dubai-massage': '두바이 마사지',
  'hoang-de-spa': '황제 스파',
  'hwada-4-massage': '화다4 마사지',
  'now-spa': '나우 스파',
  'quinter-massage': '퀸터 마사지',
  'sakura-massage': '사쿠라 마사지',
  'tokyo-massage': '도쿄 마사지',
  'vitamin-spa': '비타민 스파',
  'green-barbershop': '그린 이발소',
  'alpha-club': '알파 클럽',
  'dom-club': '돔 클럽',
  'hk-club': 'HK 클럽',
  'jisoo-club': '지수 클럽',
  'kisho-club': '키쇼 클럽',
  'paradise-club': '파라다이스 클럽',
  's-lounge-bar': 'S 라운지 바',
  'x-lounge-bar': 'X 라운지 바',
  'muongthanh-game-club': '므엉탄 게임클럽',
  'riviera-casino': '리비에라 카지노',
};

const CAT_MAP = {
  karaoke: 'karaoke',
  massage: 'massage',
  barbershop: 'barbershop',
  club: 'club',
  bar: 'bar',
  casino: 'casino',
  'emperor-tour': 'imperial-tour',
  ecogirl: 'eco-girl',
};

const CAT_LABELS = {
  karaoke: '가라오케',
  massage: '마사지',
  barbershop: '이발소',
  club: '클럽',
  bar: '바',
  casino: '카지노',
  'imperial-tour': '황제투어',
  'eco-girl': '에코걸',
};

function districtFromAddress(addr) {
  const a = addr || '';
  if (/Cam Lâm|Cam Ranh|깜란/i.test(a)) return '깜란 리조트권';
  if (/Trần Phú|Tran Phu/i.test(a)) return '쩐푸 해변로';
  if (/2\/4|Bắc Nha Trang/i.test(a)) return '북부 해변권';
  if (/VCN|Nam Nha Trang|K98|Hoàng Diệu/i.test(a)) return '남부·신도시권';
  if (/Nguyễn Thiện Thuật|Nguyen Thien Thuat|Biệt Thự|Hùng Vương|Lý Tự Trọng|Hàn Thuyên/i.test(a)) return '시내 중심·야시장권';
  return '나트랑 시내권';
}

function parseTsJson(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const eq = raw.indexOf('= {');
  const start = raw.indexOf('{', eq);
  const end = raw.lastIndexOf('}');
  const body = raw.slice(start, end + 1).replace(/,\s*([}\]])/g, '$1');
  return JSON.parse(body);
}

const SLUG_TO_CAT = {};

function cleanText(text) {
  if (!text) return '';
  let t = text;
  t = t.replace(/href="\/region\/nhatrang\/emperor-tour"/g, 'href="/imperial-tour"');
  t = t.replace(/href="\/region\/nhatrang\/ecogirl"/g, 'href="/eco-girl"');
  t = t.replace(/href="\/region\/nhatrang\/([a-z-]+)"/g, (_, c) => `href="/${CAT_MAP[c] || c}"`);
  t = t.replace(/href="\/region\/nhatrang"/g, 'href="/"');
  t = t.replace(/호치민 1군 가게는 <a href="\/venue\/hochiminh-[^"]+">[^<]+<\/a>에서 따로 보세요\.\s*/g, '');
  t = t.replace(/다낭 1호점은 <a href="\/venue\/danang-[^"]+">[^<]+<\/a>예요\.\s*/g, '');
  t = t.replace(/다낭 밤문화 좀 다녀보신 형님들이라면/g, '베트남 라운지 바를 다녀보신 분들이라면');
  t = t.replace(/href="\/venue\/nhatrang-([a-z0-9-]+)"/g, (_, slug) => {
    const c = SLUG_TO_CAT[slug] || 'karaoke';
    return `href="/${c}/${slug}"`;
  });
  t = t.replace(/href="\/nhatrang\/([a-z-]+)\/([a-z0-9-]+)"/g, 'href="/$1/$2"');
  t = t.replace(/href="\/nhatrang\/([a-z-]+)"/g, 'href="/$1"');
  t = t.replace(/href="\/nhatrang"/g, 'href="/"');

  t = t.replace(/베트남\s*김한/g, '나트랑 라이프');
  t = t.replace(/VN\s*사라있네\s*김실장/g, '나트랑 라이프 나라팀장');
  t = t.replace(/베트남\s*사라있네/g, '나트랑 라이프');
  t = t.replace(/VN\s*사라있네/g, '나트랑 라이프');
  t = t.replace(/김한실장/g, '나라팀장');
  t = t.replace(/김한\s*가이드/g, '나라팀장');
  t = t.replace(/김한/g, '나라팀장');
  t = t.replace(/김실장/g, '나라팀장');
  t = t.replace(/사라있네/g, '나트랑 라이프');
  t = t.replace(/호붕플레이/g, '나트랑 라이프');
  t = t.replace(/호붕팀장/g, '나라팀장');
  t = t.replace(/형·동생분들/g, '나트랑을 찾으시는 분들');
  t = t.replace(/형님들/g, '방문하시는 분들');
  t = t.replace(/국룰이에요/g, '가장 안전한 방법이에요');
  t = t.replace(/국룰/g, '기본 공식');
  t = t.replace(/나트랑 불건마 추천/g, '나트랑 마사지');
  t = t.replace(/나트랑 가라오케 추천/g, '나트랑 가라오케');
  t = t.replace(/나트랑 밤문화 유흥 총정리/g, '나트랑 밤문화 가이드');
  t = t.replace(/나트랑 착석바 로컬바 추천/g, '나트랑 바');
  t = t.replace(/호치민 유명 식당/g, '현지 유명 식당');
  t = t.replace(/2026-12-11/g, '2027-01');
  t = t.replace(/https?:\/\/vn-sara\.com[^\s"']*/g, '');
  t = t.replace(/https?:\/\/vietnamkimhan\.com[^\s"']*/g, '');
  return t.trim();
}

const kimhanFiles = fs.readdirSync(kimhanVenuesDir).filter(f => f.startsWith('nhatrang-')).sort();
const rawKimhanVenues = kimhanFiles.map(f => {
  const v = parseTsJson(path.join(kimhanVenuesDir, f));
  const slug = f.replace(/^nhatrang-/, '').replace(/\.ts$/, '');
  const category = CAT_MAP[v.category] || v.category;
  SLUG_TO_CAT[slug] = category;
  return { slug, category, raw: v };
});
SLUG_TO_CAT['muongthanh-game-club'] = 'casino';
SLUG_TO_CAT['riviera-casino'] = 'casino';

function buildVenuePhotos(slug, koName, rawImages) {
  const dir = path.join(root, 'public/media/venues', slug);
  const hero = `/media/venues/${slug}/hero.webp`;
  const photos = [];
  for (let i = 1; i <= 5; i++) {
    const p = path.join(dir, `photo-${i}.webp`);
    if (fs.existsSync(p)) {
      const alt = cleanText(rawImages?.[i]?.alt) || `나트랑 ${koName} 내부 시설 사진 ${i}`;
      photos.push({
        src: `/media/venues/${slug}/photo-${i}.webp`,
        width: 960,
        height: 540,
        alt: alt.startsWith('나트랑') ? alt : `나트랑 ${koName} — ${alt}`,
      });
    }
  }
  const heroAlt = cleanText(rawImages?.[0]?.alt) || `나트랑 ${koName} 대표 전경`;
  return {
    hero: {
      src: hero,
      width: 960,
      height: 720,
      alt: heroAlt.startsWith('나트랑') ? heroAlt : `나트랑 ${koName} — ${heroAlt}`,
    },
    gallery: photos,
  };
}

function parseFaqContent(content) {
  const blocks = cleanText(content).split(/\n\n+/).map(s => s.trim()).filter(Boolean);
  const faqs = [];
  for (let i = 0; i < blocks.length - 1; i += 2) {
    faqs.push({ question: blocks[i], answer: blocks[i + 1] });
  }
  return faqs;
}

const compiledVenues = [];

for (const { slug, category, raw } of rawKimhanVenues) {
  const koName = KO_NAMES[slug];
  const mainKeyword = `나트랑 ${koName}`;
  const district = districtFromAddress(raw.address);
  const catLabel = CAT_LABELS[category];
  const media = buildVenuePhotos(slug, koName, raw.images);

  const highlights = (raw.highlights || []).map(cleanText);
  const cautions = (raw.cautions || []).map(cleanText);

  const faqSec = (raw.sections || []).find(s => s.id === 'faq');
  const faqs = faqSec ? parseFaqContent(faqSec.content) : [];

  const bodySections = (raw.sections || [])
    .filter(s => s.id !== 'faq')
    .map((s, idx) => {
      let content = cleanText(s.content);
      if (idx === 0) {
        const residentLead = `${mainKeyword} 정보를 찾고 계신 분들을 위해, 2015년 3월부터 베트남 나트랑에 뿌리를 내리고 2027년 1월 현재도 현지에 살고 있는 나트랑 라이프 나라팀장이 직접 확인한 최신 이용 기준을 정리해 드립니다.`;
        content = content.startsWith(mainKeyword) ? content : `${residentLead}\n\n${content}`;
      }
      return { id: s.id, h2: cleanText(s.h2), content };
    });

  const shortHighlight = highlights[0] ? highlights[0].replace(/\.$/, '') : `${district}에 위치한 ${catLabel} 업소`;
  const verdict = `2015년 3월부터 나트랑에 살면서 직접 동선과 가격 구조를 확인해 둔 곳입니다. ${shortHighlight}.`;

  compiledVenues.push({
    slug,
    category,
    categoryLabel: catLabel,
    koName,
    englishName: raw.name,
    mainKeyword,
    h1: `${mainKeyword} 가격·위치·이용 가이드`,
    metaTitle: `${mainKeyword} 가격·위치·이용 가이드 | 나트랑 라이프`,
    metaDescription: `${mainKeyword} 최신 가격(${cleanText(raw.priceRange)}), 위치(${district}), 영업시간(${cleanText(raw.operatingHours)})과 내상 피하는 이용 팁을 2015년부터 나트랑에 거주 중인 나라팀장이 정리했습니다.`,
    updatedAt: '2027-01',
    district,
    priceRange: cleanText(raw.priceRange),
    operatingHours: cleanText(raw.operatingHours),
    address: cleanText(raw.address),
    googleMapEmbedUrl: raw.googleMapEmbedUrl || '',
    googleMapLink: raw.googleMapLink || '',
    notRecommendedFor: cleanText(raw.notRecommendedFor || ''),
    verdict,
    highlights,
    cautions,
    hero: media.hero,
    gallery: media.gallery,
    sections: bodySections,
    faqs,
  });
}

const casinoVenues = [
  {
    slug: 'muongthanh-game-club',
    category: 'casino',
    categoryLabel: '카지노',
    koName: '므엉탄 게임클럽',
    englishName: 'Muong Thanh Game Club',
    mainKeyword: '나트랑 므엉탄 게임클럽',
    h1: '나트랑 므엉탄 게임클럽 가격·위치·이용 가이드',
    metaTitle: '나트랑 므엉탄 게임클럽 위치·게임종류·베팅한도 가이드 | 나트랑 라이프',
    metaDescription: '나트랑 므엉탄 게임클럽은 쩐푸 해변로 60번지 므엉탄 럭셔리 호텔 내 24시간 외국인 전용 카지노입니다. 2015년부터 나트랑에 거주 중인 나라팀장이 슬롯 40대·룰렛·바카라 한도와 무료 식음료 이용법을 정리했습니다.',
    updatedAt: '2027-01',
    district: '쩐푸 해변로',
    priceRange: '슬롯 2c~10c / 룰렛 $1~ / 바카라 $30~',
    operatingHours: '24시간 연중무휴',
    address: '60 Trần Phú, Lộc Thọ, Nha Trang, Khánh Hòa, Vietnam',
    googleMapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7798.343403188694!2d109.1968028!3d12.236650800000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31706700632c2133%3A0x8817cc1b57bac6e4!2z64KY7Yq4656RIOuvgOyXie2DhCDsubTsp4Drhbgg6rKM7J6EIO2BtOufvSAobXVvbmcgdGhhbmgp!5e0!3m2!1sko!2s!4v1787230786935!5m2!1sko!2s',
    googleMapLink: 'https://maps.app.goo.gl/CNY2uFwKCTftjk7p6',
    notRecommendedFor: '여권 원본 없이 슬리퍼·민소매 차림으로 바로 입장하려는 분',
    verdict: '2015년 3월부터 나트랑 시내를 오가며 봐온 카지노 중 접근성이 가장 편합니다. 쩐푸 중심가라 가라오케·마사지 일정 뒤에 들르기 딱 좋습니다.',
    highlights: [
      '나트랑 시내 핵심인 쩐푸 해변로(60 Trần Phú) 므엉탄 럭셔리 호텔 내에 있어 시내 어디서든 그랩으로 5~10분 거리입니다.',
      '슬롯머신 40대(5 Dragons·Fortune King·5 Koi 등), 전자 룰렛 2대(16석), 바카라 1대(10석)로 기기 간격이 넉넉합니다.',
      '입장 후 멤버십 카드를 발급받으면 내부 식당 음식·음료·주류·담배가 무료로 제공됩니다.',
      '24시간 운영해 밤 일정을 마친 뒤나 출국 전 자투리 시간에 가볍게 들르기 좋습니다.',
    ],
    cautions: [
      '외국인 전용 시설이므로 여권 원본을 반드시 지참해야 하며, 리셉션에서 멤버십 카드를 발급받아야 무료 식음료를 주문할 수 있습니다.',
      '슬리퍼나 지나치게 편한 해변 복장은 드레스 코드로 입장 제한될 수 있으니 긴 바지와 단정한 신발을 챙겨 주세요.',
      '입장 전에 본인만의 상한 예산을 미리 정해 두고, 게임 중 무리한 추가 환전은 피하는 편이 좋습니다.',
    ],
    ...buildVenuePhotos('muongthanh-game-club', '므엉탄 게임클럽', [
      { alt: '나트랑 므엉탄 게임클럽 쩐푸 호텔 외관과 입구' },
      { alt: '나트랑 므엉탄 게임클럽 야간 외부 황금 아치 입구' },
      { alt: '나트랑 므엉탄 게임클럽 로비와 OPEN 24/7 배너' },
      { alt: '나트랑 므엉탄 게임클럽 여권 등록 리셉션 데스크' },
      { alt: '나트랑 므엉탄 게임클럽 슬롯머신 플로어 전경' },
      { alt: '나트랑 므엉탄 게임클럽 최신 슬롯머신 기종 라인업' },
    ]),
    sections: [
      {
        id: 'intro',
        h2: '나트랑 시내 한복판, 므엉탄 게임클럽 특징',
        content: '나트랑 므엉탄 게임클럽을 찾는 분들을 위해, 2015년 3월부터 베트남 나트랑에 뿌리를 내리고 2027년 1월 현재도 현지 교민으로 살고 있는 나트랑 라이프 나라팀장이 시내 중심 카지노 이용 기준을 정리해 드립니다.\n\n쩐푸 해변로 60번지 므엉탄 럭셔리 센터 호텔 1층 오른편에 별도 입구로 연결되어 있어 시내 숙소에서 이동 부담이 거의 없습니다. 기존 시설을 리뉴얼해 내부가 깔끔하고, 슬롯머신 사이 간격이 넓어 옆 사람 눈치 보지 않고 편하게 즐길 수 있는 게 장점이에요.',
      },
      {
        id: 'price',
        h2: '게임 종류와 베팅 한도 정리',
        content: '므엉탄 게임클럽은 전자 테이블과 슬롯 중심이라 처음 카지노에 들어가는 분도 부담 없이 시작할 수 있습니다.\n\n· 슬롯머신 40대: 2c / 5c / 10c 단위 (5 Dragon Deluxe, 5 Dragon Pearl, 5 Dragon Rapid, Fortune King Rapid, 5 Koi 등)\n· 전자 룰렛 2대(16석): MIN $1 / MAX $9,500\n· 바카라 1대(10석): MIN $30 / MAX $1,250 (딜러 카드 오픈 및 전자 스퀴즈 지원)\n\n바카라 좌석 옆 LED 화면에서는 바카라와 룰렛 결과를 동시에 확인할 수 있고, 바카라 좌석에서도 룰렛 베팅이 가능합니다. 다만 룰렛 전용석에서는 룰렛만 가능하니 자리 고르실 때 참고해 주세요.',
      },
      {
        id: 'tips',
        h2: '입장 절차와 무료 식음료 활용 팁',
        content: '호텔 정문 오른쪽 카지노 전용 입구로 들어가 리셉션에 여권을 제시하면 멤버십 카드를 바로 발급해 줍니다. 이 카드가 있어야 카지노 내부 식당의 음식, 음료, 주류, 담배를 무료로 주문할 수 있어요. 식사 퀄리티도 현지 유명 식당 납품 메뉴를 써서 야식 겸 간단히 요기하기 꽤 괜찮습니다.\n\n매일 추첨 이벤트나 소소한 프로모션이 열리니 입장할 때 리셉션에서 당일 이벤트 여부를 한 번 물어보시면 좋아요. 같은 건물 5층에 <a href="/massage/cherry-spa">나트랑 체리 스파</a>가 있어 마사지로 피로를 풀고 내려오는 동선도 시내에서 정말 편합니다.',
      },
      {
        id: 'booking',
        h2: '이동 동선과 함께 묶기 좋은 나트랑 코스',
        content: '그랩 앱에 "Muong Thanh Luxury Nha Trang" 또는 "60 Tran Phu"를 입력하면 입구 바로 앞에 내려줍니다. 쩐푸 해변로 중심이라 <a href="/karaoke">나트랑 가라오케</a>나 <a href="/club">나트랑 클럽</a>에서 1차를 마친 뒤 들르기 좋고, 깜란 공항 쪽 리조트 카지노와 비교해 보려면 <a href="/casino/riviera-casino">나트랑 리비에라 카지노</a> 및 <a href="/casino">나트랑 카지노 전체 가이드</a>도 함께 확인해 보세요.',
      },
    ],
    faqs: [
      {
        question: '나트랑 므엉탄 게임클럽 입장 시 여권이 꼭 필요한가요?',
        answer: '외국인 전용 시설이라 여권 원본 지참이 기본 원칙입니다. 리셉션에서 신원 확인 후 멤버십 카드를 발급받으면 입장 및 무료 식음료 주문이 가능합니다.',
      },
      {
        question: '음식과 음료는 정말 무료인가요?',
        answer: '네, 멤버십 카드를 발급받은 뒤 직원이 오거나 카운터에 제시하면 식사·음료·주류·담배를 무료로 이용할 수 있습니다.',
      },
      {
        question: '시내 숙소에서 이동 시간은 얼마나 걸리나요?',
        answer: '쩐푸 해변로와 야시장·한티엔 시내권 숙소 기준 그랩으로 보통 5~10분 이내면 도착합니다.',
      },
    ],
  },
  {
    slug: 'riviera-casino',
    category: 'casino',
    categoryLabel: '카지노',
    koName: '리비에라 카지노',
    englishName: 'Cam Ranh Riviera Casino',
    mainKeyword: '나트랑 리비에라 카지노',
    h1: '나트랑 리비에라 카지노 가격·위치·이용 가이드',
    metaTitle: '나트랑 리비에라 카지노 위치·바카라 한도·VIP룸 가이드 | 나트랑 라이프',
    metaDescription: '나트랑 리비에라 카지노는 깜란 리비에라 비치 리조트 내 운영 중인 외국인 전용 카지노입니다. 2015년부터 나트랑에 거주 중인 나라팀장이 바카라 10대·VIP룸 한도와 여권 사진 입장 기준을 정리했습니다.',
    updatedAt: '2027-01',
    district: '깜란 리조트권',
    priceRange: '슬롯 $1~ / 블랙잭 $5~ / 바카라 $20~$10,000 (VIP 최대 $10만)',
    operatingHours: '24시간 연중무휴',
    address: 'Lot D4b, Northern Peninsula, Cam Lâm, Khánh Hòa, Vietnam',
    googleMapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.2350935082995!2d109.1914311!3d12.096051800000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31708b018da8ea2b%3A0x57874f8766ecc8!2sCam%20Ranh%20Riviera%20Beach%20Resort%20%26%20Spa!5e0!3m2!1sko!2s!4v1787224930270!5m2!1sko!2s',
    googleMapLink: 'https://maps.app.goo.gl/hXJUbGZbisoUFw3W8',
    notRecommendedFor: '깜란 이동 거리(시내 기준 편도 40~50분)를 고려하지 않고 짧은 시간만 들르려는 분',
    verdict: '2015년 3월부터 나트랑에 살면서 깜란 리조트 손님들에게 가장 먼저 안내하는 카지노입니다. 바카라 규모와 프라이빗 VIP룸 구성이 탄탄합니다.',
    highlights: [
      '깜란 반도 리조트 단지에서 정상 운영 중인 대표 외국인 전용 카지노로, 깜란 인근 리조트 투숙객에게 접근성이 뛰어납니다.',
      '일반 플로어에 바카라 10대(카드 스퀴즈 지원), 블랙잭 1대, 룰렛 1대, 슬롯머신이 갖춰져 있고 별도 VIP룸도 운영합니다.',
      '여권 원본 지참이 원칙이지만, 깜빡한 경우에도 스마트폰 여권 사진으로 입장이 가능한 유연한 정책이 장점입니다.',
      '리조트 로비에서 계단으로 내려가면 바로 연결돼 조용하고 프라이빗한 분위기로 이용할 수 있습니다.',
    ],
    cautions: [
      '나트랑 시내(쩐푸)에서 깜란 리비에라까지는 차량으로 편도 40~50분 걸리므로 출발 전 이동 시간과 차량을 미리 계산해 두세요.',
      '실카(라이브 테이블) 이용 기준 및 VIP룸(최대 $100,000) 이용 조건은 방문 전 최신 정책을 확인하는 것이 안전합니다.',
      '슬리퍼나 반바지 등 지나치게 캐주얼한 복장은 입장이 제한될 수 있어 단정한 차림을 권장합니다.',
    ],
    ...buildVenuePhotos('riviera-casino', '리비에라 카지노', [
      { alt: '나트랑 리비에라 카지노 황금 기둥 입구 전경' },
      { alt: '나트랑 리비에라 카지노 비치 리조트 야간 전경' },
      { alt: '나트랑 리비에라 카지노 리조트 정문 사인보드' },
      { alt: '나트랑 리비에라 카지노 황금 기둥과 룰렛 입구' },
      { alt: '나트랑 리비에라 카지노 내부 바카라와 슬롯 전경' },
      { alt: '나트랑 리비에라 카지노 딜러 착석 테이블 구역' },
    ]),
    sections: [
      {
        id: 'intro',
        h2: '깜란 리조트 단지의 유일한 대형 카지노, 리비에라 특징',
        content: '나트랑 리비에라 카지노를 알아보시는 분들을 위해, 2015년 3월부터 나트랑에 뿌리를 내리고 2027년 1월 현재도 거주 중인 나트랑 라이프 나라팀장이 깜란 카지노 이용 기준을 정리해 드립니다.\n\n깜란 공항과 리조트 단지가 모여 있는 북부 반도 리비에라 비치 리조트&스파 내부에 자리 잡고 있습니다. 리조트 로비에서 계단을 따라 내려가면 황금 기둥으로 꾸며진 전용 입구가 바로 나오며, 깜란 권역 리조트(미아·더아남·셀렉텀노아·아나만다라·모벤픽·래디슨블루 등)에 묵으신다면 시내까지 나오지 않아도 편하게 다녀올 수 있는 위치입니다.',
      },
      {
        id: 'price',
        h2: '바카라·블랙잭·룰렛·VIP룸 베팅 한도',
        content: '리비에라 카지노는 바카라 테이블 비중이 높고 일반석과 VIP룸 선택 폭이 넓은 편입니다.\n\n· 바카라 10대(카드 스퀴즈 가능): MIN $20 / $50 / $100, MAX $2,000 / $5,000 / $10,000\n· VIP 프라이빗 룸: 전용 딜러 배정, MAX $100,000 (사전 문의 필요)\n· 블랙잭 1대: MIN $5~\n· 룰렛 1대: MIN $10~\n· 슬롯머신 다수: MIN $1~\n· 참고: 실카 이용은 최소 3,000 USD 기준이 적용되는 구간이 있어 입장 전 캐셔에서 정확한 환전·테이블 조건을 확인하시면 깔끔합니다.',
      },
      {
        id: 'tips',
        h2: '여권 사진 입장 기준과 현장 체크사항',
        content: '대부분의 베트남 카지노가 여권 원본을 필수로 요구하는 데 반해, 리비에라 카지노는 여권을 숙소 금고에 두고 나온 경우에도 스마트폰 여권 사진 파일로 입장을 허용하는 점이 가장 편리합니다. 물론 큰 금액을 환전하거나 VIP룸을 쓰실 계획이라면 원본을 챙겨 가시는 게 안전해요.\n\n복장은 리조트 수영복·슬리퍼 차림만 피하고 깔끔한 긴 바지에 셔츠나 폴로티 정도면 무난합니다. 입장 전 본인 예산 상한선을 먼저 정해 두고 내부 캐셔에서 USD 기준 칩 교환 조건을 확인한 뒤 시작하세요.',
      },
      {
        id: 'booking',
        h2: '깜란 리조트 이동 동선 & 시내 카지노와 비교',
        content: '깜란 반도 리조트에 묵으신다면 그랩이나 리조트 차량으로 5~15분이면 도착하고, 나트랑 시내에 머무신다면 차량으로 40~50분 정도 잡아야 합니다. 시내 중심에서 가볍게 슬롯 위주로 즐기고 싶다면 <a href="/casino/muongthanh-game-club">나트랑 므엉탄 게임클럽</a>과 비교해 보시고, 깜란 풀빌라 일정과 함께 묶으실 분들은 <a href="/imperial-tour">나트랑 황제투어</a>와 <a href="/casino">나트랑 카지노 가이드</a>도 같이 살펴보시면 동선 짜기가 훨씬 수월합니다.',
      },
    ],
    faqs: [
      {
        question: '나트랑 리비에라 카지노는 여권 원본 없이도 들어갈 수 있나요?',
        answer: '네, 원칙은 여권 원본이지만 깜빡하신 경우 스마트폰에 저장된 여권 사진으로도 입장이 가능합니다.',
      },
      {
        question: '나트랑 시내에서 리비에라 카지노까지 얼마나 걸리나요?',
        answer: '쩐푸 해변로 시내 기준 차량으로 편도 약 40~50분 소요됩니다. 깜란 반도 내 리조트에서는 5~15분 거리입니다.',
      },
      {
        question: 'VIP룸 이용 조건은 어떻게 되나요?',
        answer: '전용 딜러가 배정되는 프라이빗 바카라·블랙잭 공간으로 최대 $100,000 베팅까지 가능하며, 이용 조건은 방문 전 사전 확인이 필요합니다.',
      },
    ],
  },
];

compiledVenues.push(...casinoVenues);

const HUB_SOURCE_MAP = {
  karaoke: 'nhatrang-karaoke.ts',
  massage: 'nhatrang-massage.ts',
  barbershop: 'nhatrang-barbershop.ts',
  club: 'nhatrang-club.ts',
  bar: 'nhatrang-bar.ts',
  'imperial-tour': 'nhatrang-emperor-tour.ts',
  'eco-girl': 'nhatrang-ecogirl.ts',
};

const HUB_QUICK = {
  karaoke: {
    price: '1인 $80~$130 (세트·TC·팁 합산)',
    bestTime: '저녁 18:30 ~ 19:00 첫 타임',
    area: '쩐푸 해변로 · 시내 중심',
    caution: '연장 단가·팁 별도 여부 사전 확인',
    shortDesc: '룸 분위기·정찰제 주대·첫 타임 초이스 기준',
  },
  massage: {
    price: '60~90분 93만~450만 동 (코스별)',
    bestTime: '오후 14:00 ~ 자정 (라스트오더 확인)',
    area: '쩐푸 · 홍방 · 박당 시내권',
    caution: '입장료+팁 포함 총액인지 먼저 확인',
    shortDesc: '건전·VIP 코스 비교와 팁 포함 총액 정리',
  },
  barbershop: {
    price: '풀코스 50만~90만 동 (어린이 30만~40만 동)',
    bestTime: '오전 09:00 ~ 오후 17:00',
    area: '박당 · 시내 중심가',
    caution: '2핸드·4핸드 인원별 팁 기준 확인',
    shortDesc: '귀청소·면도·두피 케어, 입국·출국 필수 코스',
  },
  club: {
    price: '맥주 콤보 80만~310만 동 (VAT·SC 별도)',
    bestTime: '밤 22:30 ~ 새벽 01:30 피크',
    area: '쩐푸 해변로 · 응우옌티엔투앗',
    caution: '빌지 VAT·봉사료 및 새 병 개봉 확인',
    shortDesc: '쩐푸 대형 클럽 테이블 시세와 피크타임',
  },
  bar: {
    price: '맥주 12만 동~ / 무제한 1시간 50만 동',
    bestTime: '저녁 20:00 ~ 새벽 01:00',
    area: '홍부엉 · 토히엔탄 시내 골목',
    caution: '레이디 드링크(LD) 최소 잔수 사전 확인',
    shortDesc: '가볍게 한잔하기 좋은 라운지·토킹 바 기준',
  },
  casino: {
    price: '슬롯 2c~$1 / 바카라 $20~$30~',
    bestTime: '24시간 운영 (저녁~심야 활기)',
    area: '쩐푸 시내(므엉탄) · 깜란(리비에라)',
    caution: '여권 지참 및 단정한 복장(드레스 코드)',
    shortDesc: '시내 므엉탄 vs 깜란 리비에라 한눈에 비교',
  },
  'imperial-tour': {
    price: '인원·풀빌라·차량 구성별 맞춤 견적',
    bestTime: '2박 3일 ~ 3박 4일 일정 기준',
    area: '깜란 독채 풀빌라 · 전용 차량 이동',
    caution: '숙소·차량·일정 포함 항목 서면 확인',
    shortDesc: '깜란 풀빌라·전용 차량·동선 묶음 설계',
  },
  'eco-girl': {
    price: '반일·전일 시간 단가 + 이동비 별도 확인',
    bestTime: '낮 시티투어 ~ 저녁 식사 동행',
    area: '나트랑 시내 · 깜란 리조트',
    caution: '리조트 조이너스 차지·초과 시간 단가 확인',
    shortDesc: '시내·리조트 1:1 동행 전 체크리스트',
  },
};

const compiledHubs = {};

for (const [cat, file] of Object.entries(HUB_SOURCE_MAP)) {
  const raw = parseTsJson(path.join(kimhanHubsDir, file));
  const label = CAT_LABELS[cat];
  const mainKeyword = `나트랑 ${label}`;
  const venueCount = compiledVenues.filter(v => v.category === cat).length;
  const countTag = venueCount > 0 ? ` ${venueCount}곳` : '';
  const summaryClean = cleanText(raw.summary);
  const residentIntro = `${mainKeyword} 정보를 찾는 분들을 위해 2015년 3월부터 베트남 나트랑에 뿌리를 내리고 2027년 1월 현재도 현지에 거주 중인 나트랑 라이프 나라팀장이 직접 확인한 가격·위치·주의사항을 정리했습니다.`;

  const sections = (raw.sections || []).map((s, idx) => {
    let content = cleanText(s.content);
    if (idx === 0 && !content.startsWith(mainKeyword)) {
      content = `${mainKeyword} 이용 전 가장 먼저 짚어야 할 핵심 기준부터 말씀드릴게요.\n\n${content}`;
    }
    return { id: s.id, h2: cleanText(s.h2), content };
  });

  compiledHubs[cat] = {
    slug: cat,
    label,
    mainKeyword,
    h1: `${mainKeyword}${countTag} 가격·위치·이용 가이드`,
    metaTitle: `${mainKeyword}${countTag} 가격·코스·이용 팁 총정리 | 나트랑 라이프`,
    metaDescription: `${mainKeyword}${countTag} 실제 가격, 영업시간, 추천 동선과 내상 피하는 법을 2015년 3월부터 2027년 1월 현재까지 나트랑에 거주 중인 나라팀장이 정리했습니다.`,
    updatedAt: '2027-01',
    heroImage: `/media/hubs/${cat}.webp`,
    heroAlt: `${mainKeyword} 대표 분위기 이미지`,
    summary: summaryClean.startsWith(mainKeyword) ? summaryClean : `${residentIntro} ${summaryClean}`,
    quick: HUB_QUICK[cat],
    sections,
    faqs: (raw.faqs || []).map(f => ({
      question: cleanText(f.question),
      answer: cleanText(f.answer),
    })),
  };
}

compiledHubs['casino'] = {
  slug: 'casino',
  label: '카지노',
  mainKeyword: '나트랑 카지노',
  h1: '나트랑 카지노 2곳 비교 및 이용 가이드',
  metaTitle: '나트랑 카지노 2곳 위치·베팅한도·여권 기준 총정리 | 나트랑 라이프',
  metaDescription: '나트랑 카지노 2곳(시내 므엉탄 게임클럽·깜란 리비에라 카지노)의 위치, 슬롯·바카라 베팅 한도, 여권 입장 기준을 2015년부터 나트랑에 거주 중인 나라팀장이 비교 정리했습니다.',
  updatedAt: '2027-01',
  heroImage: '/media/hubs/casino.webp',
  heroAlt: '나트랑 카지노 대표 분위기 이미지',
  summary: '나트랑 카지노를 알아보시는 분들을 위해 2015년 3월부터 나트랑에 뿌리를 내리고 2027년 1월 현재도 현지에 거주 중인 나트랑 라이프 나라팀장이 시내 므엉탄 게임클럽과 깜란 리비에라 카지노 2곳의 위치·게임 구성·입장 기준을 깔끔하게 비교해 드립니다.',
  quick: HUB_QUICK['casino'],
  sections: [
    {
      id: 'trend',
      h2: '시내 므엉탄 vs 깜란 리비에라, 어디가 잘 맞을까?',
      content: '나트랑 카지노는 크게 시내 중심가와 깜란 리조트 단지 두 권역으로 나뉩니다. 쩐푸 해변로나 야시장 근처 시내에 숙소를 잡으셨다면 60 Trần Phú에 있는 <a href="/casino/muongthanh-game-club">나트랑 므엉탄 게임클럽</a>이 그랩 5~10분 거리라 압도적으로 편하고, 슬롯 40대와 전자 룰렛·바카라, 무료 식음료까지 가볍게 즐기기 좋습니다.\n\n반면 깜란 공항 인근 리조트에 머무시거나 바카라 10대 규모와 프라이빗 VIP룸을 원하신다면 <a href="/casino/riviera-casino">나트랑 리비에라 카지노</a>가 맞습니다. 시내에서 리비에라까지는 차량으로 편도 40~50분 걸리므로 숙소 위치를 기준으로 고르시는 게 가장 합리적입니다.',
    },
    {
      id: 'price',
      h2: '나트랑 카지노 2곳 게임·베팅 한도 비교',
      content: '두 곳의 게임 구성과 최소 베팅 한도가 꽤 다릅니다. 본인 예산과 선호 게임에 맞춰 먼저 확인해 보세요.\n\n| 구분 | 므엉탄 게임클럽 (시내) | 리비에라 카지노 (깜란) |\n| --- | --- | --- |\n| 위치 | 60 Trần Phú (쩐푸 시내) | 깜란 리비에라 비치 리조트 |\n| 슬롯머신 | 40대 (2c~10c) | 다수 운영 ($1~) |\n| 바카라 | 전자 10석 (MIN $30 / MAX $1,250) | 10대 + VIP룸 (MIN $20~$100 / VIP $10만) |\n| 룰렛·블랙잭 | 전자 룰렛 16석 (MIN $1) | 블랙잭 $5~ / 룰렛 $10~ |\n| 여권 기준 | 여권 원본 지참 | 원본 원칙 (스마트폰 여권 사진 가능) |',
    },
    {
      id: 'caution',
      h2: '입장 전 꼭 챙겨야 할 3가지',
      content: '첫째, 나트랑 카지노는 외국인 전용 시설(만 19세/21세 이상 신분 확인)이라 여권이 필요합니다. 므엉탄은 여권 원본을 챙기셔야 하고, 리비에라는 여권 사진으로도 입장이 가능하지만 고액 환전 시에는 원본이 안전합니다.\n\n둘째, 슬리퍼·수영복·민소매 같은 해변 복장은 드레스 코드에 걸릴 수 있으니 깔끔한 긴 바지와 신발을 준비하세요. 셋째, 입장 전에 오늘 쓸 예산 상한선을 먼저 정해 두고, 게임 외 일정은 <a href="/karaoke">나트랑 가라오케</a>나 <a href="/massage">나트랑 마사지</a>와 무리 없이 묶으시는 게 만족도가 높습니다.',
    },
  ],
  faqs: [
    {
      question: '나트랑 카지노는 24시간 운영하나요?',
      answer: '네, 시내 므엉탄 게임클럽과 깜란 리비에라 카지노 모두 24시간 연중무휴로 운영합니다.',
    },
    {
      question: '베트남 동(VND)과 달러(USD) 중 무엇으로 게임하나요?',
      answer: '베팅 단위가 주로 USD 기준이라 달러 현금을 챙겨가시면 내부 캐셔에서 바로 칩이나 크레딧으로 교환하기 편합니다.',
    },
    {
      question: '시내 숙소에서 가장 가까운 나트랑 카지노는 어디인가요?',
      answer: '쩐푸 해변로 60번지 므엉탄 럭셔리 호텔 안에 있는 므엉탄 게임클럽이 시내 중심 기준 가장 가깝습니다.',
    },
  ],
};

const rawOverview = parseTsJson(path.join(kimhanHubsDir, 'nhatrang.ts'));
const homeOverview = {
  mainKeyword: '나트랑 밤문화',
  h1: '나트랑 밤문화, 12년차 현지 교민이 정리한 31곳',
  metaTitle: '나트랑 밤문화 총정리 | 2015년부터 거주 중인 나라팀장의 나트랑 라이프',
  metaDescription: '나트랑 밤문화 가라오케·마사지·이발소·클럽·바·카지노·황제투어·에코걸 8개 카테고리와 31곳 실전 가격·위치 정보를 2015년 3월부터 2027년 1월 현재까지 나트랑에 살고 있는 나라팀장이 정리했습니다.',
  heroLead: '나트랑 밤문화를 처음 준비하거나 내상 없이 깔끔한 일정이 필요할 때, 2015년 3월부터 나트랑에 뿌리를 내리고 2027년 1월 현재도 살고 있는 나라팀장이 가격·위치·동선을 솔직하게 정리했습니다.',
  updatedAt: '2027-01',
  areas: [
    {
      name: '쩐푸 해변로',
      tag: '시내 중심 · 오션뷰',
      desc: '해변을 따라 주요 호텔, 가라오케, 스파, 클럽, 므엉탄 게임클럽이 모여 있어 그랩 5~10분이면 대부분 이동할 수 있습니다.',
    },
    {
      name: '시내 중심 · 야시장권',
      tag: '한티엔 · 응우옌티엔투앗',
      desc: '식당, 이발소, 라운지 바, 한인 KTV가 밀집해 저녁 식사부터 1·2차까지 한 번에 이어가기 가장 편한 구간입니다.',
    },
    {
      name: '깜란 리조트 단지',
      tag: '공항 인근 · 편도 35~45분',
      desc: '대형 리조트와 리비에라 카지노, 풀빌라가 모여 있습니다. 시내로 나올 때는 오후 스파·저녁·밤 일정을 한 번에 묶는 편이 효율적입니다.',
    },
    {
      name: '북부 해변 · 신도시권',
      tag: '2/4 거리 · VCN · 남부',
      desc: '아바타·스카이 가라오케, 나우 스파 등 비교적 조용하고 규모 있는 업소가 자리해 숙소 위치에 맞춰 동선을 짜기 좋습니다.',
    },
  ],
  faqs: (rawOverview.faqs || []).map(f => ({
    question: cleanText(f.question),
    answer: cleanText(f.answer),
  })),
};

fs.writeFileSync(path.join(root, 'lib/data/nhatrang-venues.json'), JSON.stringify(compiledVenues, null, 2), 'utf8');
fs.writeFileSync(path.join(root, 'lib/data/nhatrang-hubs.json'), JSON.stringify(compiledHubs, null, 2), 'utf8');
fs.writeFileSync(path.join(root, 'lib/data/nhatrang-home.json'), JSON.stringify(homeOverview, null, 2), 'utf8');

const allStr = JSON.stringify({ compiledVenues, compiledHubs, homeOverview });
const forbidden = ['김한', '사라있네', '김실장', '호붕', 'vn-sara', 'vietnamkimhan', '/region/', '/venue/', '호치민', '붕따우'];
const foundBad = forbidden.filter(w => allStr.includes(w));

let kwErrors = 0;
for (const v of compiledVenues) {
  const kw = v.mainKeyword;
  if (!v.metaTitle.startsWith(kw)) { console.error('TITLE_KW:', v.slug); kwErrors++; }
  if (!v.metaDescription.startsWith(kw)) { console.error('DESC_KW:', v.slug); kwErrors++; }
  if (!v.h1.startsWith(kw)) { console.error('H1_KW:', v.slug); kwErrors++; }
  if (!v.sections[0].content.startsWith(kw)) { console.error('BODY_KW:', v.slug); kwErrors++; }
  if (!fs.existsSync(path.join(root, 'public', v.hero.src))) { console.error('MISSING_HERO:', v.slug); kwErrors++; }
  for (const g of v.gallery) {
    if (!fs.existsSync(path.join(root, 'public', g.src))) { console.error('MISSING_GAL:', g.src); kwErrors++; }
  }
}
for (const [k, h] of Object.entries(compiledHubs)) {
  const kw = h.mainKeyword;
  if (!h.metaTitle.startsWith(kw)) { console.error('HUB_TITLE_KW:', k); kwErrors++; }
  if (!h.metaDescription.startsWith(kw)) { console.error('HUB_DESC_KW:', k); kwErrors++; }
  if (!h.h1.startsWith(kw)) { console.error('HUB_H1_KW:', k); kwErrors++; }
  if (!h.summary.startsWith(kw)) { console.error('HUB_SUM_KW:', k); kwErrors++; }
  if (!h.sections[0].content.startsWith(kw)) { console.error('HUB_BODY_KW:', k); kwErrors++; }
  if (!fs.existsSync(path.join(root, 'public', h.heroImage))) { console.error('MISSING_HUB_IMG:', h.heroImage); kwErrors++; }
}

console.log('AUDIT_SUMMARY', JSON.stringify({
  venues: compiledVenues.length,
  hubs: Object.keys(compiledHubs).length,
  forbiddenFound: foundBad,
  kwOrImgErrors: kwErrors,
}));
