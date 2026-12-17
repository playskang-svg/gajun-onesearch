// 픽 다음 섹션 스택: 글목록 → 관련 유튜브 → 이번주 인기 상품 → 구매가이드.
// 노써치 홈/구매가이드 화면 형식을 참고한 카드 UI. 데이터는 전부 사이트 안의 실제 글·상품·
// 확인된 유튜브 영상만 쓴다. 상품 가격은 표시하지 않고 쿠팡에서 확인하도록 안내한다.
import { CATEGORIES } from '../content/site.mjs';
import { PINDA_PRODUCTS } from '../content/pinda-products.mjs';
import { PINDA_MAP } from '../content/pinda-map.mjs';
import { NS_CATS } from '../content/ns-cats.mjs';
import { videosFor } from '../content/youtube-videos.mjs';
import { catOfPost, CAT_BY_PINDA } from './post-cat.mjs';

const PINDA = 'https://gajun.pinda.kr';
const REL = 'nofollow sponsored noopener';
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmtWon = (n) => Number(n || 0).toLocaleString('ko-KR');
/** 2026-12-14 확인 가격만 표시, 미확인 상품은 쿠팡에서 가격 확인 */
const priceRow = (p) => {
  if (p.verifiedAt !== '2026-12-14' || !p.salePrice) return '<span class="ap-cta">쿠팡에서 가격 확인</span>';
  const off = p.listPrice > p.salePrice ? Math.round((1 - p.salePrice / p.listPrice) * 100) : 0;
  const type = p.priceType && p.priceType !== '일반가' ? ` <small>${esc(p.priceType)}</small>` : '';
  const list = p.listPrice > p.salePrice ? ` <s>${fmtWon(p.listPrice)}원</s>` : '';
  return `<span class="ap-price">${off ? `<b class="ap-off">${off}%</b> ` : ''}<b>${fmtWon(p.salePrice)}원</b>${type}${list}</span><span class="ap-price-date">2026-12-14 확인</span>`;
};
export const catLabel = (id) => (CATEGORIES.find((c) => c.id === id) || {}).name || id;

// 단일 가전에 해당하지 않는 일반 관리·요금 글 전용 주제 카드 (엉뚱한 제품 사진 대체 방지)
const GENERAL_THUMBS = {
  'boiler-inspection-before-winter': '/img/thumb-boiler-inspection.svg',
  'pipe-freeze-heating-cable-guide': '/img/thumb-heating-cable.svg',
  'energy-grade': '/img/thumb-energy-grade.svg',
  'electricity-cost': '/img/thumb-electricity-cost.svg',
  'wet-snow-clothes-shoes-drying-order': '/img/thumb-wet-clothes-drying.svg',
  'winter-rain-ventilation-humidity-order': '/img/thumb-winter-ventilation.svg',
};
const hash = (s) => [...String(s)].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);
const EXCLUDE_STORE_RE = /산업용|공업용|세탁기.*건조기|건조기.*세탁기/;

/** 글 카드 썸네일: 지정 썸네일 → 본문 전용 썸네일 → 일반 주제 카드 → 글의 실제 제품(catOfPost) 사진 → 빈 문자열.
 *  대분류(주방→식기세척기, 계절→가습기 등) 폴백은 제품 불일치를 유발하므로 절대 쓰지 않는다. */
