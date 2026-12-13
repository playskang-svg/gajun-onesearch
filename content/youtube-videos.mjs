// 관련 유튜브 영상 큐레이션 (2026-12-13 oEmbed로 존재·제목·채널 확인).
// 가전비교연구소가 만든 영상이 아니다. 카드에 채널명을 함께 보여 주고, 클릭하면 유튜브로 이동한다.
// 새 영상을 넣을 때는 https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<id>&format=json
// 으로 실제 제목·채널을 확인한 뒤에만 추가한다. ID·제목을 지어내지 않는다.
export const YOUTUBE_VIDEOS = {
  cleaner: [
    { id: 'AUmYgbTc0MQ', title: '39만 원 vs 174만 원: 로봇청소기, 비싼 게 무조건 좋을까?', channel: '가전픽' },
    { id: 'NrksJIJI82s', title: '2026 로봇청소기 추천 TOP3｜물걸레, 롤러·회전·트랙 뭐가 다를까?', channel: '뿌요잉' },
    { id: 'BhESvXBGhQU', title: '삼성·LG·샤오미 무선청소기 5종 비교: 내 돈 쓰기 전 꼭 보세요', channel: '가전픽' },
    { id: 'Dynw0zOs1sg', title: '로봇청소기 브랜드 비교 Top 5 | 17만 샤오미부터 114만 로보락까지, 뭐가 다를까', channel: '사장님 찐템' },
    { id: 'IYRg45wiCrw', title: '무선 핸디청소기 추천 TOP 5, 26,900원부터 123,120원까지', channel: '오늘의템' },
  ],
  washer: [
    { id: 'xLuNsUFekyk', title: '삼성 vs LG 세탁건조기, 300만 원 아끼는 실패 없는 구매 기준', channel: '가전픽' },
    { id: '5pbTcoqRidI', title: '2026 일체형 세탁건조기 비교｜삼성 비스포크 AI 콤보 vs LG 트롬 AI 워시콤보, 건조 1kg 차이 체감될까?', channel: '결제전' },
    { id: 'CNj7ckKicHw', title: '월세까지 얻어 끝장비교한 세탁건조기 일체형비교! 비스포크 AI 콤보 1세대 vs 2세대ㅣ니돈내맘', channel: '귀곰' },
  ],
  aircon: [
    { id: '7zfDlze4TP4', title: '2026년 벽걸이형 에어컨 호갱 피하는 법, 구매 가이드 9분 총정리 (Feat. 원룸 자취생 사무실 에어컨 추천,  삼성 에어컨, LG 에어컨, 캐리어 인버터 에어컨)', channel: 'IT덕질남' },
    { id: 'fDdIodDK_nI', title: '“모르고 사면 전기료 폭탄!” 전기세 아끼려면 이렇게 사세요! 2024년 에어컨 비교 추천🔥┃2in1에어컨┃스탠드에어컨┃벽걸이에어컨┃창문형에어컨┃이동형에어컨┃천장형에어컨┃', channel: '리뷰머신' },
    { id: 'l3qrKV_Fu7E', title: '"진짜 적게 나오네" 에어컨 전기요금 확 줄이는 방법 (이승훈 대표 1부)', channel: '지식인사이드' },
  ],
  fridge: [
    { id: '5Q7G9SLEeVk', title: '김치냉장고 추천 2026 | 김치 말고 뭘 넣느냐가 먼저', channel: '골라줌마' },
    { id: 'WosyGK-S9Cc', title: '김장 전에 김치냉장고 바꾸실 분 꼭 보세요｜같은 4도어인데 100만 원 넘게 차이 나는 진짜 이유 BEST4 [딤채·김치플러스·김치톡톡]', channel: '리뷰 늘보' },
    { id: 'UE2y6u-pizQ', title: '2026 스탠드형 김치냉장고 추천｜뚜껑형과 차이, 삼성 김치플러스 vs LG 김치톡톡 3도어', channel: '비교끝' },
    { id: 'nxguFFVvaE4', title: '김치냉장고 추천 2026 TOP5 | 뚜껑형이냐 스탠드형이냐, 이것부터 정하세요', channel: '리정남 - 상품리뷰정리하는남자' },
  ],
  tv: [
    { id: 'GREJkPtpq1k', title: '삼성 TV 65인치, 비싼 게 무조건 좋을까? 크리스탈 UHD부터 OLED까지 팩트 체크', channel: '가전픽' },
    { id: '_RkzNGq4zAg', title: 'OLED vs QLED vs LED TV: What’s the Difference? Which TV Should You Buy in 2025?', channel: 'Variety Next' },
  ],
  kitchen: [
    { id: 'lNW5K4K9W70', title: '에어프라이어 뭘 사야 할까? 바스켓·글라스·스팀오븐 5분 정답', channel: '가전정답' },
    { id: 'GXrWh9ypqeE', title: '에어프라이어 추천 2026, 이거 모르고 사면 후회합니다', channel: '리정남 - 상품리뷰정리하는남자' },
    { id: 'Oh5TXY3oFTE', title: '식기세척기 추천 Best 5!', channel: '리정남 - 상품리뷰정리하는남자' },
    { id: '1bMMW7dthdU', title: 'LG식세기 추천, 3년 실사용후기 뭐가 좋아졌나?', channel: '가전만랩' },
  ],
  season: [
    { id: '8o7Z7ShInC8', title: '"가습기 고민 끝!" 2026년 가습기 추천 Best5🔥이중에서 고르세요!｜가열식 가습기｜초음파 가습기｜복합식 가습기｜신생아 가습기', channel: '리뷰머신' },
    { id: 'co4p3SRPPmM', title: '가습기 추천 TOP5 — 리뷰어 11인 추천 합산 1위는?', channel: '리뷰의리뷰' },
    { id: 'i-KLn0uSK7A', title: '2026 PTC 온풍기 추천 TOP5 | 욕실·방·거실 공간별로 딱 정해드립니다 (한 달 전기세 계산까지)', channel: '뭐살랩' },
    { id: 'pGQg5bcI0Bk', title: '온풍기 추천 2026 전기히터 3종 가성비 비교 (다이슨 신일 보국 PTC 온풍기)', channel: '오늘의가전' },
    { id: 'bHDOjo0Ia9Y', title: '2026 가습기 추천 | 가열식 vs 초음파식 3종, 조지루시·신일·케어팟 실제 후기 비교', channel: '요즘N' },
  ],
  digital: [
    { id: 'SQyFSYsti9o', title: '"가성비 게이밍 노트북 Best6!" 2026 게이밍노트북 추천 비교🔥게임, 용도, 티어별 순위 총정리｜노트북 추천｜겜트북추천｜2026노트북｜5060노트북｜5070노트북｜18인치｜', channel: '리뷰머신' },
    { id: 'LXxJhqgVbCs', title: '2026 감가 제대로 맞아 100만원대 진입한 용도별 가성비 노트북 추천 BEST5 지금이 가장 저렴합니다', channel: '리뷰하는 펭귄 \'리펭\'' },
    { id: 'lMlcYpSJCFg', title: '가성비 노트북 추천 BEST3 | "79만 원짜리 노트북, 샀다가 후회할까요?"', channel: '원포인트c' },
  ],
  beauty: [
    { id: 'XwFZw0ZAI-o', title: '드라이기, 다 거기서 거기라고 생각하세요? 드라이기 추천 2026｜다이슨 파나소닉 JMW 블라우풍트 파테크 5종 비교', channel: '할인정보요' },
    { id: 'vHMatOfiNxY', title: '드라이기 10배 비싸면 10배 좋을까? 11종 전부 비교', channel: '스완SWAN_현실남자관리' },
  ],
  common: [
    { id: 'AUmYgbTc0MQ', title: '39만 원 vs 174만 원: 로봇청소기, 비싼 게 무조건 좋을까?', channel: '가전픽' },
    { id: '8o7Z7ShInC8', title: '"가습기 고민 끝!" 2026년 가습기 추천 Best5🔥이중에서 고르세요!｜가열식 가습기｜초음파 가습기｜복합식 가습기｜신생아 가습기', channel: '리뷰머신' },
    { id: 'xLuNsUFekyk', title: '삼성 vs LG 세탁건조기, 300만 원 아끼는 실패 없는 구매 기준', channel: '가전픽' },
    { id: 'lNW5K4K9W70', title: '에어프라이어 뭘 사야 할까? 바스켓·글라스·스팀오븐 5분 정답', channel: '가전정답' },
  ],
};

