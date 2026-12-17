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
export function videosFor(key, limit = 4, { fill = true } = {}) {
  const primary = YOUTUBE_VIDEOS[ALIAS[key]] || [];
  const seen = new Set();
  const out = [];
  for (const v of fill ? [...primary, ...YOUTUBE_VIDEOS.common] : primary) {
    if (seen.has(v.id)) continue;
    seen.add(v.id);
    out.push(v);
    if (out.length >= limit) break;
  }
  return out;
}

// 글 주제별 대표 영상 (2026-12-16 유튜브 검색 + oEmbed로 존재·제목·채널·임베드 허용 확인).
// 글 상단 "추천제품 보기"를 누르면 이 중 하나가 대표 이미지 자리에서 재생된다.
export const TOPIC_VIDEOS = {
  // 2026-12-16 IT 키워드 100편용 주제(유튜브 검색 + oEmbed 200 확인)
  tablet: [
    { id: '6kts5yixj14', title: "아이패드 뭐 사야 할까? 2026 하반기 아이패드 구매가이드", channel: "심플 Simple" },
    { id: 'pFI_AcmuvFs', title: "2026 아이패드 사기 전 무조건 필독 초보자용 아이패드 2026년 구매가이드 대공개! 제발 비싸게 사지 마세요 l 태블릿추천ㅣ아이패드ㅣ아이패드미니ㅣ아이패드에어ㅣ아이패드추천", channel: "잇테크ITech " },
    { id: '552ox4Zssp8', title: "아이패드 이제 이렇게 사세요 | 2026 아이패드 구매가이드", channel: "심플 Simple" },
    { id: 'CwXHFfhO75E', title: "갤럭시탭 구매 전 필수 시청, 2026년 최종판 총정리 구매가이드! 150만 원 아끼는 방법ㅣ태블릿추천ㅣ갤럭시탭S10FEㅣ갤럭시탭S11ㅣ갤럭시탭A11ㅣ가성비태블릿ㅣ갤럭시탭S12", channel: "잇테크ITech " },
  ],
  galaxytab: [
    { id: 'CwXHFfhO75E', title: "갤럭시탭 구매 전 필수 시청, 2026년 최종판 총정리 구매가이드! 150만 원 아끼는 방법ㅣ태블릿추천ㅣ갤럭시탭S10FEㅣ갤럭시탭S11ㅣ갤럭시탭A11ㅣ가성비태블릿ㅣ갤럭시탭S12", channel: "잇테크ITech " },
    { id: 'UDXkVqLQS9o', title: "2026 최종판 태블릿 추천, 갤럭시탭 사기 전에 반값 레노버 태블릿, 이 중에서 고르세요! 가성비 태블릿 추천 BEST5 [태블릿추천, 가성비태블릿, 갤럭시탭, 샤오신패드]", channel: "잇테크ITech " },
    { id: 'cEjIXnoyBlk', title: "2026 갤럭시탭 사기 전에 이거 모르면 돈 날립니다 용도별 종결 가성비 갤럭시탭 완벽 구매가이드 가성비 태블릿 추천 BEST4 [태블릿추천, 갤럭시탭]", channel: "리뷰하는 펭귄 '리펭'" },
  ],
  keyboard: [
    { id: 'WTyljOGmpbE', title: "키보드에 쓴 돈만 1억! 2025년 최고의 키보드는?", channel: "눈쟁이" },
    { id: 'C7EJvbGhSPM', title: "2026 가성비 게이밍 키보드 추천3 | 굳이 30만 원 주고 로지텍, 레이저 사지 마세요.", channel: "리뷰냥이" },
    { id: 'BDv2JIX_hUs', title: "기계식 키보드 추천? 입문? 하나도 모르는 제가 물어봤습니다", channel: "비됴클래스" },
  ],
  mouse: [
    { id: 'RRaqW9gge64', title: "마우스에 쓴 돈만 4천만원! 2026년 최고의 마우스는?", channel: "눈쟁이" },
    { id: 'KJGp1Z8T9AY', title: "2026 가성비 끝판왕 마우스 TOP5 골라봤습니다.", channel: "게임장비리뷰 겜용이" },
    { id: 'TU4XBf1meSs', title: "로지텍 마우스 10개 넘게 써보고 딱 3개만 추천합니다! (휴대용·사무용·게임용)", channel: "알뜰연구소" },
  ],
  pc: [
    { id: 'T06f5rEIW6o', title: "최신 컴퓨터견적 추천｜그래픽카드 가격 상승! 가격대별 가성비 게이밍 PC 사 총정리", channel: "벡스컴" },
    { id: 'c4o8ErKqvwU', title: "컴퓨터견적 추천｜그래픽카드 가격 상승! 가격대별 게이밍 PC 사양 월간 총정리", channel: "벡스컴" },
    { id: 'MESv8SekIWo', title: "12월 컴퓨터견적 추천｜DDR4 가격인하! 가격대별 게이밍 PC 사양 월간 총정리", channel: "벡스컴" },
  ],
  audio: [
    { id: 'ndeGX8dCzCc', title: "2026년 게이밍헤드셋 추천 | 딱 3개만 보세요, 용도별 끝판왕 종결해드립니다.", channel: "리뷰냥이" },
    { id: 'g9MyyxhAtjY', title: "2026 게이밍 헤드셋 추천 I 공간감, 음질 좋은 헤드셋은 뭘까? I 로지텍 아스트로 A50, 하엑클3, 스틸시리즈", channel: "리뷰시성비" },
    { id: 'zreGk4EqVdc', title: "게이밍 헤드셋 추천 꼭 비싼거 살 필요 없는 이유? 검증된 게이밍 헤드셋 명작 BEST5!", channel: "리뷰하는 지름신" },
  ],
  charger: [
    { id: 'bHcnwk0VXiI', title: "쿨링팬 달고 끝판왕이라는 맥세이프 보조배터리? 다들 추천해서 사봄 ㅋㅋ", channel: "ITSub잇섭" },
    { id: 'WrAGZu7dRB0', title: "보조배터리 추천 2026 TOP5 | 비행기 타기 전에, 바뀐 기준부터 보세요", channel: "리정남 - 상품리뷰정리하는남자" },
    { id: '8NG6I0g_gHU', title: "보조배터리 광인의 내돈내산 1티어 보조배터리 추천", channel: "제인킴" },
  ],
  network: [
    { id: 'R81qEmIUHlI', title: "2026 공유기 추천 TOP3 | 3가지 끝내는 공유기 선택 가이드", channel: "리뷰냥이" },
    { id: 'vsS0A6BwaKE', title: "인터넷 가입하면 공짜로 주는 공유기 과연 쓸만할까? 직접 테스트 해봤습니다 ㅋㅋ", channel: "ITSub잇섭" },
    { id: 'JCdwLgw_74k', title: "팰월드 때문에 공유기 새로 삽니다;; 쓸데없이 진지한 가정용 유무선공유기 고르기 ㅋㅋㅋ", channel: "ITSub잇섭" },
  ],
  printer: [
    { id: 'zBPALny_N_I', title: "프린터, 제발 아무거나 사지 마세요! (앱손·캐논·삼성·브라더 완벽 비교) | 복합기 프린터 추천", channel: "김타치" },
    { id: 'Q-sLS9hGKxQ', title: "2026 가정용 프린터, 캐논 살 뻔하다 엡손 L6390 산 이유? (20~40만원대·자동양면·스캔복사 비교), 광고X", channel: "꼼꼼리뷰, 살림꿀템!" },
    { id: 'neknwzDBles', title: "제발 '싼 거' 말고 '맞는 거' 사세요! 프린터 3종 TOP9 장단점 총정리 | 무한잉크 프린터 복합기 | 컬러 흑백 레이저 프린터 복합기 추천", channel: "김타치" },
  ],
  ice: [
    { id: '-6wwc06mgPE', title: "가정용 제빙기 추천 전 꼭 보세요｜냉동실 얼음틀과 직접 비교해봤습니다", channel: "파이널컷무비 finalcut-m" },
  ],
  energy: [
    { id: 'BctzXa_-IqY', title: "가전제품 에너지소비효율 1등급과 2등급 차이 실제 전기세 차이와", channel: "아는쇼퍼" },
  ],
  humidifier: [
    { id: 'aL8BOn5J77Q', title: "가열식 가습기, 가격 차이만큼 성능 차이도 정말 컸을까요? 가열식 가습기 7종 비교!", channel: "노써치" },
    { id: '8o7Z7ShInC8', title: "\"가습기 고민 끝!\" 2026년 가습기 추천 Best5🔥이중에서 고르세요!｜가열식 가습기｜초음파 가습기｜복합식 가습기｜신생아 가습기", channel: "리뷰머신" },
    { id: 'WVhqibToVXA', title: "가습기에 N천만원 쓴 도른자가 고른 26년 최고의 가습기(가열식편) l 내돈내산", channel: "귀곰" },
  ],
  dehumidifier: [
    { id: 'g7hRIteczzw', title: "최고의 제습기 그냥 이거 사라!(26년 ver.) l 내돈내산", channel: "귀곰" },
    { id: 'qKit8Fv594E', title: "비 오면 이미 품절! 제습기 10종 성능비교 + 추천 제품 정리!", channel: "노써치" },
    { id: 'p2cwL6Vr5vg', title: "2026년 제습기 싹다 비교!! 제발  믿고보세요! 삼성,엘지,위닉스,쿠쿠 모델 60개 비교후 내린 결론! 가성비부터 끝판왕까지 떠먹여줌", channel: "가전만랩" },
  ],
  airpurifier: [
    { id: 'aqrno5B1UuM', title: "K-공기청정기의 위엄? 마케팅팀 대신 연막탄 터트려봄. 공기청정기 8종 성능비교!", channel: "노써치" },
    { id: 'xjyu43CCVww', title: "S급 공기청정기 골라내기. 고르는 법부터 추천 제품까지!", channel: "노써치" },
    { id: 'HAW1BlwXtTY', title: "미세먼지 때문에 공기청정기 구매한다면 꼭 보세요! 가격대별 추천 제품 총정리", channel: "가전만랩" },
  ],
  heater: [
    { id: 'VcuLw9VLZAQ', title: "전기 히터 vs 온풍기 vs 컨벡터 비교 추천!", channel: "아정당" },
    { id: 'PC5UUW5GJpQ', title: "2026 전기히터 추천 BEST5, 온풍기·컨벡터·라디에이터 이거 모르고 사면 후회합니다", channel: "가전픽" },
    { id: 'qGxFqU1O948', title: "2026 온풍기 추천 TOP5｜한 달 전기요금 2천 원과 10만 원, 차이가 나는 이유 (평당 300W로 고르는 법)", channel: "이걸로해" },
  ],
  mattress: [
    { id: 'qxuXsqj8kxk', title: "“전기장판 사기 전에 꼭 보세요!” 2026 전기장판 비교 추천 🔥전기장판추천｜전기매트추천｜탄소매트추천｜온열매트추천｜가성비전기장판｜보국｜일월｜텐드리｜닥터스｜꾸민가｜", channel: "리뷰머신" },
    { id: 'jBMgvSvEvGg', title: "이렇게 명쾌하게 1위가 나온다고? 전기매트 그냥 이거 사라(26년ver.) l 내돈내산", channel: "귀곰" },
    { id: 'YRbu-PFS3Ok', title: "2026 온수매트 추천 BEST 5 | 온수매트 고르는 법｜난방·관리·편의 기능, 어디까지 필요할까?", channel: "리뷰냥이" },
  ],
  fan: [
    { id: 'mAJhRLTSXv0', title: "\"서큘레이터 아무거나 사지마세요\" 2026 선풍기, 서큘레이터 비교 추천 BEST4🔥서큘레이터추천┃선풍기추천┃캠핑서큘레이터┃미로┃듀플렉스┃스테나┃샤크┃", channel: "리뷰머신" },
    { id: '475xt88GYeg', title: "냉방효율 극적으로 올려주는 서큘레이터 그냥 이거 사라! l 내돈내산", channel: "귀곰" },
    { id: 'Q5GoVvM-Ep0', title: "비교 테스트만 23가지! 26년 무선 선풍기 압도적 끝판왕은 이것!ㅣ내돈내산", channel: "귀곰" },
  ],
  robot: [
    { id: 'CYc-zmTb_wM', title: "로봇청소기 추천 2026 | LG·삼성·로보락 비교 구매가이드 (코드제로 R5·비스포크 AI 스팀·S10 맥스V 울트라)", channel: "똑쓸" },
    { id: 's8aaH8jn9KU', title: "로봇청소기에 전세값 박은 로청광인이 뭐 살지 딱 정해드림! 26년ver.", channel: "귀곰" },
    { id: 'Yqnkf8WwSV0', title: "2026 로봇청소기 추천 TOP5 | 우리 집 바닥에 맞는 한 대 (로보락·드리미·LG 코드제로·삼성 비스포크)", channel: "요즘뜨는가전" },
  ],
  cordless: [
    { id: 'fU84gQGfsec', title: "2026 무선청소기 추천! 신제품보다 기존 모델이 정답인 이유! 5대 브랜드 추천 요약!", channel: "가전만랩" },
    { id: 'TSIliEeWW8U', title: "2026 무선청소기 추천 TOP4ㅣ비싼거 사지마세요! 10만원대부터 삼성 LG 샤크까지 싹 다 비교", channel: "뭐살까" },
    { id: 'OI5MrnZf88o', title: "손목무게 1kg도 안 됨! 초경량 스테이션 무선 청소기 그냥 이거사라ㅣ내돈내산", channel: "귀곰" },
  ],
  dishwasher: [
    { id: 'ZImx9YvMf7Y', title: "식기세척기 추천 | 삼성 LG 가성비 비교! 6인용 12인용 14인용 용량별 딱 5가지만 보세요", channel: "가전큐레이터 김플랜" },
    { id: 'zr43LEyaBrI', title: "2026 식기세척기 추천 TOP4｜삼성 vs LG 돈 더 주고 살 기능은 따로 있습니다", channel: "결제전" },
    { id: '4R25UyjnWwU', title: "6인용 식기세척기 추천｜사기 전 필수 시청! 삼성 vs 쿠쿠 vs 마이디어", channel: "베러초이스" },
  ],
  airfryer: [
    { id: '5GTAp_RMEHc', title: "에어프라이어 유료 광고에 지친 당신을 위해 직접 사서 비교했습니다", channel: "노써치" },
    { id: 'oBFQCDD5rOI', title: "에어프라이어 추천 전 필수시청 영상｜인기 11종 후기 22,800개 해부 완료", channel: "부브뷰" },
    { id: 'o98a7prgGJ0', title: "2026 에어프라이어 추천ㅣ에어프라이어 구매 가이드ㅣ바스켓형,오븐형", channel: "뭐살까" },
  ],
  rice: [
    { id: 'Gzd6lDj9iHY', title: "똑같이 생긴 전기밥솥인데, 가격은 왜 이렇게 다를까요? (2026년 밥솥 가이드)", channel: "노써치" },
    { id: '9xH8veDEDmo', title: "2026 전기밥솥 추천! 대기업 상술 속지 마세요 (쿠쿠 vs 쿠첸 딱 정해드립니다)", channel: "뭐살랩" },
    { id: '45plFWJtIfg', title: "전기밥솥 이 영상보면 최소한 10만원은 아끼실 수 있습니다.(쿠쿠vs쿠첸 500개 모델 비교)", channel: "노써치" },
  ],
  coffee: [
    { id: 'knYvbH22MjU', title: "캡슐 커피머신 추천 2026년 | 머신 고르기 전에 봐야할 영상 | 네스프레소 vs 돌체구스토 비교", channel: "아이엠템 (ITEM)" },
    { id: 'i5aV0zbEsIc', title: "전자동 커피머신 아무거나 사면 후회합니다 가정용 커피머신 추천 BEST3(필립스, 드롱기, 제니퍼룸)", channel: "커피머신 상담소" },
    { id: 'UkNpJer_3sU', title: "필립스 라떼고 최상위 vs 가성비 모델 비교! 커피 머신 선택 꿀팁", channel: "배아재" },
  ],
  water: [
    { id: 'IFNXZlKYS80', title: "정수기 9종 비교, 비용만 1,500만원. 2달 동안 다 뜯어보며 비교했습니다.(쿠쿠, 코웨이, SK매직, LG, 삼성, 원봉, 세스코, 청호, 큐밍)", channel: "노써치" },
    { id: 'QNTG-v0fU0M', title: "직수 정수기 추천 TOP4, 이 영상 하나만 보고 결정하세요! 2026년 정수기 비교 총정리 (코웨이·LG·SK매직·쿠쿠)", channel: "슬기로운 가전생활" },
    { id: 'uLFtUnxOmOE', title: "협찬 X) 26년 11월 인기 냉온정수기 9종 비교 추천! (렌탈vs구매 가격 직수 LG SK매직 코웨이 웰스 쿠쿠 청호나이스 비스포크 현대큐밍)", channel: "아정당" },
  ],
  cooktop: [
    { id: 'b0kMZpSW9yg', title: "인덕션, 이젠 출력이 중요한 게 아닙니다. 가격 차이가 나는 이유는 따로 있습니다. (26년 인덕션 완벽 가이드)", channel: "노써치" },
    { id: 'cMVLo1k66IE', title: "비싼 인덕션보다 잘 팔린 제품은? 2026 가성비 인덕션 추천 총정리", channel: "가전만랩" },
    { id: 'r4pnk_Ulqog', title: "협찬X) 인덕션 추천! 삼성 vs LG vs 쿠쿠 성능 극한 비교해봤습니다! 이 제품은 절대 사지마세요! (사용법 설치 3구 조리 테스트 렌탈vs구매)", channel: "아정당" },
  ],
  oven: [
    { id: 'RuD16sImm_U', title: "2026 LG 전자레인지·광파오븐 총정리! 16만원 vs 90만원 비싼 만큼 좋을까? 라인업별 차이점부터 추천 제품까지", channel: "가전만랩" },
    { id: '5jqy4VfTswQ', title: "2026 전자레인지 추천 BEST5, 17만 원부터 41만 원대까지 이거 모르고 사면 후회합니다", channel: "가전픽" },
    { id: 'wzs9XUrV-Pk', title: "에프 있는데 오븐 또 사? 좁은 주방 필살기 정해드림! (전자레인지vs에어프라이어vs광파오븐)", channel: "스튜디오 몰링 Studio Malling" },
  ],
  blender: [
    { id: 'FTe0Xp-ubdg', title: "비싼 블렌더 꼭 필요할까? 저렴이로도 충분한 이유! - 추천 2종", channel: "장박사의 구매중독" },
    { id: 'W-Cr1QTTp-8', title: "믹서기 추천!! 주스 전문가가 선정한 실패 없는 TOP 5", channel: "주스 만들기 해독주스 & 스무디" },
    { id: 'd3oEw6Xh69g', title: "2025년 실용적인 블렌더 비교 추천 Best 5 | 비싼 제품 안사도 되는 가성비 믹서기, 블렌더  | 닌자, 필립스, 테팔, 해피콜, 초고속", channel: "꿀템구매" },
  ],
  kettle: [
    { id: 'T67qW0O_C2A', title: "키친아트·쿠쿠·필립스·드롱기·휴롬 한 번에 정리 | 2026 전기포트 추천 TOP 5 (3만 원대~16만 원대)", channel: "모노테크" },
    { id: 'hPHysR5pisg', title: "전기포트 추천｜온도조절 꼭 필요할까? 테팔 로프트·센스 2종 비교", channel: "쓸모살핌" },
    { id: '3oCQFxfh3dU', title: "전기포트 추천! 가격, 위생, 디자인, 배송까지 한방에 다잡음!", channel: "핏앤초이스Fit&Choice" },
  ],
  disposer: [
    { id: 'XIaq6x6_D4I', title: "2026 음식물처리기 추천 BEST5, 건조분쇄부터 미생물까지 이거 모르고 사면 후회합니다", channel: "가전픽" },
    { id: 'UfOcIFZvWRY', title: "비교해보니 1위가 압도적! 음식물처리기 그냥 이거 사라!ㅣ내돈내산", channel: "귀곰" },
    { id: 'vMYvfYsVEug', title: "4년 써본 음식물처리기 추천ㅣ미생물 vs 건조분쇄형 비교", channel: "똑주부" },
  ],
  dryer: [
    { id: 'aZFHsnZ0A6w', title: "건조기 고르는 기준, 이번에 또! 바뀌었습니다. (26년 라인업 비교와 브랜드별 추천 제품까지 싹!)", channel: "노써치" },
    { id: 'KbxyR_dv24U', title: "건조기 이 영상 보고 고르면 💰20만 원은 아낍니다. 두 번 보세요!", channel: "노써치" },
    { id: 'VCbL3OqgwhU', title: "2025 가성비 건조기 추천 (세탁기 혼합 x, 건조기만 o)", channel: "픽플레이" },
  ],
  washer: [
    { id: 'k7N4Sns-LLA', title: "LG/삼성 세탁기, 드럼세탁기부터 통돌이세탁기까지 싹다 비교!", channel: "노써치" },
    { id: 'aJ10ngB1J7U', title: "비싼 세탁기 필요 없습니다? 삼성·LG 통돌이 가격대별 추천", channel: "가전만만" },
    { id: 'QNKNgumO--Q', title: "통돌이세탁기 30만원대 vs 130만원대 뭔 차이길래?｜통돌이 추천 모델 총정리!1(삼성vs엘지vs쿠쿠)", channel: "가전만랩" },
  ],
  styler: [
    { id: 'M-6CtIQKnd4', title: "긴급! 지금은 추천 모델 싹 바꿉니다! LG스타일러 VS 삼성 에어드레서 구매전 필수 시청!", channel: "가전만랩" },
    { id: 'tx-HvOuMb2Y', title: "옷 주름 진짜 펴질까? LG 스타일러 삼성 에어드레서 비교｜의류관리기 구매 전 꼭 보세요", channel: "가전만랩" },
    { id: 'GUKpxopepQU', title: "LG스타일러, 저라면 이거삽니다.", channel: "똑똑한유부남의 가전연구소" },
  ],
  kimchi: [
    { id: 'Z_6mE2gwRik', title: "돈 아끼는 진짜 필요한 정보만 알려드립니다.김치냉장고 제발 이렇게 사세요.", channel: "피크픽-PEAK’s PICK" },
    { id: 'VZdiGXSNgJo', title: "26년 최신! 김치냉장고 비교 추천! 이것만 알면 반값에 삽니다! 무조건 싸게 사는 꼼수 3가지! (구매가이드 렌탈 구매 정리 사용법 김치보관법 브랜드 전기세 성능)", channel: "아정당" },
    { id: 'UE2y6u-pizQ', title: "2026 스탠드형 김치냉장고 추천｜뚜껑형과 차이, 삼성 김치플러스 vs LG 김치톡톡 3도어", channel: "비교끝" },
  ],
  fridge: [
    { id: 'GsUC-7ONvoo', title: "2026년 냉장고 사기 전에 이거 모르면 돈날립니다 똑같이 생겼는데 400만원이나 차이나는 이유 LG오브제냉장고 삼성비스포크냉장고[냉장고추천, LG오브제냉장고, 삼성냉장고]", channel: "리뷰하는 펭귄 '리펭'" },
    { id: 'XUzeaOvhkW4', title: "눈으로 직접 보여드릴게요! 100만원부터 600만원까지 냉장고 금액차이 나는 이유 (냉장고 전체 모델 준비 완료🔥)", channel: "피크픽-PEAK’s PICK" },
    { id: 'dZkX5FTuM78', title: "2026 4도어 냉장고 추천 Best 5｜이거 모르고 사면 10년 동안 후회! (삼성 비스포크 AI·LG 디오스 오브제컬렉션 매직스페이스)", channel: "가전로그" },
  ],
  projector: [
    { id: 'HNICPA9KHh4', title: "4K 빔프로젝터 추천 6종 비교｜비싸게 사도 망하는 이유 (삼성·LG 시네빔·벤큐·엡손·하이센스·엑스지미)", channel: "리뷰아재" },
    { id: 'mAYD1MOanjU', title: "비싼 빔프로젝터 샀다가 후회하는 이유 | 돈 낭비 없는 가성비 빔프로젝터 추천 5가지", channel: "탑픽리뷰" },
    { id: 'LwRv0g7OHgk', title: "비싼 게 답일까요? 빔프로젝터 4대 써보고 골랐습니다 (XGIMI 구매가이드)", channel: "고나고" },
  ],
  soundbar: [
    { id: 'tIH1yeIudPk', title: "2026 가격대별 사운드바 5종 | 비교 비싼 사운드바는 뭐가 다를까? | JBL, TCL, 삼성", channel: "리뷰냥이" },
    { id: 'x-LkQNZqkow', title: "2026 TV 사운드바 추천 Best 5｜2.0? 5.1.1? 모르고 사면 100% 돈낭비합니다 (TCL·삼성 JBL·LG 사운드바)", channel: "가전로그" },
    { id: '1LNVqdXFe7w', title: "2026 하반기 TV 사운드바 추천 BEST5｜돈낭비 하지 말고 이중에서 고르세요 (LG·삼성·JBL)", channel: "리뷰탐구" },
  ],
  tv: [
    { id: 'NWt59M4yRBQ', title: "이 영상 보기 전에 TV 사지 마세요! 2026 내게 맞는 TV 고르는 법 완벽 정리ㅣTV제발 이렇게 사세요ㅣ삼성TVㅣLG티비ㅣ가성비티비ㅣ티비 구매가이드ㅣTV 추천", channel: "잇테크ITech " },
    { id: 'n4gtEtJkAKw', title: "65인치 vs 75인치 TV 추천 2026 | 삼성·LG 같은 값 미니LED vs 대화면 비교 구매가이드 (MH75·UH8500·QNED65·NU850)", channel: "똑쓸" },
    { id: 'MOkUwaLsurY', title: "TV 고르기 어려운 사람의 98%가 모르는 3가지 (삼성 LG TV 구매 가이드 / 평수별 인치, 라인업, 모델명 총정리)", channel: "가전큐레이터 김플랜" },
  ],
  notebook: [
    { id: '4O2-cpvTg80', title: "\"2026 가성비 노트북 추천!\" 용도별, 가격대별 Best4🔥｜대학생, 사무용, 게임용, 영상편집 비교 총정리｜그램｜LG｜레노버｜HP｜국산노트북｜공대노트북｜코딩노트북｜ai노트북｜", channel: "리뷰머신" },
    { id: 'KJe4fWvskm4', title: "\"비싼 노트북 사지 마세요\" 2026 노트북 추천 BEST5🔥｜대학생 노트북｜가성비 노트북", channel: "삼원전자" },
    { id: 'r_oQVOLhDpE', title: "2026 노트북 브랜드별 숨겨진 장단점 총정리! 노트북 사기 전 필수시청ㅣ레노버ㅣ삼성ㅣLGㅣ에이수스ㅣmsiㅣ2026 가성비 노트북 추천ㅣ노트북 제발 비싸게 사지마세요ㅣ노트북추천", channel: "잇테크ITech " },
  ],
  monitor: [
    { id: '2xAmKtfezzc', title: "'10만원' 모니터면 충분할까? FHD부터 4K까지, 용도별 가성비 모니터 추천 TOP10", channel: "김타치" },
    { id: '-QOvHYypL9s', title: "한번 사면 평생쓰는 가성비 모니터 추천 BEST5 완벽 비교 총정리 제발 비싸게 사지 마세요", channel: "리뷰하는 펭귄 '리펭'" },
    { id: '-f5nGzfsBCc', title: "모니터 27인치 vs 32인치, 나에게 필요한 모니터 크기 및 해상도 찾는 방법", channel: "IT덕후" },
  ],
  hairdryer: [
    { id: 'vHMatOfiNxY', title: "드라이기 10배 비싸면 10배 좋을까? 11종 전부 비교", channel: "스완SWAN_현실남자관리" },
    { id: 'buYeXClzDi8', title: "가성비 최고 헤어드라이어 찾았습니다! 의외의 성능 1등 제품은?", channel: "노써치" },
    { id: 'Z3WW2q5re6g', title: "드라이기 8종 비교, 빠르고 모발 손상없는 드라이기를 찾아서..🔍", channel: "에이로그 뷰티&라이프💕" },
  ],
  toothbrush: [
    { id: 'j5NL3NXQke8', title: "치과의사가 20개 써보고 골라드림 | 전동칫솔 딱 이거 쓰세요!", channel: "천치창조" },
    { id: '6cZri2PDODg', title: "전동칫솔, 치과의사가 직접 써보고 추천합니다 (오랄비 vs 필립스)", channel: "덴티피디아 DENTIPEDIA" },
    { id: 'xTW-YlfXiis', title: "늦기 전에 쓰세요. 전동 칫솔 추천 제품과 사용법 | 필립스 소닉케어 vs 파나소닉 비교 승자는?", channel: "동굴리뷰" },
  ],
  razor: [
    { id: '7ug0GGP22cE', title: "전기면도기 제발 비싼 거 사지 마세요! 2026-2027 \"필립스·브라운·파나소닉\"", channel: "퇴사한MD" },
    { id: 'IHks9-H1Wk8', title: "전기면도기 아무거나 사지 마세요! 3대장 끝장비교｜필립스, 브라운, 파나소닉", channel: "퇴사한MD" },
    { id: 'sE2G1n3Ba8s', title: "2026 전기면도기 추천 베스트 4대장 종결! ㅣ결국 '이것' 때문에 갈립니다 (브라운 vs 필립스 완벽정리)", channel: "김감각의 추천노트" },
  ],
  aircon: [
    { id: 'Seii1JgYl9k', title: "2026 에어컨 구매 가이드 완벽 정리 가성비 에어컨 추천 BEST4 에어컨 전기요금 아끼는 법 [삼성에어컨, LG에어컨, 창문형에어컨, 스탠드에어컨, 2in1에어컨]", channel: "리뷰하는 펭귄 '리펭'" },
    { id: 'gitom-IdI0U', title: "에어컨 삼성,엘지 전 라인업 총정리! 반드시 구매 전 시청하세요!", channel: "가전만랩" },
    { id: 'ZJa2HInKENI', title: "2026년형 에어컨 삼성, LG 완벽 비교!!", channel: "가전만랩" },
  ],
  boiler: [
    { id: 'NYFmzmwbuvs', title: "보일러, '이것'만 청소 해주면 방이 더 따뜻해지고 가스비도 줄일 수 있습니다!! (ft.추위 오기 전에 무조건 점검하자!!)", channel: "철물박사 TV" },
    { id: 'MECdXGw5OIk', title: "겨울철 보일러 분배기(난방분배기)관리 주의!", channel: "다시" },
  ],
  bathfan: [
    { id: '2uSk4WmYmFk', title: "화장실 환풍기 지금 이렇게 쓰면 안 됩니다 (당장 확인하세요)", channel: "살림기준 부산아빠" },
    { id: 'ukxGT6nyusU', title: "화장실 곰팡이, 타임랙 하나로 해결! 습기 걱정 없는 환풍기 만들기 난이도 하", channel: "다이바이TV" },
  ],
  laundry: [
    { id: '18FVzKbVps8', title: "\"과탄산, 락스보다 확실한 효과\" 쉰내나는 수건, 옷을 뽀송하게 만드는 30년차 세탁소 사장님의 비결 (안형 사장 2부)", channel: "지식한상 " },
    { id: 'ojHA8x36_bE', title: "쉰내나는 수건 삶지말고 '이것' 딱 한숟갈만 넣으세요. 온갖 찌든때 싹 빠집니다 | 이광렬 교수 2부", channel: "싴 - 내가 찾는 지식의 모든 것" },
  ],
  freeze: [
    { id: '__VYb_Sle4E', title: "계량기, 수도관에 열선 감기 전에 보세요!! 센서형 동파방지 열선 초간단 불량&고장 테스트 방법!!", channel: "철물박사 TV" },
    { id: 'aL2y46rVOBA', title: "아파트 외벽 배관 동파방지 삽입형 열선 누수 원인! 깨진 플라스틱 마개 제거후 온냉수 신주마개 부속으로 완벽 교체", channel: "누수인사이드" },
  ],
  combo: [
    { id: 'xLuNsUFekyk', title: "삼성 vs LG 세탁건조기, 300만 원 아끼는 실패 없는 구매 기준", channel: "가전픽" },
    { id: '5pbTcoqRidI', title: "2026 일체형 세탁건조기 비교｜삼성 비스포크 AI 콤보 vs LG 트롬 AI 워시콤보, 건조 1kg 차이 체감될까?", channel: "결제전" },
  ],
};

