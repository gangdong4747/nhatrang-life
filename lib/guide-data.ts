import { siteConfig } from "./site-config";
export const siteUrl = siteConfig.url;

export const cities = {
  "vung-tau": {
    name: "붕따우",
    description: "붕따우 여행과 밤문화, 가라오케·마사지·바·클럽 이용 전 확인할 내용을 정리하는 지역 가이드입니다.",
    intro: "붕따우 일정을 준비한다면 숙소와 방문할 장소를 기준으로 이동 동선을 먼저 정해보세요. 바다에서 보내는 시간과 저녁 일정을 나누고, 업체의 현재 위치·운영시간·이용 조건은 방문 전에 확인하세요.",
  },
  "nha-trang": {
    name: "나트랑",
    description: "나트랑 밤문화의 지역별 동선과 가라오케·마사지·바·클럽 이용 정보를 한곳에서 확인합니다.",
    intro: "나트랑은 해변과 시내 중심의 거리가 가까운 편이지만, 업종과 업체에 따라 영업시간과 가격 구조가 달라집니다. 처음 방문한다면 업체 이름보다 지역, 예상 비용, 귀가 방법을 먼저 정하는 것이 좋습니다.",
  },
  "da-nang": {
    name: "다낭",
    description: "다낭 밤문화의 지역별 특징과 가라오케·마사지·바·클럽 이용 전 확인사항을 정리했습니다.",
    intro: "다낭은 한강과 미케비치 주변으로 이동 동선이 나뉩니다. 일행 수와 숙소 위치를 기준으로 업종을 정하고, 예약 전 최종 금액과 포함 항목을 확인하세요.",
  },
  "ho-chi-minh": {
    name: "호치민",
    description: "호치민 밤문화의 지역·업종별 차이와 가라오케·마사지·바·클럽 이용 정보를 안내합니다.",
    intro: "호치민은 지역과 업종별 선택지가 많아 이동시간과 예산 차이가 큽니다. 1군을 기준으로 시작하되 영업시간, 포함 항목, 늦은 시간 귀가 수단까지 함께 확인하는 것이 좋습니다.",
  },
  hanoi: {
    name: "하노이",
    description: "하노이 밤문화·유흥부터 가라오케, 마사지, 바·클럽, 여행과 숙소까지 업종별 확인사항을 살펴보는 가이드입니다.",
    intro: "하노이 여행을 준비한다면 숙소를 기준으로 방문할 장소와 귀가 동선을 먼저 정해보세요. 카테고리별 선택 기준을 살펴보고, 실제 운영시간과 비용은 방문 전에 확인하세요.",
  },
  "phu-quoc": {
    name: "푸꾸옥",
    description: "푸꾸옥 밤문화·유흥과 가라오케, 마사지, 바·클럽, 투어·골프·맛집·숙소의 선택 기준을 정리하는 가이드입니다.",
    intro: "푸꾸옥 여행은 숙소와 함께 즐길 일정을 기준으로 준비해보세요. 낮 시간의 투어부터 저녁 일정까지 이동시간과 예산을 정하고, 각 장소의 최신 운영 정보는 방문 전에 확인하세요.",
  },
  "bac-ninh": {
    name: "박닌",
    description: "박닌 업체의 공개 자료와 직접 확인할 항목을 구분한 기본 가이드입니다.",
    intro: "박닌 업체 정보는 외부 자료를 바탕으로 정리 중입니다. 현재 운영 여부와 시설은 직접 확인한 뒤 보완합니다.",
  },
  "da-lat": {
    name: "달랏",
    description: "달랏 업체의 일반 정보와 자료 출처를 정리하는 지역 가이드입니다.",
    intro: "달랏 업체의 공개 자료를 정리 중입니다. 자료 수집일과 실제 확인일을 구분하고 확인되지 않은 정보는 비워두었습니다.",
  },
} as const;