export function thumbForPost(post) {
  if (!post) return '';
  if (post.thumb) return post.thumb;
  const bodyThumb = /<img[^>]+src="(\/img\/(?!btn_)[^"]*-thumb\.(?:jpg|jpeg|png|webp|svg))"/i.exec(post.body || '');
  if (bodyThumb) return bodyThumb[1];
  if (GENERAL_THUMBS[post.slug]) return GENERAL_THUMBS[post.slug];

  const nsId = catOfPost(post);
  const mapped = PINDA_MAP[post.slug];
  if (mapped) {
    const mappedNsId = CAT_BY_PINDA[mapped[0]]?.id;
    // 제목 판정(catOfPost)과 PINDA_MAP이 같은 제품군일 때만 포커스 모델 사진을 쓴다
    if (!nsId || mappedNsId === nsId) {
      const focus = PINDA_PRODUCTS.find((p) => p.slug === mapped[1]);
      if (focus?.image) return PINDA + focus.image;
    }
  }

  const c = nsId ? NS_CATS[nsId] : null;
  if (c) {
    if (c.pinda) {
      const pindaList = PINDA_PRODUCTS.filter((p) => p.category === c.pinda && p.image);
      if (pindaList.length) return PINDA + pindaList[hash(post.slug) % pindaList.length].image;
    }
    const clean = (c.store || []).filter((s) => s.img && s.c >= 0.5 && !EXCLUDE_STORE_RE.test(s.name || ''));
    if (clean.length) return clean[hash(post.slug) % clean.length].img;
    const anyClean = (c.store || []).filter((s) => s.img && s.c >= 0.5);
    if (anyClean.length) return anyClean[hash(post.slug) % anyClean.length].img;
    if (c.icon) return c.icon;
  }
  return '';
}

const thumbHtml = (src, alt, cls = 'ap-thumb') => {
  if (!src) return `<span class="${cls} ap-ph" aria-hidden="true"><b>${esc(String(alt).slice(0, 1))}</b></span>`;
  const photoCls = src.startsWith('/img/') ? ' photo' : '';
  return `<span class="${cls}${photoCls}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></span>`;
};

// 탭 필터: 버튼 data-ap-tab, 카드 data-ap-cat. 전체(all)는 모두 표시. JS 없으면 전체가 보인다.
const tabsHtml = (uid, tabs) => (tabs.length > 1
  ? `<div class="ap-tabs" role="tablist" data-ap-tabs="${uid}"><button type="button" class="on" data-ap-tab="all">전체</button>${tabs.map((t) => `<button type="button" data-ap-tab="${esc(t.key)}">${esc(t.label)}</button>`).join('')}</div>`
  : '');
const filterScript = (uid) => `<script>(function(){var bar=document.querySelector('[data-ap-tabs="${uid}"]');if(!bar)return;var grid=document.querySelector('[data-ap-grid="${uid}"]');bar.addEventListener('click',function(e){var b=e.target.closest('[data-ap-tab]');if(!b)return;bar.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});var k=b.getAttribute('data-ap-tab');grid.querySelectorAll('[data-ap-cat]').forEach(function(card){card.style.display=(k==='all'||card.getAttribute('data-ap-cat')===k)?'':'none'})})})()</script>`;

const secHead = (title, moreHref, sub = '') => `<div class="ap-head"><h2>${esc(title)}</h2>${moreHref ? `<a href="${esc(moreHref)}">더보기 &gt;</a>` : ''}</div>${sub ? `<p class="ap-sub">${esc(sub)}</p>` : ''}`;

/** 글목록: 카테고리 탭(실제 필터) + 썸네일 카드 + 랭킹/맞춤추천 배너. */
export function articleListSection({ posts, uid = 'articles', heading = '함께 보면 좋은 글', moreHref = '/guide/', banners = null }) {
  if (!posts?.length) return '';
  const tabs = [...new Map(posts.map((p) => [p.category, catLabel(p.category)])).entries()]
    .map(([key, label]) => ({ key, label }));
  const cards = posts.map((p) => `<a class="ap-card" data-ap-cat="${esc(p.category)}" href="/guide/${esc(p.slug)}/">${thumbHtml(thumbForPost(p), p.title)}<b>${esc(p.title)}</b>${p.date ? `<span class="ap-date">${esc(p.date)} 업데이트</span>` : ''}</a>`).join('');
  const bannerHtml = banners?.length ? `<div class="ap-banners">${banners.map((b) => `<a class="ap-banner ${esc(b.cls || '')}" href="${esc(b.href)}"><span class="ap-badge">${esc(b.badge)}</span><b>${esc(b.title)}</b><span class="ap-banner-sub">${esc(b.sub)}</span><i aria-hidden="true">→</i></a>`).join('')}</div>` : '';
  return `<section class="ap-sec" id="${uid}">${secHead(heading, moreHref)}${tabsHtml(uid, tabs)}<div class="ap-grid" data-ap-grid="${uid}">${cards}</div>${bannerHtml}</section>${tabs.length > 1 ? filterScript(uid) : ''}`;
}

