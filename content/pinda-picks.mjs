// gajun.pinda.kr(가전핀다) 판매량 TOP3 상품을 가전비교연구소 글에 붙이는 공통 블록.
// 글 본문(템플릿 리터럴)에서 ${picks('humidifier', { focus: 'homeplanet-...' })} 처럼 쓴다.
// 가격은 스냅샷 확인일 기준이라 '가격대'로만 보여 주고, 정확한 가격은 버튼에서 확인하게 한다.
import { PINDA_PRODUCTS } from './pinda-products.mjs';

const PINDA = 'https://gajun.pinda.kr';
const REL = 'nofollow sponsored noopener';

export const PINDA_CATS = {
  'robot-vacuum': '로봇청소기', 'cordless-vacuum': '무선청소기', 'air-purifier': '공기청정기',
  dehumidifier: '제습기', humidifier: '가습기', circulator: '서큘레이터', heater: '전기히터·온풍기',
  'electric-blanket': '전기요·전기장판', 'air-fryer': '에어프라이어', 'rice-cooker': '전기밥솥',
  dishwasher: '식기세척기', 'food-waste': '음식물처리기', 'coffee-machine': '커피머신',
  'electric-kettle': '전기포트', blender: '블렌더·믹서기', 'clothes-dryer': '의류건조기',
  styler: '의류관리기', 'hair-dryer': '헤어드라이기', 'electric-toothbrush': '전동칫솔',
  'electric-shaver': '전기면도기',
};

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function product(slug) {
  const p = PINDA_PRODUCTS.find((x) => x.slug === slug);
  if (!p) throw new Error(`pinda-picks: 없는 상품 slug ${slug}`);
  return p;
}

export function catProducts(cat) {
  const list = PINDA_PRODUCTS.filter((x) => x.category === cat).sort((a, b) => a.rank - b.rank);
  if (!list.length) throw new Error(`pinda-picks: 없는 카테고리 ${cat}`);
  return list;
}

/** 487690 → '40만 원대', 16690 → '1만 원대', 9900 → '1만 원 미만' */
export function priceBand(won) {
  if (!won) return '가격 확인 필요';
  if (won < 10000) return '1만 원 미만';
  if (won < 100000) return `${Math.floor(won / 10000)}만 원대`;
  return `${Math.floor(won / 100000) * 10}만 원대`;
}

/** 스냅샷 문구 속 정확한 원 단위 가격을 가격대로 바꾼다 (가격은 수시로 바뀜) */
const noPrice = (s) => String(s).replace(/(\d{1,3}(?:,\d{3})+)원/g, (m, n) => priceBand(Number(n.replace(/,/g, ''))));

const fmt = (n) => Number(n || 0).toLocaleString('ko-KR');
const dateKo = (d) => {
  const [y, m, dd] = String(d).split('-').map(Number);
  return `${y}년 ${m}월 ${dd}일`;
};

/** 큰 구매 버튼 (쿠팡 링크) */
export function buy(slug, label) {
  const p = product(slug);
  const text = label || `${p.brand} ${p.model} 최저가·구매후기 보기`;
  return `<p class="buy-wrap"><a class="buy" href="${p.coupangUrl}" target="_blank" rel="${REL}">${esc(text)} <span aria-hidden="true">→</span></a></p>`;
}

/** 가전핀다 상세 리뷰 링크 */
export function reviewLink(slug, text) {
  const p = product(slug);
  return `<a href="${PINDA}/review/${p.slug}" target="_blank" rel="noopener">${esc(text || `${p.name} 구매후기 분석`)}</a>`;
}

export function bestLink(cat, text) {
  return `<a href="${PINDA}/best/${cat}" target="_blank" rel="noopener">${esc(text || `${PINDA_CATS[cat]} 판매량 TOP3 비교표`)}</a>`;
}

