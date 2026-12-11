// 사진이 하나도 없던 정보형 글에 관련 제품 사진을 붙인다 (2026-12-11).
// 가전핀다 분석 상품이 있는 주제는 분석 상품(hero), 없는 주제는 쿠팡 인기 상품 사진(배경 깨끗한 순)을 쓴다.
// 쿠팡 인기 상품은 구매후기 분석 전 상품이라고 밝히고, 가격은 조회일 기준 가격대로만 보여 준다.
import { NS_CATS, NS_FETCHED } from './ns-cats.mjs';
import { hero, catProducts, priceBand } from './pinda-picks.mjs';

const REL = 'nofollow sponsored noopener';
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// 글 slug → 가전핀다 카테고리(pinda) 또는 카테고리 id(cat)
const MAP = {
  'ice-maker-electricity-cost': { cat: 'ice-maker' },
  'humidifier-dehumidifier-combo': { pinda: 'dehumidifier' },
  'baby-washer-guide': { cat: 'washing-machine' },
  'washer-capacity-10kg-vs-12kg': { cat: 'washing-machine' },
  'mini-kimchi-fridge-necessity': { cat: 'kimchi-refrigerator' },
  'tv-size-price-guide': { cat: 'tv' },
  'steam-vs-mop-vacuum': { cat: 'mop-cleaner' },
  'kimchi-fridge-type-guide': { cat: 'kimchi-refrigerator-topdoor' },
  'soundbar-guide': { cat: 'tv' },
  'electric-range-vs-induction': { cat: 'electric-cooktop' },
  'water-purifier-rental-vs-buy': { cat: 'water-purifier' },
  'water-purifier-filter-hygiene': { cat: 'water-purifier' },
  'induction-capacity-guide': { cat: 'electric-cooktop' },
  'energy-grade1-aircon': { cat: 'air-conditioner' },
  'daewoo-aircon-guide': { cat: 'air-conditioner' },
  'mini-fridge-guide': { cat: 'mini-refrigerator' },
  'tv-as-monitor-guide': { cat: 'tv' },
  'siemens-induction-guide': { cat: 'electric-cooktop' },
  'washer-smell-remove': { cat: 'washing-machine' },
  'tv-oled-vs-qled': { cat: 'tv' },
  'tv-size-distance': { cat: 'tv' },
  'dishwasher-rinse-watermark': { pinda: 'dishwasher' },
  'induction-burn-mark': { cat: 'electric-cooktop' },
  'microwave-steam-clean': { cat: 'microwave' },
  'laptop-battery-care': { cat: 'notebook' },
  'energy-grade': { cat: 'air-conditioner' },
  'fridge-temperature': { cat: 'refrigerator' },
  'washer-drum-clean': { cat: 'washing-machine' },
  'electricity-cost': { cat: 'air-conditioner' },
  'aircon-water-drip': { cat: 'air-conditioner' },
  'laundry-sour-smell': { cat: 'washing-machine' },
  'fridge-lifespan': { cat: 'refrigerator' },
  'aircon-smell': { cat: 'air-conditioner' },
  'fridge-organize': { cat: 'refrigerator' },
  'washer-gasket-clean': { cat: 'washing-machine' },
  'aircon-filter-clean': { cat: 'air-conditioner' },
  'kimchi-fridge-guide': { cat: 'kimchi-refrigerator' },
  'toploader-clean': { cat: 'washing-machine' },
  'wall-aircon-self-clean': { cat: 'air-conditioner' },
  'aircon-mold-remove': { cat: 'air-conditioner' },
  'washer-lifespan': { cat: 'washing-machine' },
  'outdoor-unit-care': { cat: 'air-conditioner' },
  'aircon-install-check': { cat: 'air-conditioner' },
  'aircon-clean-cost': { cat: 'air-conditioner' },
};

const clean = (c) => (NS_CATS[c]?.store || []).filter((s) => (s.c ?? 0) >= 0.5);

function gallery(c, items) {
  const [a, ...rest] = items;
  const name = NS_CATS[c].name.replace(/\(.*\)/, '');
  const tiles = rest
    .slice(0, 2)
    .map((s) => `<a class="phx-o" href="${esc(s.url)}" target="_blank" rel="${REL}"><span class="phx-oi"><img src="${esc(s.img)}" alt="${esc(s.name)}" width="88" height="88" loading="lazy"></span><span class="phx-ob"><b>${esc(s.name.length > 26 ? s.name.slice(0, 26) + '…' : s.name)}</b><span>${priceBand(s.price)}${s.rocket ? ' · 로켓배송' : ''}</span></span></a>`)
    .join('');
  return `<section class="phx" aria-label="이 글과 관련된 ${esc(name)} 사진">
  <div class="phx-top">
    <a class="phx-img" href="${esc(a.url)}" target="_blank" rel="${REL}"><span class="phx-badge">관련 제품</span><img src="${esc(a.img)}" alt="${esc(a.name)}" width="360" height="360" fetchpriority="high"></a>
    <div class="phx-info">
      <small class="phx-br">쿠팡 인기 ${esc(name)}</small>
      <b class="phx-name">${esc(a.name)}</b>
      <div class="phx-price">${priceBand(a.price)} <small>${NS_FETCHED.replace(/-/g, '.')} 조회</small></div>
      <div class="phx-stat">구매후기 분석 전 상품입니다. 글의 확인 기준으로 사양을 직접 비교해 보세요.</div>
      <a class="buy phx-btn" href="${esc(a.url)}" target="_blank" rel="${REL}">쿠팡에서 가격·후기 보기 <span aria-hidden="true">→</span></a>
      <a class="phx-more" href="/category/${c}/">${esc(name)} 카테고리 전체 보기 ›</a>
    </div>
  </div>
  ${tiles ? `<div class="phx-others"><p>함께 많이 찾는 ${esc(name)}</p><div class="phx-ol">${tiles}</div></div>` : ''}
  <p class="phx-ad">쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</p>
</section>`;
}

const mini = (s) => `<div class="pstrip"><a href="${esc(s.url)}" target="_blank" rel="${REL}"><img src="${esc(s.img)}" alt="${esc(s.name)}" width="64" height="64" loading="lazy"></a><div><b>${esc(s.name.length > 34 ? s.name.slice(0, 34) + '…' : s.name)}</b><span>${priceBand(s.price)} · 쿠팡 인기 상품</span></div><a class="buy sm" href="${esc(s.url)}" target="_blank" rel="${REL}">가격 보기</a></div>`;

/** 사진 없는 글에 히어로 + 소제목 아래 사진 띠 2개를 붙인 사본을 돌려준다 */
export function addPhotos(post) {
  const m = MAP[post.slug];
  if (!m || post.hero || /<img /.test(post.body)) return post;
  if (m.pinda) return { ...post, hero: hero(catProducts(m.pinda).map((p) => p.slug)) };
  const items = clean(m.cat);
  if (!items.length) return post;
  let n = 0;
  const strips = [items[3] || items[1], items[4] || items[2]].filter(Boolean);
  const body = post.body.replace(/<\/h2>/g, (t) => {
    n++;
    const s = n === 2 ? strips[0] : n === 4 ? strips[1] : null;
    return s ? t + mini(s) : t;
  });
  return { ...post, hero: gallery(m.cat, items), body };
}