/** 관련 유튜브: 썸네일+재생 버튼, 클릭하면 유튜브 새 탭. iframe 임베드는 쓰지 않는다. */
export function youtubeSection({ categoryKey, keyword, uid = 'videos', limit = 4 }) {
  // 글 주제와 맞는 영상만 보여준다(공통 영상으로 채우지 않음). 노트북 글에 로봇청소기 영상이 뜨던 문제 수정.
  // '가전 공통 상식'은 영상 묶음이 여러 제품이 섞인 공통 목록이라 주제와 어긋난다. 이 카테고리는 영상 섹션을 생략한다.
  if (categoryKey === 'common') return '';
  const videos = videosFor(categoryKey, limit, { fill: false });
  if (!videos.length) return '';
  const more = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${keyword || '가전'} 비교 성능테스트`)}`;
  const cards = videos.map((v) => `<a class="ap-yt" href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener"><span class="ap-yt-thumb"><img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy"><i aria-hidden="true">▶</i></span><b>${esc(v.title)}</b><span class="ap-chan">${esc(v.channel)} · 유튜브</span></a>`).join('');
  return `<section class="ap-sec" id="${uid}">${secHead('생생한 성능테스트', more, '외부 유튜브 채널의 비교·테스트 영상입니다. 클릭하면 유튜브로 이동합니다.')}<div class="ap-yt-grid">${cards}</div></section>`;
}

// 글 카테고리 → 카탈로그(pinda) 카테고리 후보
const CAT_PINDA = {
  cleaner: ['robot-vacuum', 'cordless-vacuum'],
  kitchen: ['dishwasher', 'air-fryer', 'rice-cooker', 'coffee-machine', 'blender', 'electric-kettle', 'food-waste'],
  season: ['humidifier', 'dehumidifier', 'air-purifier', 'heater', 'electric-blanket', 'circulator'],
  beauty: ['hair-dryer', 'electric-shaver', 'electric-toothbrush'],
  washer: ['clothes-dryer', 'styler'],
  common: ['air-purifier', 'humidifier', 'robot-vacuum'],
  aircon: ['circulator'], fridge: [], tv: [], digital: [],
};

/** 인기 상품 선정: 연결 카테고리 상품 먼저(후기 수 순), 부족하면 전체 후기 수 순으로 채운다. */
export function weeklyProducts({ pindaCat = '', postCategory = '', limit = 4 } = {}) {
  const byReviews = (a, b) => (b.reviewCount || 0) - (a.reviewCount || 0);
  const cats = [pindaCat, ...(CAT_PINDA[postCategory] || [])].filter(Boolean);
  const picked = [];
  const seen = new Set();
  const take = (list) => { for (const p of list) { if (!seen.has(p.slug) && picked.length < limit) { seen.add(p.slug); picked.push(p); } } };
  take(PINDA_PRODUCTS.filter((p) => cats.includes(p.category)).sort(byReviews));
  // 주제와 맞는 상품이 없는 글(노트북·TV·냉장고 등)에 히터·가습기를 채우지 않는다.
  // 일부만 맞으면 그대로 적게 보여 주고, 완전히 비면 섹션을 숨긴다(weeklySection).
  if (!picked.length && !(postCategory in CAT_PINDA)) take([...PINDA_PRODUCTS].sort(byReviews));
  return picked;
}