/** 상품 카드 1개 */
export function card(slug, opts = {}) {
  const p = product(slug);
  const pros = (opts.pros || p.pros.slice(0, 2)).map((t) => `<li>${esc(noPrice(t))}</li>`).join('');
  const con = noPrice(opts.con || p.cons[0]);
  const why = opts.why ? `<p class="why"><b>이런 분께:</b> ${esc(opts.why)}</p>` : '';
  const badge = opts.badge || `판매량 ${p.rank}위`;
  return `<div class="pick${opts.top ? ' top' : ''}">
  <a class="pimg" href="${p.coupangUrl}" target="_blank" rel="${REL}"><img src="${PINDA}${p.image}" alt="${esc(p.name)}" width="120" height="120" loading="lazy"></a>
  <div class="pbody">
    <div class="pbadge">${esc(badge)}</div>
    <div class="pname">${esc(p.name)}</div>
    <div class="pstat">${priceBand(p.salePrice)} · 별점 ${p.rating} · 구매후기 ${fmt(p.reviewCount)}개</div>
    ${why}
    <ul class="ppros">${pros}</ul>
    <p class="pcon"><b>아쉬운 점:</b> ${esc(con)}</p>
    <div class="pbtns"><a class="buy" href="${p.coupangUrl}" target="_blank" rel="${REL}">쿠팡 최저가·후기 보기</a><a class="rv" href="${PINDA}/review/${p.slug}" target="_blank" rel="noopener">상세 리뷰</a></div>
  </div>
</div>`;
}

/**
 * 판매량 TOP3 카드 묶음(제휴 고지 포함). 글 상단(첫 h2 앞)에 한 번 쓰는 것을 기본으로 한다.
 * opts.focus: 맨 앞에 강조할 상품 slug, opts.whys: {slug: '이런 분께 문장'}, opts.title
 */
export function picks(cat, opts = {}) {
  let list = catProducts(cat);
  if (opts.only) list = opts.only.map(product);
  if (opts.focus) list = [product(opts.focus), ...list.filter((x) => x.slug !== opts.focus)];
  const verified = dateKo(list[0].verifiedAt);
  const title = opts.title || `구매후기로 고른 ${PINDA_CATS[cat]} 판매량 TOP${list.length}`;
  const cards = list
    .map((p, i) => card(p.slug, { top: i === 0, why: opts.whys?.[p.slug], badge: i === 0 && opts.focus ? opts.focusBadge || '이 글의 추천' : undefined }))
    .join('\n');
  return `<section class="picks" aria-label="${esc(title)}">
  <div class="picks-h"><b>${esc(title)}</b><span>쿠팡 판매량순·구매후기 집계 (${verified} 확인)</span></div>
  <p class="picks-ad">이 글에는 쿠팡 파트너스 링크가 있어, 링크로 구매하면 가전비교연구소가 일정액의 수수료를 받습니다. 가격은 확인일 기준 가격대이며 수시로 바뀌니 버튼에서 현재 가격을 확인하세요.</p>
${cards}
  <p class="picks-more">세 제품의 후기 비율을 한 표로 보려면 ${bestLink(cat)}를 확인하세요.</p>
</section>`;
}

/** TOP3 비교표 */
export function compareTable(cat, opts = {}) {
  let list = catProducts(cat);
  if (opts.only) list = opts.only.map(product);
  const rows = list
    .map(
      (p) =>
        `<tr><td><a href="${p.coupangUrl}" target="_blank" rel="${REL}">${esc(p.brand)} ${esc(p.model)}</a></td><td>${priceBand(p.salePrice)}</td><td>${p.rating}</td><td>${fmt(p.reviewCount)}개</td><td>${esc(noPrice(p.tagline))}</td></tr>`
    )
    .join('');
  return `<div class="tscroll"><table><tr><th>제품</th><th>가격대</th><th>별점</th><th>후기 수</th><th>한 줄 특징</th></tr>${rows}</table></div>`;
}