// 제목을 먼저, 없으면 키워드를 본다. 글에서 가장 앞에 나온 주제가 이긴다("에어컨 냄새... 쉰내" → 에어컨).
// 같은 자리면 목록 앞쪽(구체적인 주제: 김치냉장고·세탁건조기)이 이긴다.
const TOPIC_RULES = [
  ['combo', /세탁건조기|일체형|워시콤보|AI ?콤보/], ['styler', /의류관리기|스타일러|에어드레서/],
  ['dishwasher', /식기세척기|식세기/], ['kimchi', /김치냉장고/], ['disposer', /음식물/],
  ['dehumidifier', /제습기/], ['humidifier', /가습기/], ['airpurifier', /공기청정기/],
  ['mattress', /전기장판|전기매트|탄소매트|온수매트|온열매트|전기요(?!금)|장판/],
  ['heater', /온풍기|히터|난로|라디에이터|컨벡터|난방기/], ['fan', /서큘레이터|선풍기/],
  ['robot', /로봇청소기|로보락|드리미|로청|자동먼지비움/], ['cordless', /청소기/],
  ['airfryer', /에어프라이어/], ['rice', /밥솥/], ['coffee', /커피머신|캡슐|에스프레소/], ['water', /정수기/],
  ['cooktop', /인덕션|하이라이트|전기레인지|쿡탑/], ['oven', /전자레인지|오븐/], ['blender', /믹서|블렌더|착즙/],
  ['kettle', /전기포트|커피포트|포트/], ['dryer', /건조기/], ['laundry', /쉰내|빨래|수건/], ['washer', /세탁/],
  ['fridge', /냉장고|냉동고/], ['projector', /프로젝터|빔/], ['soundbar', /사운드바/],
  ['tv', /TV|티비|텔레비전|OLED|QLED/], ['notebook', /노트북/], ['monitor', /모니터/],
  ['hairdryer', /드라이기|드라이어/], ['toothbrush', /칫솔/], ['razor', /면도기/], ['aircon', /에어컨/],
  ['boiler', /보일러/], ['ice', /제빙기/], ['bathfan', /환풍기/], ['freeze', /동파|열선/],
  ['energy', /전기요금|전기세|효율등급|1등급|소비전력/],
];
const CAT_TOPIC = {
  washer: 'washer', aircon: 'aircon', fridge: 'fridge', tv: 'tv', cleaner: 'cordless', kitchen: 'dishwasher',
  digital: 'notebook', season: 'heater', beauty: 'hairdryer', common: 'energy',
};

