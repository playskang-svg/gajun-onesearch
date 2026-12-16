// 글 ↔ 노써치식 카테고리(NS_CATS) 매핑 단일 기준.
// ns-site.mjs(카테고리 분류·탭)와 article-sections.mjs(썸네일 매칭)가 같은 판정을 쓰도록 분리했다.
import { NS_CATS } from '../content/ns-cats.mjs';
import { PINDA_MAP } from '../content/pinda-map.mjs';
import { PINDA_PRODUCTS } from '../content/pinda-products.mjs';

const CAT_BY_PINDA = Object.fromEntries(
  Object.values(NS_CATS).filter((c) => c.pinda).map((c) => [c.pinda, c])
);

// 특정 글의 명시적 카테고리 (단일 가전에 해당하지 않으면 null로 고정해 엉뚱한 제품 매칭을 막는다)
const SLUG_CAT = {
  'towel-smell-after-washer-cleaning': 'washing-machine',
  'laundry-sour-smell': 'washing-machine',
  'indoor-laundry-drying-cost-winter': 'drying-machine',
  'energy-grade': null,
  '27-inch-qhd-vs-fhd': 'monitor',
  'usb-c-hub-recommend': null,
  'electricity-cost': null,
  'boiler-inspection-before-winter': null,
  'pipe-freeze-heating-cable-guide': null,
  'wet-snow-clothes-shoes-drying-order': null,
  'winter-rain-ventilation-humidity-order': null,
  'ultrasonic-cleaner-guide': null,
  'winter-bathroom-mold-ventilation-order': null,
};

// 제목 키워드 → NS_CATS id (긴 별칭 우선, 전기요금 오매칭 방지를 위해 '전기요'는 뒤에 '금'이 없을 때만)
const ALIAS = {
  'robotic-vacuum-cleaner': ['로봇청소기'],
  'cordless-vacuum-cleaner': ['무선청소기', '차이슨', '스틱청소기'],
  'portable-vacuum-cleaner': ['핸디청소기', '미니청소기', '차량용 청소기', '차량청소기'],
  'mop-cleaner': ['물걸레청소기', '스팀청소기'],
  'corded-vacuum-cleaner': ['유선청소기'],
  airduster: ['에어건'],
  'air-purifier': ['공기청정기'],
  dehumidifier: ['제습기'],
  humidifier: ['가습기'],
  'air-circulator': ['서큘레이터'],
  'electric-heater': ['전기히터', '전기난로', '오방난로', '라디에이터', '발난로', '난방기'],
  'fan-heater': ['온풍기'],
  'bathroom-heater': ['욕실 온풍기'],
  'electric-mattress': ['전기장판', '전기매트', '탄소매트', '카본매트'],
  'water-heated-mattress': ['온수매트'],
  'air-fryer': ['에어프라이어'],
  'rice-cooker': ['밥솥'],
  'dish-washer': ['식기세척기'],
  'garbage-disposer': ['음식물처리기'],
  'coffee-machine': ['커피머신', '돌체구스토', '버츄오'],
  'electric-pot': ['전기포트', '커피포트'],
  blender: ['믹서기', '블렌더'],
  'drying-machine': ['빨래 건조기', '미니 건조기', '미니건조기', '건조기'],
  'clothing-purifier': ['스타일러', '의류관리기', '에어드레서'],
  'hair-dryer': ['드라이기'],
  'electric-toothbrush': ['전동칫솔', '음파 칫솔'],
  'electric-razor': ['면도기'],
  'washing-machine': ['세탁기', '세탁조'],
  refrigerator: ['업소용냉장고', '냉장고 ', '냉장고,'],
  'kimchi-refrigerator': ['김치냉장고'],
  'mini-refrigerator': ['작은냉장고', '소형 냉장고'],
  tv: ['TV', 'OLED', '사운드바'],
  'air-conditioner': ['에어컨', '실외기'],
  'electric-cooktop': ['인덕션', '전기레인지', '하이라이트'],
  'water-purifier': ['정수기'],
  'ice-maker': ['제빙기'],
  'beam-projector': ['빔프로젝터'],
  notebook: ['노트북', '맥북', '갤럭시북', '그램'],
  tablet: ['아이패드', '갤럭시탭', '갤탭', '태블릿', '애플펜슬'],
  keyboard: ['키보드'],
  mouse: ['마우스'],
  'bluetooth-earphone': ['블루투스 이어폰'],
  'portable-charger': ['보조배터리'],
  'wired-charger': ['고속 충전기'],
  'wireless-charger': ['맥세이프', '무선충전기'],
  monitor: ['모니터'],
  'electric-hand-warmer': ['손난로'],
  microwave: ['전자레인지'],
};

// 정규식 보조 규칙 (부분 문자열 오매칭 방지용)
const REGEX_ALIAS = [
  [/전기요(?!금)/, 'electric-mattress'],
];

const ALIAS_FLAT = Object.entries(ALIAS)
  .flatMap(([id, arr]) => arr.map((a) => [a, id]))
  .sort((a, b) => b[0].length - a[0].length);

export function catOfPost(p) {
  if (!p) return null;
  if (Object.prototype.hasOwnProperty.call(SLUG_CAT, p.slug)) return SLUG_CAT[p.slug];

  const t = `${p.title || ''} `;
  let best = null;
  let at = 1e9;
  let bestLen = 0;

  for (const [a, id] of ALIAS_FLAT) {
    const i = t.indexOf(a);
    if (i < 0) continue;
    // '식기건조기'·'식품건조기'·'신발건조기' 등은 의류건조기로 오인하지 않는다
    if (a === '건조기' && i > 0 && /[기품발]/.test(t[i - 1])) continue;
    if (i < at || (i === at && a.length > bestLen)) {
      at = i;
      best = id;
      bestLen = a.length;
    }
  }
  for (const [re, id] of REGEX_ALIAS) {
    const m = re.exec(t);
    if (m && (m.index < at || (m.index === at && m[0].length > bestLen))) {
      at = m.index;
      best = id;
      bestLen = m[0].length;
    }
  }
  if (best) return best;

  const m = PINDA_MAP[p.slug];
  if (m && CAT_BY_PINDA[m[0]]) return CAT_BY_PINDA[m[0]].id;

  const r = /gajun\.pinda\.kr\/review\/([a-z0-9-]+)/.exec(p.body || '');
  const prod = r && PINDA_PRODUCTS.find((x) => x.slug === r[1]);
  return prod && CAT_BY_PINDA[prod.category] ? CAT_BY_PINDA[prod.category].id : null;
}

export { CAT_BY_PINDA };