/** 이번주 인기 상품: 순위 배지 + 브랜드/상품명 + 확인된 가격(2026-12-14) 또는 쿠팡에서 가격 확인. */
export function weeklySection({ pindaCat = '', postCategory = '', uid = 'weekly', limit = 4, moreHref = '/store/' }) {
  const products = weeklyProducts({ pindaCat, postCategory, limit });
  if (!products.length) return '';
  const cards = products.map((p, i) =>
    `<a class="ap-prod" href="${esc(p.coupangUrl)}" target="_blank" rel="${REL}"><span class="ap-prod-img"><i class="ap-rank">${i + 1}</i><img src="${esc(PINDA + p.image)}" alt="${esc(p.name)}" loading="lazy"></span><span class="ap-brand">${esc(p.brand)}</span><b class="ap-prod-name">${esc(p.name)}</b>${priceRow(p)}</a>`
  ).join('');
  return `<section class="ap-sec" id="${uid}">${secHead('이번주 인기 상품 🛒', moreHref)}<div class="ap-prod-grid">${cards}</div><p class="ap-note">후기 수가 많은 순으로 골랐습니다. 가격은 2026-12-14 확인 기준이며 수시로 바뀝니다. 이 링크로 구매하면 일정액의 수수료를 받을 수 있습니다.</p></section>`;
}

/** 구매가이드 카드 목록: 큰 이미지 + 이름 + 2줄 설명, 상단 카테고리 탭 필터. */
export function guideSection({ items, uid = 'guides', heading = '구매가이드', moreHref = '/contents/guide/', withCss = false }) {
  if (!items?.length) return '';
  const tabs = [...new Map(items.map((it) => [it.tab, it.tabLabel])).entries()].map(([key, label]) => ({ key, label }));
  const cards = items.map((it) => `<a class="ap-guide" data-ap-cat="${esc(it.tab)}" href="${esc(it.href)}">${thumbHtml(it.image, it.title, 'ap-guide-img')}<b>${esc(it.title)}</b><span>${esc(it.subtitle || '')}</span></a>`).join('');
  return `${withCss ? `<style>${AP_CSS}</style>` : ''}<section class="ap-sec" id="${uid}">${secHead(heading, moreHref)}${tabsHtml(uid, tabs)}<div class="ap-guide-grid" data-ap-grid="${uid}">${cards}</div></section>${tabs.length > 1 ? filterScript(uid) : ''}`;
}

/** 글 페이지 구매가이드 항목: 관련 글의 카테고리별 대표 가이드. */
export function guideItemsFromPosts(posts, limit = 8) {
  const seen = new Set();
  const items = [];
  for (const p of posts) {
    if (seen.has(p.category)) continue;
    seen.add(p.category);
    items.push({
      href: `/guide/${p.slug}/`, image: thumbForPost(p), title: catLabel(p.category),
      subtitle: p.title, tab: p.category, tabLabel: catLabel(p.category),
    });
    if (items.length >= limit) break;
  }
  return items;
}

/** 픽 다음 스택 전체 (인기 상품 → 글목록 → 유튜브 → 구매가이드) + CSS 1회. */
export function afterPicksStack({ posts, categoryKey, keyword, pindaCat = '', postCategory = '', banners, articleMore, weeklyMore, guideItems, productLimit = 4, skipWeekly = false }) {
  return `<style>${AP_CSS}</style>`
    + (skipWeekly ? '' : weeklySection({ pindaCat, postCategory, limit: productLimit, moreHref: weeklyMore }))
    + articleListSection({ posts, moreHref: articleMore, banners })
    + guideSection({ items: guideItems || guideItemsFromPosts(posts) })
    // 외부 유튜브는 사이트 안 글·가이드를 다 본 뒤 맨 끝에 둔다(이탈 최소화)
    + youtubeSection({ categoryKey, keyword });
}