export const categories = {
  casino: {
    name: "카지노",
    description: "호텔·리조트 내 시설의 기본정보와 실제 소재지를 확인하는 정보형 목록입니다. 영업 상태는 별도 확인이 필요합니다.",
    questions: [["이 목록은 운영이 확인된 업체인가요?", "현재 운영 여부와 이용 자격은 확인되지 않았습니다. 방문 전 공식 안내를 확인해 주세요."]],
  },
  karaoke: {
    name: "가라오케",
    description: "인원별 가격 구조, 기본 세트와 별도 비용, 이용 순서를 확인합니다.",
    questions: [
      ["가격은 어떻게 확인하나요?", "기본 세트 가격만 보지 말고 이용시간, 인원 기준, 주류와 별도 비용이 포함됐는지 확인해야 합니다."],
      ["예약 전에 무엇을 물어봐야 하나요?", "방문 인원과 시간을 알리고 총 예상 금액, 추가 비용, 결제 방법을 문자로 남겨두는 것이 좋습니다."],
      ["처음 방문해도 괜찮나요?", "이용 순서와 비용을 미리 확인하고 과도한 권유가 있을 때 거절 기준을 정하면 불필요한 지출을 줄일 수 있습니다."],
    ],
  },
  massage: {
    name: "마사지",
    description: "마사지 종류와 업체별 위치, 운영시간, 코스·시설·비용을 실제 방문 기록으로 비교합니다.",
    questions: [
      ["표시 가격이 최종 금액인가요?", "세금, 팁, 추가 관리 비용이 별도인지 예약 전에 확인해야 최종 결제액을 예상할 수 있습니다."],
      ["숙소와 가까운 곳이 좋은가요?", "늦은 시간에는 유명세보다 이동 동선과 귀가 수단을 함께 고려하는 편이 안전하고 편리합니다."],
      ["사진만 보고 선택해도 되나요?", "시설 사진의 촬영 시기와 최근 후기, 운영시간을 같이 확인해야 현재 상태를 더 정확히 판단할 수 있습니다."],
    ],
  },
  club: {
    name: "클럽",
    description: "입장 조건, 테이블 비용, 혼잡 시간과 귀가 동선을 정리합니다.",
    questions: [
      ["입장료가 항상 있나요?", "업장과 요일, 이벤트에 따라 달라질 수 있으므로 방문 당일 공식 채널이나 현장에서 확인해야 합니다."],
      ["테이블을 꼭 예약해야 하나요?", "주말이나 성수기에는 예약이 유리하지만, 최소 주문 금액과 좌석 위치를 함께 확인하는 것이 좋습니다."],
      ["몇 시에 방문하는 것이 좋나요?", "분위기와 혼잡도는 시간대에 따라 달라집니다. 숙소까지 돌아갈 교통수단을 먼저 확보하세요."],
    ],
  },
  barbershop: {
    name: "이발소",
    description: "서비스 구성, 이용시간, 위치와 예약 필요 여부를 확인합니다.",
    questions: [
      ["예약이 필요한가요?", "인원이 많거나 원하는 시간이 정해져 있다면 미리 예약하고 서비스 가능 여부를 확인하는 것이 좋습니다."],
      ["서비스 구성은 모두 같나요?", "업체별로 샴푸, 면도, 마사지 등의 포함 항목과 소요 시간이 다르므로 코스표를 확인하세요."],
      ["어떤 위치가 편한가요?", "당일 일정과 숙소 이동 경로에 있는 곳을 선택하면 대기시간과 교통비를 줄일 수 있습니다."],
    ],
  },
  bar: {
    name: "바",
    description: "대화하기 좋은 분위기, 좌석, 메뉴와 숙소에서의 접근성을 비교합니다.",
    questions: [["클럽과 어떻게 나누나요?", "음악·공연·댄스 중심은 클럽, 좌석에서 음료와 대화를 즐기는 공간은 바 페이지에서 안내합니다."]],
  },
  "imperial-tour": {
    name: "황제투어",
    description: "패키지 여행의 일정 구성과 이동·숙박 포함 항목을 살펴봅니다.",
    questions: [["어떤 패키지 정보를 다루나요?", "숙박·교통·관광 일정과 포함 항목을 함께 살펴봅니다."]],
  },
  "eco-girl": {
    name: "에코걸",
    description: "현지에서 사용하는 명칭과 개인정보 보호·안전 유의사항을 살펴봅니다.",
    questions: [["이 페이지에서 예약할 수 있나요?", "아니요. 용어와 주의사항을 설명하는 페이지로, 개인 소개나 서비스 예약을 제공하지 않습니다."]],
  },
} as const;

export const categoryOrder = ["karaoke", "massage", "barbershop", "club", "bar", "casino", "imperial-tour", "eco-girl"] as const;

export type CitySlug = keyof typeof cities;
// 원본 자료의 지역값은 보존하되 공개 사이트는 두 지역만 운영합니다.
export const activeCitySlugs = ["ho-chi-minh", "vung-tau"] as const;
export type ActiveCitySlug = typeof activeCitySlugs[number];
export const activeCities = Object.fromEntries(activeCitySlugs.map(slug => [slug, cities[slug]])) as Pick<typeof cities, ActiveCitySlug>;
export const isActiveCity = (slug: string): slug is ActiveCitySlug => activeCitySlugs.some(city => city === slug);
export type CategorySlug = keyof typeof categories;

export const relatedCategoryMap: Record<CategorySlug, readonly CategorySlug[]> = {
  casino: [],
  karaoke: ["bar", "club"],
  massage: ["barbershop"],
  barbershop: ["massage"],
  club: ["bar", "karaoke"],
  bar: ["club"],
  "imperial-tour": [],
  "eco-girl": [],
};
