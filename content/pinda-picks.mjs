// gajun.pinda.kr(가전핀다) 판매량 TOP3 상품을 가전비교연구소 글에 붙이는 공통 블록.
// 글 본문(템플릿 리터럴)에서 ${picks('humidifier', { focus: 'homeplanet-...' })} 처럼 쓴다.
// 가격은 스냅샷 확인일 기준이라 '가격대'로만 보여 주고, 정확한 가격은 버튼에서 확인하게 한다.
import { PINDA_PRODUCTS } from './pinda-products.mjs';
import { PINDA_REVIEWS } from './pinda-reviews.mjs';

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

/** 2026-12-14 확인된 상품만 정확한 가격 표시. 미확인 상품은 낡은 가격 대신 쿠팡 확인 안내. */
export const PRICE_VERIFIED_AT = '2026-12-14';
export function exactPrice(p) {
  if (!p || p.verifiedAt !== PRICE_VERIFIED_AT || !p.salePrice) return '쿠팡에서 가격 확인';
  const off = p.listPrice > p.salePrice ? Math.round((1 - p.salePrice / p.listPrice) * 100) : 0;
  const type = p.priceType && p.priceType !== '일반가' ? ` ${p.priceType}` : '';
  return `${off ? `${off}% ` : ''}${fmt(p.salePrice)}원${type}${p.listPrice > p.salePrice ? ` (정가 ${fmt(p.listPrice)}원)` : ''}`;
}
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

/** 후기 설문 막대 (노써치식 점수 막대 대신 쿠팡 구매후기 1순위 응답 비율) */
export function scoreBars(slug, max = 4) {
  const r = PINDA_REVIEWS[slug];
  if (!r || !r.surv.length) return '';
  const rows = r.surv
    .slice(0, max)
    .map((s) => `<div class="sb"><span class="sb-l">${esc(s.q)}</span><span class="sb-t"><i style="width:${s.pct}%"></i></span><span class="sb-v">${s.pct}%</span><span class="sb-a">${esc(s.a)}</span></div>`)
    .join('');
  return `<div class="sbars" aria-label="구매후기 항목별 1순위 응답 비율">${rows}</div>`;
}

/** 구매자 후기 원문 인용 (원문 그대로) */
export function quotes(slug, opts = {}) {
  const r = PINDA_REVIEWS[slug];
  if (!r) return '';
  const one = (q, neg) =>
    `<blockquote class="rq${neg ? ' neg' : ''}"><p>“${esc(q.q)}”</p><cite>${neg ? '아쉬운 점 · ' : ''}쿠팡 구매자 · ${esc(q.date)}${q.opt ? ` · 옵션: ${esc(q.opt.length > 34 ? q.opt.slice(0, 34) + '…' : q.opt)}` : ''}</cite></blockquote>`;
  const list = r.pos.slice(0, opts.max ?? 3).map((q) => one(q, false));
  if (r.neg && opts.neg !== false) list.push(one(r.neg, true));
  if (!list.length) return '';
  return `<div class="rqs"><div class="rqs-h">실제 구매자 후기 원문</div>${list.join('')}</div>`;
}

/** 카드에 다 못 넣은 나머지 원문 후기 (본문 중간용). 없으면 빈 문자열 */
export function moreQuotes(slug, title) {
  const r = PINDA_REVIEWS[slug];
  if (!r) return '';
  const p = product(slug);
  const one = (q, neg) =>
    `<blockquote class="rq${neg ? ' neg' : ''}"><p>“${esc(q.q)}”</p><cite>${neg ? '아쉬운 점 · ' : ''}쿠팡 구매자 · ${esc(q.date)}</cite></blockquote>`;
  const list = [...r.pos.slice(3).map((q) => one(q, false)), ...(r.neg2 ? [one(r.neg2, true)] : [])];
  if (!list.length) return '';
  return `<div class="rqs more"><div class="rqs-h">${esc(title || `${p.brand} ${p.model} 구매자 후기 원문 더 보기`)}</div>${list.join('')}</div>`;
}

/** 상품 카드 1개 (노써치식: 번호, 사진, 점수 막대, 한 줄 결론, 원문 후기, 리뷰 버튼) */
export function card(slug, opts = {}) {
  const p = product(slug);
  const r = PINDA_REVIEWS[slug];
  const why = opts.why ? `<p class="why"><b>이런 분께</b> ${esc(opts.why)}</p>` : '';
  const badge = opts.badge || `판매량 ${p.rank}위`;
  const con = !r?.neg ? `<p class="pcon"><b>아쉬운 점</b> ${esc(noPrice(opts.con || p.cons[0]))}</p>` : '';
  const no = opts.no ? `<div class="pk-no"><span>${opts.no}</span>${esc(opts.label || badge)}</div>` : '';
  return `<div class="pick${opts.top ? ' top' : ''}">
  ${no}
  <div class="pk-head">
    <a class="pimg" href="${p.coupangUrl}" target="_blank" rel="${REL}"><img src="${PINDA}${p.image}" alt="${esc(p.name)}" width="132" height="132" loading="lazy"></a>
    <div class="pbody">
      <div class="pbadge">${esc(badge)}</div>
      <div class="pname">${esc(p.name)}</div>
      <div class="pprice">${exactPrice(p)}</div>
      <div class="pstat"><span class="star">★ ${p.rating}</span> 구매후기 ${fmt(p.reviewCount)}개</div>
    </div>
  </div>
  ${scoreBars(slug)}
  <p class="pk-line">${esc(noPrice(p.tagline))}</p>
  ${why}
  ${quotes(slug)}
  ${con}
  <div class="pbtns"><a class="buy" href="${p.coupangUrl}" target="_blank" rel="${REL}">리뷰 보러가기</a><a class="rv" href="${PINDA}/review/${p.slug}" target="_blank" rel="noopener">후기 분석 결과 보기</a></div>
</div>`;
}