export const AP_CSS = `
.ap-sec{margin:38px 0 0}
.ap-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 12px}
.ap-head h2{font-size:20px;font-weight:900;letter-spacing:-.02em;border:0;margin:0;padding:0}
.ap-head a{font-size:13px;color:#6b7280;font-weight:700;white-space:nowrap}
.ap-sub{font-size:13px;color:#6b7280;margin:-6px 0 12px}
.ap-note{font-size:11px;color:#9ca3af;line-height:1.6;margin:10px 0 0}
.ap-tabs{display:flex;gap:2px;overflow-x:auto;border-bottom:1px solid #e5e7eb;margin:0 0 16px;scrollbar-width:none}
.ap-tabs::-webkit-scrollbar{display:none}
.ap-tabs button{flex:0 0 auto;border:0;background:none;font:inherit;font-size:15px;font-weight:700;color:#6b7280;padding:8px 10px;cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1px}
.ap-tabs button.on{color:#2563eb;border-bottom-color:#2563eb}
.ap-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:20px 12px}
@media(min-width:640px){.ap-grid{grid-template-columns:repeat(3,1fr)}}
.ns .ap-grid{grid-template-columns:repeat(2,1fr)}
@media(min-width:800px){.ns .ap-grid{grid-template-columns:repeat(5,1fr)}}
.ap-card{display:block;color:#111827}
.ap-card:hover{text-decoration:none}
.ap-card:hover b{text-decoration:underline}
.ap-thumb{display:grid;place-items:center;aspect-ratio:4/3;background:#f3f5f8;border-radius:14px;overflow:hidden;margin:0 0 8px}
.ap-thumb img{width:82%;height:82%;object-fit:contain;mix-blend-mode:multiply}
.ap-thumb.photo img,.ap-guide-img.photo img{width:100%;height:100%;object-fit:cover;mix-blend-mode:normal}
.ap-ph b{font-size:34px;color:#9ca3af}
.ap-card b{display:block;font-size:15px;line-height:1.4;letter-spacing:-.02em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ap-date{display:block;font-size:12px;color:#9ca3af;margin-top:4px}
.ap-banners{display:grid;grid-template-columns:1fr;gap:10px;margin:26px 0 0}
@media(min-width:640px){.ap-banners{grid-template-columns:1fr 1fr}}
.ap-banner{position:relative;display:block;border-radius:18px;padding:20px;min-height:104px;box-sizing:border-box;color:#111827;background:#eef4ff}
.ap-banner.alt{background:#f2fbf6}
.ap-banner:hover{text-decoration:none}
.ap-badge{display:inline-block;font-size:11px;font-weight:900;color:#fff;background:#2563eb;border-radius:6px;padding:2px 7px;margin:0 0 8px}
.ap-banner.alt .ap-badge{background:#10b981}
.ap-banner b{display:block;font-size:17px;letter-spacing:-.02em}
.ap-banner-sub{display:block;font-size:13px;color:#4b5563;margin-top:4px;max-width:85%}
.ap-banner i{position:absolute;right:18px;bottom:14px;font-style:normal;font-size:22px;font-weight:900;color:#2563eb}
.ap-yt-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:20px 12px}
@media(min-width:800px){.ns .ap-yt-grid{grid-template-columns:repeat(4,1fr)}}
.ap-yt{display:block;color:#111827}
.ap-yt:hover{text-decoration:none}
.ap-yt:hover b{text-decoration:underline}
.ap-yt-thumb{position:relative;display:block;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#111827;margin:0 0 8px}
.ap-yt-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.ap-yt-thumb i{position:absolute;inset:0;display:grid;place-items:center;font-style:normal;color:#fff;font-size:26px;text-shadow:0 1px 8px rgba(0,0,0,.55)}
.ap-yt b{display:block;font-size:14px;line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ap-chan{display:block;font-size:12px;color:#9ca3af;margin-top:4px}
.ap-prod-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:20px 12px}
@media(min-width:800px){.ns .ap-prod-grid{grid-template-columns:repeat(4,1fr)}}
.ap-prod{display:block;color:#111827}
.ap-prod:hover{text-decoration:none}
.ap-prod-img{position:relative;display:grid;place-items:center;aspect-ratio:1;background:#f3f5f8;border-radius:16px;overflow:hidden;margin:0 0 8px}
.ap-prod-img img{width:84%;height:84%;object-fit:contain;mix-blend-mode:multiply}
.ap-rank{position:absolute;top:0;left:0;font-style:normal;background:#111827;color:#fff;font-size:13px;font-weight:900;border-radius:0 0 10px 0;padding:4px 10px}
.ap-brand{display:block;font-size:12px;color:#9ca3af}
.ap-prod-name{display:block;font-size:14px;line-height:1.4;margin:2px 0 4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ap-cta{display:block;font-size:14px;font-weight:700;color:#2563eb}
.ap-price{display:block;font-size:15px;color:#111827}
.ap-price .ap-off{color:#dc2626}
.ap-price s{color:#9ca3af;font-size:13px;font-weight:400}
.ap-price small{color:#6b7280;font-size:12px}
.ap-price-date{display:block;font-size:12px;color:#9ca3af}
.ap-guide-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:22px 12px}
@media(min-width:640px){.ap-guide-grid{grid-template-columns:repeat(3,1fr)}}
@media(min-width:800px){.ns .ap-guide-grid{grid-template-columns:repeat(4,1fr)}}
.ap-guide{display:block;color:#111827}
.ap-guide:hover{text-decoration:none}
.ap-guide:hover b{text-decoration:underline}
.ap-guide-img{display:grid;place-items:center;aspect-ratio:4/3;background:#f3f5f8;border-radius:16px;overflow:hidden;margin:0 0 10px}
.ap-guide-img img{width:84%;height:84%;object-fit:contain;mix-blend-mode:multiply}
.ap-guide b{display:block;font-size:16px;letter-spacing:-.02em}
.ap-guide span{display:block;font-size:13px;color:#6b7280;line-height:1.5;margin-top:4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
`;