/** 글 주제 키. 제목 → 키워드 → 카테고리 기본값 순. */
// IT(digital) 글 전용 규칙. 가전 글 제목의 '키보드'·'포트' 같은 단어에 끌려가지 않게 digital 글에만 적용한다.
const DIGITAL_RULES = [
  ['galaxytab', /갤럭시탭|갤탭/], ['tablet', /아이패드|태블릿|애플펜슬|액정타블렛|타블렛/],
  ['notebook', /노트북|맥북|갤럭시북|그램|레노버/],
  ['keyboard', /키보드|스위치/], ['mouse', /마우스/],
  ['pc', /그래픽카드|RTX|RX 9|CPU|SSD|외장하드|램 |파워서플라이|메인보드|컴퓨터|조립PC|완본체|미니PC|배그|발로란트/],
  ['audio', /헤드셋|이어폰|마이크|웹캠/], ['charger', /보조배터리|충전기|허브|멀티탭|맥세이프/],
  ['network', /공유기|와이파이|랜카드/], ['printer', /프린터|복합기/],
];

export function topicFor(post) {
  for (const text of [post.title, ...(post.keywords || [])]) {
    let best = null;
    for (const [key, re] of (post.category === 'digital' ? [...DIGITAL_RULES, ...TOPIC_RULES] : TOPIC_RULES)) {
      const at = String(text || '').search(re);
      if (at >= 0 && (!best || at < best.at)) best = { key, at };
    }
    if (best) return best.key;
  }
  return CAT_TOPIC[post.category] || 'heater';
}

/** 글 상단에서 재생할 영상 1개. 같은 주제 글끼리 slug로 고르게 나눈다. */
export function videoForPost(post) {
  const list = TOPIC_VIDEOS[topicFor(post)];
  let h = 0;
  for (const ch of post.slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return list[h % list.length];
}