/** 별점 분포(최고100·좋음75·보통50·별로25·나쁨0) 가중 평균 만족도 점수 */
export function score(slug) {
  const st = PINDA_REVIEWS[slug]?.stars;
  if (!st) return null;
  const w = { 최고: 100, 좋음: 75, 보통: 50, 별로: 25, 나쁨: 0 };
  let sum = 0, n = 0;
  for (const [k, v] of Object.entries(st)) { sum += (w[k] ?? 50) * v; n += v; }
  return n ? Math.round(sum / n) : null;
}

/** 글 맨 위 히어로 (노써치 상품 상세 상단식): 큰 제품 사진 + 이름·가격대·만족도·순위 + 버튼, 아래에 함께 비교한 모델 */
export function hero(slugs) {
  const list = (Array.isArray(slugs) ? slugs : [slugs]).map(product);
  const p = list[0];
  const sc = score(p.slug);
  const same = PINDA_PRODUCTS.filter((x) => x.category === p.category);
  const sRank = [...same].sort((x, y) => (score(y.slug) ?? 0) - (score(x.slug) ?? 0)).findIndex((x) => x.slug === p.slug) + 1;
  const tiles = list
    .slice(1, 3)
    .map(
      (q) => `<a class="phx-o" href="/product/${q.slug}/"><span class="phx-oi"><img src="${PINDA}${q.image}" alt="${esc(q.name)}" width="88" height="88" loading="lazy"></span><span class="phx-ob"><small>${esc(q.brand)}</small><b>${esc(q.model)}</b><span>${exactPrice(q)} · ★ ${q.rating}${score(q.slug) != null ? ` · ${score(q.slug)}점` : ''}</span></span></a>`
    )
    .join('');
  return `<section class="phx" aria-label="이 글의 추천 상품">
  <div class="phx-top">
    <a class="phx-img" href="/product/${p.slug}/"><span class="phx-badge">이 글의 추천</span><img src="${PINDA}${p.image}" alt="${esc(p.name)}" width="360" height="360" fetchpriority="high"></a>
    <div class="phx-info">
      <small class="phx-br">${esc(p.brand)}</small>
      <b class="phx-name">${esc(p.name)}</b>
      <div class="phx-price">${exactPrice(p)}${p.verifiedAt === PRICE_VERIFIED_AT ? ` <small>${dateKo(p.verifiedAt)} 확인</small>` : ''}</div>
      <div class="phx-stat">★ ${p.rating} · 구매후기 ${fmt(p.reviewCount)}개</div>
      <div class="phx-rank">${sc != null ? `<span><small>만족도</small><b>${sc}점</b></span><span><small>만족도 순위</small><b>${sRank}위</b></span>` : ''}<span><small>판매량</small><b>${p.rank}위</b></span></div>
      <a class="buy phx-btn" href="${p.coupangUrl}" target="_blank" rel="${REL}">리뷰 보러가기 <span aria-hidden="true">→</span></a>
      <a class="phx-more" href="/product/${p.slug}/">스펙·후기 분석 자세히 보기 ›</a>
    </div>
  </div>
  ${tiles ? `<div class="phx-others"><p>함께 비교한 모델</p><div class="phx-ol">${tiles}</div></div>` : ''}
  <p class="phx-ad">쿠팡 파트너스 활동으로 일정액의 수수료를 받을 수 있습니다.</p>
</section>`;
}

/** 본문 중간에 끼우는 작은 상품 띠 (사진 + 리뷰 버튼) */
export function strip(slug) {
  const p = product(slug);
  return `<div class="pstrip"><a href="${p.coupangUrl}" target="_blank" rel="${REL}"><img src="${PINDA}${p.image}" alt="${esc(p.name)}" width="64" height="64" loading="lazy"></a><div><b>${esc(p.name)}</b><span>★ ${p.rating} · 구매후기 ${fmt(p.reviewCount)}개</span></div><a class="buy sm" href="${p.coupangUrl}" target="_blank" rel="${REL}">리뷰 보러가기</a></div>`;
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
    .map((p, i) => card(p.slug, { no: i + 1, top: i === 0, why: opts.whys?.[p.slug], badge: i === 0 && opts.focus ? opts.focusBadge || '이 글의 추천' : undefined, label: i === 0 && opts.focus ? opts.focusBadge || '이 글의 추천' : `판매량 ${p.rank}위` }))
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
        `<tr><td><a class="tprod" href="${p.coupangUrl}" target="_blank" rel="${REL}"><img src="${PINDA}${p.image}" alt="" width="48" height="48" loading="lazy">${esc(p.brand)} ${esc(p.model)}</a></td><td>${exactPrice(p)}</td><td>${p.rating}</td><td>${fmt(p.reviewCount)}개</td><td>${esc(noPrice(p.tagline))}</td></tr>`
    )
    .join('');
  return `<div class="tscroll"><table><tr><th>제품</th><th>가격대</th><th>별점</th><th>후기 수</th><th>한 줄 특징</th></tr>${rows}</table></div>`;
}