// 본문 안 쿠팡 상품 카드: 글 본문에 <!--coupang-cards:링크ID|라벨,링크ID|라벨--> 를 두면
// NS_CATS 스토어 데이터(쿠팡 파트너스 API 조회분)에서 같은 링크의 상품을 찾아 카드로 바꾼다.
// 카테고리 페이지(가습기 등)의 "이미지+상품명+쿠팡 확인" 배치를 본문 표 바로 아래에 그대로 쓴다.
// 가격은 바뀌므로 표시하지 않는다. 데이터에 없는 링크 ID 는 빌드를 멈춰 잘못된 카드가 나가지 않게 한다.
const STORE_BY_ID = new Map(
  Object.values(NS_CATS).flatMap((c) => (c.store || []).map((s) => [s.url.split('/').pop(), s]))
);
export function expandCoupangCards(html) {
  return String(html).replace(/<!--coupang-cards:([^>]+?)-->/g, (m, spec) => {
    const cards = spec.split(',').map((part, i) => {
      const [id, label = ''] = part.trim().split('|');
      const s = STORE_BY_ID.get(id);
      if (!s) throw new Error(`coupang-cards: 스토어 데이터에 없는 링크 ID ${id}`);
      return `<a class="ap-prod" href="${esc(s.url)}" target="_blank" rel="${REL}"><span class="ap-prod-img"><i class="ap-rank">${i + 1}</i><img src="${esc(s.img)}" alt="${esc(s.name)}" loading="lazy"></span>${label ? `<span class="ap-brand">${esc(label)}</span>` : ''}<span class="ap-prod-name">${esc(s.name)}</span><span class="ap-cta">쿠팡에서 가격 확인 &gt;</span></a>`;
    });
    return `<div class="ap-prod-grid aff-cards" style="margin:18px 0 6px">${cards.join('')}</div><p class="ap-note" style="font-size:12px;color:#6b7280;margin:0 0 18px">쿠팡 파트너스 링크입니다. 이 링크로 구매하면 일정액의 수수료를 받을 수 있으며, 구매 가격은 달라지지 않습니다. 가격·재고는 쿠팡에서 확인하세요.</p>`;
  });
}