// 글 카테고리(site.mjs)와 노써치식 카테고리 id(ns-cats)를 위 키로 잇는다.
const ALIAS = {
  washer: 'washer', 'washing-machine': 'washer', 'drying-machine': 'washer', 'washer-dryer-combo': 'washer',
  'clothing-purifier': 'washer',
  aircon: 'aircon', 'air-conditioner': 'aircon', 'window-air-conditioner': 'aircon', 'portable-air-conditioner': 'aircon',
  fridge: 'fridge', refrigerator: 'fridge', 'kimchi-refrigerator': 'fridge', 'kimchi-refrigerator-topdoor': 'fridge',
  'mini-refrigerator': 'fridge',
  tv: 'tv', 'broadband-tv': 'tv',
  cleaner: 'cleaner', 'robotic-vacuum-cleaner': 'cleaner', 'cordless-vacuum-cleaner': 'cleaner',
  'portable-vacuum-cleaner': 'cleaner', 'mop-cleaner': 'cleaner', 'corded-vacuum-cleaner': 'cleaner', airduster: 'cleaner',
  kitchen: 'kitchen', 'dish-washer': 'kitchen', 'air-fryer': 'kitchen', 'rice-cooker': 'kitchen',
  'coffee-machine': 'kitchen', 'electric-pot': 'kitchen', blender: 'kitchen', 'electric-cooktop': 'kitchen',
  'water-purifier': 'kitchen', microwave: 'kitchen', 'ice-maker': 'kitchen', 'garbage-disposer': 'kitchen',
  season: 'season', humidifier: 'season', dehumidifier: 'season', 'air-purifier': 'season',
  'electric-heater': 'season', 'fan-heater': 'season', 'bathroom-heater': 'season', 'electric-mattress': 'season',
  'water-heated-mattress': 'season', 'air-circulator': 'season', 'electric-fan': 'season', 'portable-fan': 'season',
  digital: 'digital', notebook: 'digital', monitor: 'digital', mouse: 'digital', keyboard: 'digital',
  tablet: 'digital', smartphone: 'digital', 'beam-projector': 'digital',
  beauty: 'beauty', 'hair-dryer': 'beauty', 'electric-toothbrush': 'beauty', 'electric-razor': 'beauty',
  common: 'common',
};

/** 카테고리에 맞는 영상 먼저, 부족하면 공통 영상으로 채워 limit개. 중복 제거. */
export function videosFor(key, limit = 4) {
  const primary = YOUTUBE_VIDEOS[ALIAS[key]] || [];
  const seen = new Set();
  const out = [];
  for (const v of [...primary, ...YOUTUBE_VIDEOS.common]) {
    if (seen.has(v.id)) continue;
    seen.add(v.id);
    out.push(v);
    if (out.length >= limit) break;
  }
  return out;
}
