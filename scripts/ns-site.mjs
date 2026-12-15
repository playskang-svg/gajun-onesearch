// 노써치식 정보 구조(홈 → 카테고리 → 카테고리 허브 6탭 → 상품 상세, 구매가이드, 스토어)를 정적 HTML로 만든다.
// 화면 구성과 순서만 참고하고, 문장·점수·사진은 모두 자체 데이터(가전핀다 구매후기 집계, 쿠팡 상품 이미지)로 채운다.
import { SITE } from '../content/site.mjs';
import { PINDA_PRODUCTS } from '../content/pinda-products.mjs';
import { PINDA_REVIEWS } from '../content/pinda-reviews.mjs';
import { PINDA_SPECS } from '../content/pinda-specs.mjs';
import { NS_GROUPS, NS_CATS, NS_FETCHED, PINDA_CLEAN } from '../content/ns-cats.mjs';
import { NS_KW } from '../content/ns-kw.mjs';
import { NS_HOWTO } from '../content/ns-howto.mjs';
const PB = (x) => String(x).replace(/(\d{1,3}(?:,\d{3})+)원/g, (m, n) => priceBand(Number(n.replace(/,/g, ''))));
function howtoProduct(p, c) {
  const fit = p.fitFor || [], skip = p.skipIf || [];
  if (!fit.length && !skip.length) return '';
  return `<section class="hsec howto"><h2 class="ph2">${esc(KW(c).head)} 고르는 법: 이 제품이 맞는 사람</h2><p class="shs">구매후기에서 반복되는 사용 환경을 기준으로 정리했습니다 (${VERIFIED} 확인).</p>${fit.length ? `<div class="hfit">${fit.slice(0, 3).map((f) => `<div><b>✓ ${esc(f.who)}</b><p>${esc(PB(f.why))}</p></div>`).join('')}</div>` : ''}${skip.length ? `<div class="hskip"><b>이런 분은 다른 제품을 보세요</b><ul>${skip.slice(0, 3).map((x) => `<li>${esc(PB(x))}</li>`).join('')}</ul></div>` : ''}<p class="shs"><a href="/category/${c.id}/guide/">${esc(KW(c).head)} 구매가이드 전체 보기 ›</a></p></section>`;
}
const KW = (c) => { const k = NS_KW[c.id] || {}; return { head: (k.head || c.name.replace(/\(.*\)/, '')).replace(/([가-힣])(TV)$/, '$1 $2'), long: (k.long || []).map((x) => x.replace(new RegExp('^' + (k.head || '')), (k.head || '') + ' ').trim()) }; };
const cleanSort = (list) => [...list].sort((a, b) => (PINDA_CLEAN[b.image] ?? 0) - (PINDA_CLEAN[a.image] ?? 0));
import { PINDA_MAP } from '../content/pinda-map.mjs';
import { card, priceBand, exactPrice, PRICE_VERIFIED_AT, scoreBars, quotes, moreQuotes, score } from '../content/pinda-picks.mjs';
import { head, header, footer, esc } from './template.mjs';
import { afterPicksStack, guideSection, thumbForPost, weeklySection } from './article-sections.mjs';

const PINDA = 'https://gajun.pinda.kr';
const REL = 'nofollow sponsored noopener';
const VERIFIED = '2026년 11월 3일';
const fmt = (n) => Number(n || 0).toLocaleString('ko-KR');
const img = (p) => `${PINDA}${p.image}`;


const CAT_BY_PINDA = Object.fromEntries(Object.values(NS_CATS).filter((c) => c.pinda).map((c) => [c.pinda, c]));
const prodsOf = (c) => (c.pinda ? PINDA_PRODUCTS.filter((p) => p.category === c.pinda).sort((a, b) => a.rank - b.rank) : []);
const byScore = (list) => [...list].sort((a, b) => (score(b.slug) ?? 0) - (score(a.slug) ?? 0) || a.rank - b.rank);
const catOfProduct = (p) => CAT_BY_PINDA[p.category];
const pname = (c) => c.name.replace(/\(.*\)/, '');

// ── 글 ↔ 카테고리 연결 (제목에 들어간 이름으로 판정, 긴 별칭 우선)
const ALIAS = {
  'robotic-vacuum-cleaner': ['로봇청소기'], 'cordless-vacuum-cleaner': ['무선청소기', '차이슨', '스틱청소기'],
  'portable-vacuum-cleaner': ['핸디청소기', '미니청소기', '차량용 청소기', '차량청소기'], 'mop-cleaner': ['물걸레청소기', '스팀청소기'],
  'corded-vacuum-cleaner': ['유선청소기'], airduster: ['에어건'], 'air-purifier': ['공기청정기'], dehumidifier: ['제습기'],
  humidifier: ['가습기'], 'air-circulator': ['서큘레이터'], 'electric-heater': ['전기히터', '전기난로', '오방난로', '라디에이터', '발난로', '난방기'],
  'fan-heater': ['온풍기'], 'bathroom-heater': ['욕실 온풍기'], 'electric-mattress': ['전기장판', '전기매트', '전기요', '탄소매트'],
  'water-heated-mattress': ['온수매트'], 'air-fryer': ['에어프라이어'], 'rice-cooker': ['밥솥'], 'dish-washer': ['식기세척기'],
  'garbage-disposer': ['음식물처리기'], 'coffee-machine': ['커피머신', '돌체구스토', '버츄오'], 'electric-pot': ['전기포트', '커피포트'],
  blender: ['믹서기', '블렌더'], 'drying-machine': ['건조기 ', '건조기,', '건조기 추천', '미니 건조기', '미니건조기', '건조기 전기세', '건조기 청소', '건조기 수명', '빨래 건조기'],
  'clothing-purifier': ['스타일러', '의류관리기', '에어드레서'], 'hair-dryer': ['드라이기'], 'electric-toothbrush': ['전동칫솔', '음파 칫솔'],
  'electric-razor': ['면도기'], 'washing-machine': ['세탁기'], refrigerator: ['냉장고 ', '냉장고,', '업소용냉장고'], 'kimchi-refrigerator': ['김치냉장고'],
  'mini-refrigerator': ['작은냉장고', '소형 냉장고'], tv: ['TV', 'OLED', '사운드바'], 'air-conditioner': ['에어컨', '실외기'],
  'electric-cooktop': ['인덕션', '전기레인지', '하이라이트'], 'water-purifier': ['정수기'], 'ice-maker': ['제빙기'],
  'beam-projector': ['빔프로젝터'], notebook: ['노트북'], monitor: ['모니터'], 'electric-hand-warmer': ['손난로'], microwave: ['전자레인지'],
};
const ALIAS_FLAT = Object.entries(ALIAS).flatMap(([id, arr]) => arr.map((a) => [a, id])).sort((a, b) => b[0].length - a[0].length);
function catOfPost(p) {
  const t = p.title + ' ';
  let best = null, at = 1e9;
  for (const [a, id] of ALIAS_FLAT) { const i = t.indexOf(a); if (i >= 0 && i < at) { at = i; best = id; } }
  if (best) return best;
  const m = PINDA_MAP[p.slug];
  if (m && CAT_BY_PINDA[m[0]]) return CAT_BY_PINDA[m[0]].id;
  const r = /gajun\.pinda\.kr\/review\/([a-z0-9-]+)/.exec(p.body || '');
  const prod = r && PINDA_PRODUCTS.find((x) => x.slug === r[1]);
  return prod && CAT_BY_PINDA[prod.category] ? CAT_BY_PINDA[prod.category].id : null;
}
const BUY_RE = /추천|비교|순위|고르|TOP|가성비|후기|vs|사기 전|살 만|찾는다면|몇 L|몇 cm|몇 리터|용량|인용|중 무엇|중 뭐|맞을까/;
const kindOf = (p) => (BUY_RE.test(p.title) ? 'buy' : 'wiki');

// ── 공통 조각
// 탭 활성 조건: pinda 분석이 없어도 스토어 상품이 2개 이상이면 픽/랭킹/탐색 페이지를
// 실제 스토어 상품(쿠팡 검색 상위 순)으로 채운다. 콘텐츠가 진짜 없는 탭은 회색으로
// 비활성화해 보여 주지 않고 숨긴다. 통합만 남으면 탭 바 자체를 숨긴다.
const hasStoreTabs = (c) => !c.pinda && c.store.length >= 2;
const tabs = (c, on) => {
  const has = { pick: !!c.pinda || hasStoreTabs(c), ranking: !!c.pinda || hasStoreTabs(c), explore: !!c.pinda || hasStoreTabs(c), guide: (c._posts || []).length > 0, store: c.store.length > 0 || !!c.pinda };
  const list = [['', '통합'], ['pick', '연구소픽'], ['ranking', '랭킹'], ['explore', '탐색'], ['guide', '구매가이드'], ['store', '스토어']].filter(([k]) => !k || has[k]);
  if (list.length <= 1) return '';
  return `<nav class="ctabs" aria-label="${esc(c.name)} 메뉴">${list
    .map(([k, n]) => `<a href="/category/${c.id}/${k ? k + '/' : ''}"${on === k ? ' class="on" aria-current="page"' : ''}>${n}</a>`)
    .join('')}</nav>`;
};
const thumbOf = (c) => c.icon || prodsOf(c)[0]?.image && img(prodsOf(c)[0]) || c.store[0]?.img || '';
const catIcon = (c, extra = '') => {
  const src = thumbOf(c);
  const tag = c.pinda ? '<em class="ti">TOP3</em>' : c._posts.length ? '<em class="tg">가이드</em>' : '';
  return `<a class="cico${!c.pinda && !c._posts.length && !c.store.length ? ' soon' : ''}" href="/category/${c.id}/"${extra}><span class="ci">${src ? `<img src="${esc(src)}" alt="" width="64" height="64" loading="lazy">` : `<b>${esc(c.name.slice(0, 1))}</b>`}${tag}</span><span class="cn">${esc(c.name)}</span></a>`;
};
const pcard = (p, opts = {}) => {
  const sc = score(p.slug);
  return `<a class="pc" href="/product/${p.slug}/">${opts.no ? `<span class="no">${opts.no}</span>` : ''}<span class="pci"><img src="${img(p)}" alt="${esc(p.name)}" width="160" height="160" loading="lazy"></span><span class="pcb"><span class="pcbr">${esc(p.brand)}</span><span class="pcn">${esc(p.name)}</span><span class="pcp">${exactPrice(p)}</span><span class="pcs"><b>★ ${p.rating}</b> (${fmt(p.reviewCount)})${sc != null ? ` · 만족도 <b class="blue">${sc}점</b>` : ''}</span></span></a>`;
};
const storeCard = (s) => `<a class="pc st" href="${esc(s.url)}" target="_blank" rel="${REL}"><span class="pci"><img src="${esc(s.img)}" alt="${esc(s.name)}" width="160" height="160" loading="lazy"></span><span class="pcb"><span class="pcn">${esc(s.name)}</span><span class="pcp">${priceBand(s.price)}${s.rocket ? ' <i class="rkt">로켓배송</i>' : ''}</span><span class="pcs">쿠팡에서 현재 가격 보기 →</span></span></a>`;
// 스토어 상품에는 후기수·평점이 없다. 순서는 조회 시점(NS_FETCHED) 쿠팡 검색 결과
// 순서인 링크의 slot 값만 쓰고, 화면에도 그 기준을 그대로 밝힌다.
const slotOf = (s) => { const m = /[?&]slot=(\d+)/.exec(s.url || ''); return m ? Number(m[1]) : 999; };
const bySlot = (list) => [...list].sort((a, b) => slotOf(a) - slotOf(b));
const storeRankRow = (s, i) => `<li data-slot="${100 - slotOf(s)}" data-low="${-s.price}" data-high="${s.price}"><a href="${esc(s.url)}" target="_blank" rel="${REL}"><span class="rno">${i + 1}</span><img src="${esc(s.img)}" alt="" width="80" height="80" loading="lazy"><span class="rb"><b>${esc(s.name)}</b><span class="pcp">${priceBand(s.price)}${s.rocket ? ' <i class="rkt">로켓배송</i>' : ''}</span><span class="rsc">쿠팡 검색 상위 ${slotOf(s)}번째 상품 · 쿠팡에서 현재 가격 보기 →</span></span></a></li>`;
const postCard = (p, catLabel) => {
  const src = thumbForPost(p);
  const photoCls = src && src.startsWith('/img/') ? ' photo' : '';
  const thumb = src
    ? `<span class="gci${photoCls}"><img src="${esc(src)}" alt="${esc(p.title)}" loading="lazy"></span>`
    : `<span class="gci ph" aria-hidden="true"><b>${esc(String(catLabel || p.title).slice(0, 1))}</b></span>`;
  return `<a class="gc" href="/guide/${p.slug}/">${thumb}<span class="gcb"><span class="gk">${esc(catLabel || '')}</span><span class="gt">${esc(p.title)}</span><span class="gd">${esc(p.summary)}</span></span></a>`;
};
const secH = (title, more, sub) => `<div class="sh"><h2>${esc(title)}</h2>${more ? `<a href="${more}">더보기 ›</a>` : ''}</div>${sub ? `<p class="shs">${esc(sub)}</p>` : ''}`;
const AD = `<p class="adn">쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다. 가격은 확인일 기준 가격대이며 수시로 바뀝니다.</p>`;
const page = ({ title, description, canonical, noindex, tab, body, ld, image }) =>
  head({ title, description, canonical, noindex, type: 'website', image }) + header(null, tab) + `<main id="main-content" class="ns">${body}</main>` + (ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : '') + SCRIPT + footer();

// 그룹 탭 + 전환 스크립트 (JS 없으면 모든 그룹이 차례로 보인다)
const groupTabs = (id) => `<div class="gtabs" role="tablist" data-gt="${id}">${NS_GROUPS.map((g, i) => `<button role="tab" data-g="${g.key}"${i === 0 ? ' class="on" aria-selected="true"' : ''}>${esc(g.name)}</button>`).join('')}</div>`;
const SCRIPT = `<script>
document.querySelectorAll('[data-gt]').forEach(function(t){var id=t.getAttribute('data-gt');var panes=document.querySelectorAll('[data-gp="'+id+'"]');function show(k){t.querySelectorAll('button').forEach(function(b){var on=b.getAttribute('data-g')===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});panes.forEach(function(p){p.hidden=p.getAttribute('data-g')!==k})}t.addEventListener('click',function(e){var b=e.target.closest('button');if(b)show(b.getAttribute('data-g'))});show(t.querySelector('button').getAttribute('data-g'))});
document.querySelectorAll('[data-sort]').forEach(function(box){var list=document.querySelector(box.getAttribute('data-sort'));box.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;box.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});var k=b.getAttribute('data-k');var items=[].slice.call(list.children);items.sort(function(a,c){return Number(c.getAttribute('data-'+k))-Number(a.getAttribute('data-'+k))});items.forEach(function(x,i){list.appendChild(x);var n=x.querySelector('.rno');if(n)n.textContent=i+1})})});
document.querySelectorAll('[data-filter]').forEach(function(box){var list=document.querySelector(box.getAttribute('data-filter'));var cnt=document.querySelector(box.getAttribute('data-count'));box.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;b.classList.toggle('on');var on=[].slice.call(box.querySelectorAll('button.on')).map(function(x){return x.textContent});var n=0;[].slice.call(list.children).forEach(function(x){var v=!on.length||on.indexOf(x.getAttribute('data-brand'))>=0;x.hidden=!v;if(v)n++});if(cnt)cnt.textContent=n})});
</script>`;

function howtoHub(c, postBy, prodBy) {
  const h = NS_HOWTO[c.pinda];
  if (!h) return '';
  const steps = h.steps.map((x) => `<li><b>${esc(x.t)}</b><br>${esc(x.d)}</li>`).join('');
  const fit = h.fit.map((f) => { const p = prodBy[f.slug]; return `<div><b>✓ ${esc(f.who)}</b><p>${esc(f.why)}${p ? ` <a href="/product/${f.slug}/">${esc(p.brand)} ${esc(p.model)} 분석 보기 ›</a>` : ''}</p></div>`; }).join('');
  const posts = (h.posts || []).map((sl) => postBy[sl]).filter(Boolean).map((p) => postCard(p, '구매가이드')).join('');
  return `<section class="hsec howto" id="howto"><h2 class="ph2">${esc(h.title)}</h2><p>${esc(h.intro)}</p><ol class="hsteps">${steps}</ol><h3 class="h3s">이런 분께는 이 제품</h3><div class="hfit">${fit}</div><div class="hskip"><b>사기 전에 꼭 확인하세요</b><ul>${h.check.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>${posts ? `<h3 class="h3s">더 자세한 구매가이드</h3><div class="glist">${posts}</div>` : ''}<p class="shs">구매후기 설문·별점 분포와 공개 사양 기준 (${VERIFIED} 확인). 가격은 가격대로만 표기하며 수시로 바뀝니다.</p></section>`;
}

export function buildNs({ write, publicPosts }) {
  const postBy = Object.fromEntries(publicPosts.map((p) => [p.slug, p]));
  const prodBy = Object.fromEntries(PINDA_PRODUCTS.map((p) => [p.slug, p]));
  const urls = [];
  const CATS = Object.values(NS_CATS);
  for (const c of CATS) c._posts = [];
  for (const p of publicPosts) {
    const id = catOfPost(p);
    if (id && NS_CATS[id]) NS_CATS[id]._posts.push(p);
  }
  for (const c of CATS) c._posts.sort((a, b) => kindOf(a).localeCompare(kindOf(b)) || b.date.localeCompare(a.date));
  const catName = (p) => { const id = catOfPost(p); return id ? NS_CATS[id].name : '가전 상식'; };
  const PCATS = CATS.filter((c) => c.pinda);
  const buyPosts = publicPosts.filter((p) => kindOf(p) === 'buy').sort((a, b) => b.date.localeCompare(a.date));
  const wikiPosts = publicPosts.filter((p) => kindOf(p) === 'wiki').sort((a, b) => b.date.localeCompare(a.date));
  const groupOfPost = (p) => { const id = catOfPost(p); return id ? NS_CATS[id].group : ''; };

  // ══ 홈 ══
  const bannerCats = ['humidifier', 'electric-mattress', 'electric-heater', 'air-purifier', 'robotic-vacuum-cleaner'].map((id) => NS_CATS[id]);
  const BG = ['#e8f1ff', '#fff1e6', '#ffeceb', '#e9f8f1', '#f1edff'];
  const banners = bannerCats
    .map((c, i) => {
      const list = prodsOf(c);
      const n = list.reduce((s, p) => s + p.reviewCount, 0);
      return `<a class="bn" href="/category/${c.id}/pick/" style="background:${BG[i]}"><span class="bt"><small>구매후기 ${fmt(n)}개 분석</small><b>${esc(pname(c))}<br>판매량 TOP3 비교</b><em>연구소픽 보기 ›</em></span><span class="bimg">${(cleanSort(list).filter((p) => (PINDA_CLEAN[p.image] ?? 0) >= 0.5).length >= 2 ? cleanSort(list).filter((p) => (PINDA_CLEAN[p.image] ?? 0) >= 0.5) : cleanSort(list)).map((p) => `<img src="${img(p)}" alt="" width="120" height="120" loading="${i ? 'lazy' : 'eager'}">`).join('')}</span><span class="bno">${i + 1} / ${bannerCats.length}</span></a>`;
    })
    .join('');
  const gridPanes = NS_GROUPS.map((g) => {
    const ids = g.key === 'popular' ? g.ids.slice(0, 14) : g.ids.slice(0, 14);
    return `<div class="cgrid" data-gp="home" data-g="${g.key}">${ids.map((id) => catIcon(NS_CATS[id])).join('')}<a class="cico all" href="/category/#${g.key}"><span class="ci"><b>+</b></span><span class="cn">전체보기</span></a></div>`;
  }).join('');
  const popPick = ['humidifier', 'electric-mattress', 'electric-heater', 'dehumidifier', 'air-purifier', 'robotic-vacuum-cleaner', 'air-fryer', 'drying-machine', 'dish-washer', 'cordless-vacuum-cleaner']
    .map((id) => NS_CATS[id])
    .map((c) => {
      const top = byScore(prodsOf(c))[0];
      return `<a class="pk" href="/category/${c.id}/pick/"><span class="pki"><img src="${esc(thumbOf(c))}" alt="${esc(c.name)} 대표 제품" width="140" height="140" loading="lazy"></span><b>최고의 ${esc(pname(c))}</b><span>${VERIFIED} 업데이트</span></a>`;
    })
    .join('');
  const official = publicPosts.filter((p) => /소비자원|에너지공단|시험으로/.test(p.title)).slice(0, 6);
  const mini = (slug) => (PINDA_REVIEWS[slug]?.surv || []).slice(0, 3).map((q) => `<div class="mb"><span class="mbl">${esc(q.q)}</span><span class="mbt"><i style="width:${q.pct}%"></i></span><span class="mbv">${q.pct}%</span><small>${esc(q.a)}</small></div>`).join('');
  const analyzedList = cleanSort(byScore(PINDA_PRODUCTS.filter((p) => (PINDA_REVIEWS[p.slug]?.surv || []).length >= 3)).slice(0, 12)).slice(0, 6)
    .map((p) => `<a class="ta" href="/product/${p.slug}/"><span class="tai"><img src="${img(p)}" alt="" width="72" height="72" loading="lazy"><em>${score(p.slug)}점</em></span><span class="tab"><small>${esc(catOfProduct(p)?.name || '')}</small><b>${esc(p.brand)} ${esc(p.model)}</b>${mini(p.slug)}</span></a>`)
    .join('');
  const reviewItems = byScore(PINDA_PRODUCTS.filter((p) => PINDA_REVIEWS[p.slug]?.pos?.length))
    .slice(0, 8)
    .map((p) => `<a class="rvi" href="/product/${p.slug}/"><img src="${img(p)}" alt="" width="64" height="64" loading="lazy"><span><q>${esc(PINDA_REVIEWS[p.slug].pos[0].q)}</q><small>${esc(p.brand)} ${esc(p.model)} 구매자 · ${esc(PINDA_REVIEWS[p.slug].pos[0].date)}</small></span></a>`)
    .join('');
  const weekly = [...PINDA_PRODUCTS].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 8);
  // 홈 하단 계절 바로가기: 검색 유입이 많은 겨울 글(난방·가습·제습)로 한 번에 보낸다 (2026-12-14 GA4 보고서).
  const SEASON_LINKS = [
    ['난방', [['electric-heater-types-guide', '전기히터 5종 전기요금 비교'], ['home-fan-heater-electricity-cost', '온풍기 전기세'], ['boiler-inspection-before-winter', '보일러 겨울 전 점검']]],
    ['가습', [['humidifier-hygiene', '가습기 세척 순서'], ['humidifier-newborn-safety', '신생아 가습기 고르기']]],
    ['제습', [['winter-condensation-dehumidifier', '겨울 결로와 제습기'], ['dehumidifier-vs-aircon', '제습기 vs 에어컨 제습']]],
  ];
  const seasonRows = SEASON_LINKS.map(([tag, links]) => {
    const items = links.filter(([sl]) => postBy[sl]);
    return items.length ? `<div class="sq-row"><b class="sq-tag">${tag}</b>${items.map(([sl, label]) => `<a href="/guide/${sl}/">${esc(label)}</a>`).join('')}</div>` : '';
  }).join('');
  const seasonQuick = seasonRows ? `<section class="sq" aria-label="겨울 인기 글 바로가기"><p class="sq-h">지금 많이 찾는 겨울 가전 글</p>${seasonRows}</section>` : '';
  const homeBody = `<div class="wrap wide">
<section class="banner" aria-label="이번 주 추천"><div class="btrack">${banners}</div></section>
<section class="hsec">${groupTabs('home')}<p class="hq">추천받고 싶은 제품을 선택해 보세요!</p>${gridPanes}</section>
<section class="hsec">${secH('인기 연구소픽', '/ranking/', '판매량 상위 제품의 구매후기를 집계해 고른 카테고리별 대표 모델')}<div class="hscroll">${popPick}</div></section>
<section class="hsec">${secH('이번주 인기 상품', '/store/', '구매후기 수가 많은 판매량 상위 인기 가전')}<div class="pgrid">${weekly.map((p, i) => pcard(p, { no: i + 1 })).join('')}</div>${AD}</section>
<section class="hsec">${secH('구매후기 항목 분석', '/ranking/', '쿠팡 구매후기 설문에서 가장 많이 고른 응답의 비율')}<div class="talist">${analyzedList}</div></section>
<section class="hsec">${secH('구매자 한 줄 후기', '/store/', '구매자가 쓴 문장을 그대로 옮겼습니다 (체험단·보상 후기 제외)')}<div class="hscroll rv">${reviewItems}</div></section>
<section class="hsec">${secH('가전비교연구소가 추천해 드려요')}
  <div class="tiles"><a class="tile t1" href="/ranking/"><b>카테고리별 랭킹</b><span>구매후기 만족도 점수로 줄 세운 TOP3</span><i>🏆</i></a><a class="tile t2" href="/finder/"><b>조건으로 찾기</b><span>예산·용량·사양으로 좁혀 보기</span><i>🔍</i></a></div></section>
<section class="hsec">${secH('인기 구매가이드', '/contents/guide/')}<div class="glist">${buyPosts.slice(0, 6).map((p) => postCard(p, catName(p))).join('')}</div></section>
<section class="hsec">${secH('공식 시험 자료로 정리한 콘텐츠', '/contents/encyclopedia/')}<div class="glist">${official.map((p) => postCard(p, catName(p))).join('')}</div></section>
<section class="hsec">${secH('인기 가전백과', '/contents/encyclopedia/')}<div class="glist">${wikiPosts.slice(0, 6).map((p) => postCard(p, catName(p))).join('')}</div></section>
${seasonQuick}
<section class="hsec about"><h1>${esc(SITE.name)}</h1><p>판매량 상위 가전의 실제 구매후기를 항목별로 집계하고, 제조사 사용설명서와 한국소비자원·한국에너지공단 공개 자료로 관리·전기요금 정보를 정리하는 사이트입니다. 자체 사용기나 체험단 후기를 쓰지 않으며, 점수 계산 방법은 <a href="/guide/editorial/">평가 기준</a>에 공개합니다.</p></section>
</div>`;
  function PINDA_CATS_NAME(p) { return catOfProduct(p)?.name || ''; }
  write('index.html', page({
    title: `${SITE.name} | 판매량 TOP3 가전, 구매후기로 비교한 연구소픽`,
    description: '판매량 상위 가전의 구매후기를 항목별로 집계해 비교하고, 공식 자료로 관리·전기요금을 정리합니다. 가습기·전기장판·온풍기·로봇청소기 등 카테고리별 랭킹과 구매가이드.',
    canonical: `${SITE.domain}/`, tab: 'home', body: homeBody,
    ld: { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: SITE.domain, inLanguage: 'ko', potentialAction: { '@type': 'SearchAction', target: `${SITE.domain}/search/?q={q}`, 'query-input': 'required name=q' } },
  }));

  // ══ 카테고리 전체 ══
  const allPanes = NS_GROUPS.map((g) => `<section data-gp="cat" data-g="${g.key}" id="${g.key}"><h2 class="gh">${esc(g.name)}</h2><div class="cgrid all">${g.ids.map((id) => catIcon(NS_CATS[id])).join('')}</div></section>`).join('');
  write('category/index.html', page({
    title: `전체 카테고리 | ${SITE.name}`, description: '생활가전·주방가전·디지털IT·계절가전·생활용품·육아용품 전체 카테고리. 구매후기로 비교한 TOP3와 구매가이드를 카테고리별로 모았습니다.',
    canonical: `${SITE.domain}/category/`, tab: 'category',
    body: `<div class="wrap wide"><h1 class="ph">카테고리</h1>${groupTabs('cat')}<p class="legend"><em class="ti">TOP3</em> 구매후기 비교 있음 <em class="tg">가이드</em> 관련 글 있음 · 표시 없는 카테고리는 스토어 상품만 있거나 준비 중입니다.</p>${allPanes}</div>
<script>(function(){var h=location.hash.slice(1);if(!h)return;var b=document.querySelector('[data-gt="cat"] button[data-g="'+h+'"]');if(b)setTimeout(function(){b.click()},0)})()</script>`,
  }));
  urls.push({ loc: `${SITE.domain}/category/`, pri: '0.8', freq: 'weekly' });

  // ══ 카테고리 허브 6탭 ══
  for (const c of CATS) {
    const list = prodsOf(c);
    const ranked = byScore(list);
    const base = `${SITE.domain}/category/${c.id}/`;
    const idxHub = !!c.pinda || c._posts.length >= 2;
    const top = list.length ? `<div class="chead"><div><small>${esc(NS_GROUPS.find((g) => g.key === c.group)?.name || '')}</small><h1>${esc(c.name)}</h1><p class="ckw">${esc(KW(c).head)} 추천 순위 · 고르는 법</p>${list.length ? `<p>판매량 상위 ${list.length}개 제품 · 구매후기 ${fmt(list.reduce((s, p) => s + p.reviewCount, 0))}개 집계 · ${VERIFIED} 확인</p>` : ''}</div><div class="chimg">${cleanSort(list).filter((p, i) => i === 0 || (PINDA_CLEAN[p.image] ?? 0) >= 0.5).map((p) => `<img src="${img(p)}" alt="" width="72" height="72">`).join('')}</div></div>` : `<div class="chead"><div><small>${esc(NS_GROUPS.find((g) => g.key === c.group)?.name || '')}</small><h1>${esc(c.name)}</h1><p>${c._posts.length ? `관련 글 ${c._posts.length}편` : '구매후기 비교 준비 중'}${c.store.length ? ` · 스토어 상품 ${c.store.length}개` : ''}</p></div>${thumbOf(c) ? `<div class="chimg"><img src="${esc(thumbOf(c))}" alt="" width="72" height="72"></div>` : ''}</div>`;
    const wrap = (on, inner) => `<div class="wrap wide">${top}${tabs(c, on)}${inner}</div>`;
    const guideList = c._posts.map((p) => postCard(p, kindOf(p) === 'buy' ? '구매가이드' : '가전백과')).join('');
    const rankRow = (p, i) => `<li data-score="${score(p.slug) ?? 0}" data-sales="${100 - p.rank}" data-reviews="${p.reviewCount}"><a href="/product/${p.slug}/"><span class="rno">${i + 1}</span><img src="${img(p)}" alt="" width="80" height="80" loading="lazy"><span class="rb"><b>${esc(p.name)}</b><span class="pcp">${exactPrice(p)}</span><span class="rsc">만족도 <b class="blue">${score(p.slug)}점</b> · 판매량 ${p.rank}위 · 후기 ${fmt(p.reviewCount)}개</span><span class="spk">${(PINDA_SPECS[p.slug] || []).slice(0, 4).map((r) => `<i>${esc(r[0])} ${esc(String(r[1]).slice(0, 18))}</i>`).join('')}</span></span></a></li>`;

    // 통합 (상품 우선 → 랭킹·추천 → 고르는 법 → 구매가이드·가전백과)
    let inner = '';
    if (c.pinda) {
      inner += `<section class="hsec">${secH(`최고의 ${pname(c)}`, `/category/${c.id}/pick/`, `${VERIFIED} 업데이트`)}<div class="pcrow">${ranked.map((p, i) => pcard(p, { no: i + 1 })).join('')}</div></section>`;
    }
    if (c.store.length) {
      inner += `<section class="hsec">${secH('스토어 인기 상품', `/category/${c.id}/store/`)}<div class="pgrid">${c.store.slice(0, 4).map(storeCard).join('')}</div>${AD}</section>`;
    } else if (!c.pinda && list.length) {
      inner += `<section class="hsec">${secH('스토어', `/category/${c.id}/store/`)}<div class="pcrow">${list.map((p) => pcard(p)).join('')}</div>${AD}</section>`;
    }
    if (hasStoreTabs(c)) {
      inner += `<section class="hsec">${secH('가전비교연구소가 추천해 드려요')}<div class="tiles"><a class="tile t1" href="/category/${c.id}/ranking/"><b>랭킹</b><span>쿠팡 검색 상위 순으로 보기</span><i>🏆</i></a><a class="tile t2" href="/category/${c.id}/explore/"><b>탐색</b><span>가격대로 좁혀 보기</span><i>🔍</i></a></div></section>`;
    }
    if (c.pinda) {
      inner += `<section class="hsec">${secH('랭킹 기준', `/category/${c.id}/ranking/`)}<div class="rcrit"><a href="/category/${c.id}/ranking/"><b>구매후기 만족도 랭킹</b><span>${list.length}개 제품 · 별점 분포를 0~100점으로 환산</span></a><a href="/category/${c.id}/ranking/#sales"><b>판매량 랭킹</b><span>쿠팡 판매량순 (${VERIFIED} 확인)</span></a><a href="/category/${c.id}/ranking/#reviews"><b>후기 많은 순</b><span>구매후기 개수 기준</span></a></div></section>`;
      inner += `<section class="hsec">${secH('가전비교연구소가 추천해 드려요')}<div class="tiles"><a class="tile t1" href="/category/${c.id}/ranking/"><b>랭킹</b><span>점수 높은 순으로 보기</span><i>🏆</i></a><a class="tile t2" href="/category/${c.id}/explore/"><b>탐색</b><span>브랜드·사양으로 좁혀 보기</span><i>🔍</i></a></div></section>`;
      inner += howtoHub(c, postBy, prodBy);
    }
    if (c._posts.length) inner += `<section class="hsec">${secH(`${pname(c)} 구매가이드·가전백과`, `/category/${c.id}/guide/`)}<div class="glist">${c._posts.slice(0, 6).map((p) => postCard(p, kindOf(p) === 'buy' ? '구매가이드' : '가전백과')).join('')}</div></section>`;
    if (!inner) inner = `<div class="empty"><b>${esc(c.name)} 비교는 준비 중입니다</b><p>구매후기 집계와 공식 자료 확인이 끝나면 연구소픽과 랭킹을 올립니다. 그동안 <a href="/category/">다른 카테고리</a>를 둘러보세요.</p></div>`;
    write(`category/${c.id}/index.html`, page({
      title: c.pinda ? `${KW(c).head} 추천 순위 TOP${list.length}, 구매후기 ${fmt(list.reduce((s, p) => s + p.reviewCount, 0))}개로 비교 | ${SITE.name}` : `${KW(c).head} 추천 전 고르는 법, 구매가이드 모음 | ${SITE.name}`,
      description: c.pinda ? `${KW(c).head} 추천 순위가 궁금하다면 판매량 TOP${list.length}를 구매후기 만족도 점수로 비교해 보세요. 고르는 법, 장단점, 구매가이드를 함께 정리했습니다.` : `${KW(c).head} 추천 전에 볼 고르는 법, 관리·전기요금 정보와 쿠팡 인기 상품을 모았습니다.`,
      canonical: base, noindex: !idxHub, tab: 'category', body: wrap('', inner), image: thumbOf(c),
    }));
    if (idxHub) urls.push({ loc: base, pri: c.pinda ? '0.8' : '0.6', freq: 'weekly' });

    if (c.pinda) {
      // 연구소픽
      const picksHtml = ranked.map((p, i) => card(p.slug, { no: i + 1, top: i === 0, label: i === 0 ? `만족도 1위 · ${score(p.slug)}점` : `만족도 ${i + 1}위 · ${score(p.slug)}점`, badge: `판매량 ${p.rank}위` }).replace('<div class="pbtns">', `<div class="pbtns"><a class="rv" href="/product/${p.slug}/">자세한 분석 보기</a>`)).join('');
      write(`category/${c.id}/pick/index.html`, page({
        title: `${KW(c).head} 추천 TOP${list.length}, 만족도 1위 ${ranked[0].brand} ${ranked[0].model} | ${SITE.name}`,
        description: `${KW(c).head} 추천 TOP${list.length}: 판매량 상위 제품을 구매후기 만족도 점수, 항목별 응답 비율, 구매자 원문 후기로 비교했습니다 (${VERIFIED} 확인).`,
        canonical: `${base}pick/`, tab: 'category',
        body: wrap('pick', `<section class="hsec"><h2 class="ph2">최고의 ${esc(pname(c))}</h2><p class="shs">${VERIFIED} 업데이트 · 쿠팡 판매량 상위 ${list.length}개 중 구매후기 만족도 순</p>${AD}<div class="picks" id="picks">${picksHtml}</div></section>${weeklySection({ pindaCat: c.pinda || '', limit: 8, moreHref: `/category/${c.id}/store/` })}${howtoHub(c, postBy, prodBy)}${afterPicksStack({
          posts: [...c._posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 10),
          categoryKey: c.id, keyword: pname(c), pindaCat: c.pinda || '', productLimit: 8, skipWeekly: true,
          articleMore: `/category/${c.id}/guide/`, weeklyMore: `/category/${c.id}/store/`,
          banners: [
            { badge: '랭킹 NEW', title: `${pname(c)} 순위 확인하기`, sub: '만족도·판매량·후기 수 기준으로 줄 세운 랭킹', href: `/category/${c.id}/ranking/` },
            { badge: '맞춤추천', title: '조건으로 제품 찾기', sub: '브랜드와 사양으로 좁혀 보는 탐색', href: `/category/${c.id}/explore/`, cls: 'alt' },
          ],
          guideItems: [...c._posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8).map((g) => ({
            href: `/guide/${g.slug}/`, image: thumbForPost(g), title: g.title, subtitle: g.summary,
            tab: kindOf(g), tabLabel: kindOf(g) === 'buy' ? '구매가이드' : '가전백과',
          })),
        })}`),
      }));
      urls.push({ loc: `${base}pick/`, pri: '0.8', freq: 'weekly' });

      // 랭킹
      write(`category/${c.id}/ranking/index.html`, page({
        title: `${KW(c).head} 순위, 구매후기 만족도 점수 랭킹 TOP${list.length} | ${SITE.name}`,
        description: `${KW(c).head} 순위를 구매후기 만족도 점수·판매량·후기 수 세 기준으로 줄 세웠습니다. 점수 계산 방법도 공개합니다.`,
        canonical: `${base}ranking/`, tab: 'category',
        body: wrap('ranking', `<section class="hsec"><div class="chips" data-sort="#rk"><button class="on" data-k="score">만족도 점수</button><button data-k="sales" id="sales">판매량</button><button data-k="reviews" id="reviews">후기 많은 순</button></div>
<h2 class="ph2">${esc(pname(c))} 종합 랭킹</h2>
<div class="howto"><b>점수 구성</b><div class="hw"><span>최고 100</span><span>좋음 75</span><span>보통 50</span><span>별로 25</span><span>나쁨 0</span></div><p>구매자 별점 분포를 위 값으로 환산한 가중 평균입니다. 항목별 설문 응답은 점수에 섞지 않고 제품 상세에 따로 보여 줍니다. 쿠팡 판매량 상위 ${list.length}개 안에서의 순위이며 시장 전체 순위가 아닙니다.</p></div>
<ol class="rk" id="rk">${ranked.map(rankRow).join('')}</ol>${AD}</section>`),
      }));
      urls.push({ loc: `${base}ranking/`, pri: '0.7', freq: 'weekly' });

      // 탐색
      const brands = [...new Set(list.map((p) => p.brand))];
      write(`category/${c.id}/explore/index.html`, page({
        title: `${pname(c)} 탐색, 브랜드·사양으로 찾기 | ${SITE.name}`, description: `${c.name} 제품을 브랜드와 주요 사양으로 좁혀 봅니다.`,
        canonical: `${base}explore/`, noindex: true, tab: 'category',
        body: wrap('explore', `<section class="hsec"><h2 class="ph2">조건에 맞는 <b class="blue" id="cnt">${list.length}</b>개 제품</h2><div class="chips" data-filter="#ex" data-count="#cnt">${brands.map((b) => `<button>${esc(b)}</button>`).join('')}</div><ol class="rk ex" id="ex">${ranked.map((p, i) => rankRow(p, i).replace('<li ', `<li data-brand="${esc(p.brand)}" `)).join('')}</ol></section>`),
      }));

      // 스토어
      write(`category/${c.id}/store/index.html`, page({
        title: `${pname(c)} 스토어 | ${SITE.name}`, description: `${c.name} 판매량 상위 제품과 쿠팡 인기 상품을 사진으로 모았습니다.`,
        canonical: `${base}store/`, noindex: true, tab: 'category',
        body: wrap('store', `<section class="hsec">${secH('연구소픽 제품')}<div class="pgrid">${list.map((p) => pcard(p)).join('')}</div>${c.store.length ? `${secH('쿠팡 인기 상품', '', `쿠팡 검색 상위 상품 (${NS_FETCHED} 조회, 구매후기 분석 전)`)}<div class="pgrid">${c.store.map(storeCard).join('')}</div>` : ''}${AD}</section>`),
      }));
    } else if (c.store.length) {
      write(`category/${c.id}/store/index.html`, page({
        title: `${c.name} 스토어 | ${SITE.name}`, description: `${c.name} 쿠팡 인기 상품을 사진으로 모았습니다.`,
        canonical: `${base}store/`, noindex: true, tab: 'category',
        body: wrap('store', `<section class="hsec">${secH('쿠팡 인기 상품', '', `쿠팡 검색 상위 상품 (${NS_FETCHED} 조회, 구매후기 분석 전)`)}<div class="pgrid">${c.store.map(storeCard).join('')}</div>${AD}</section>`),
      }));
    }
    if (hasStoreTabs(c)) {
      // pinda 분석이 없는 카테고리: 실제 스토어 상품으로 픽/랭킹/탐색을 채운다.
      // 만족도 점수·후기수가 없으므로 쿠팡 검색 상위 순(slot)임을 명시하고 noindex.
      const rankedStore = bySlot(c.store);
      const note = `구매후기 만족도 분석 전 카테고리라, 쿠팡 검색 상위 상품을 ${NS_FETCHED} 조회 순서대로 모았습니다. 분석이 끝나면 연구소픽으로 교체됩니다.`;
      write(`category/${c.id}/pick/index.html`, page({
        title: `${pname(c)} 인기 상품 TOP${Math.min(3, rankedStore.length)}, 쿠팡 검색 상위 순 | ${SITE.name}`,
        description: `${c.name} 쿠팡 검색 상위 상품을 모았습니다. 구매후기 분석 전이라 검색 상위 순으로 보여 줍니다 (${NS_FETCHED} 조회).`,
        canonical: `${base}pick/`, noindex: true, tab: 'category',
        body: wrap('pick', `<section class="hsec"><h2 class="ph2">먼저 볼 ${esc(pname(c))} 상품</h2><p class="shs">${note}</p><div class="pgrid">${rankedStore.slice(0, 3).map(storeCard).join('')}</div>${AD}<p class="shs"><a href="/category/${c.id}/ranking/">${esc(pname(c))} 전체 순위 보기 ›</a> · <a href="/category/${c.id}/store/">스토어 전체 상품 ›</a></p></section>${c._posts.length ? `<section class="hsec">${secH(`${pname(c)} 구매가이드·가전백과`, `/category/${c.id}/guide/`)}<div class="glist">${c._posts.slice(0, 6).map((p) => postCard(p, kindOf(p) === 'buy' ? '구매가이드' : '가전백과')).join('')}</div></section>` : ''}`),
      }));
      write(`category/${c.id}/ranking/index.html`, page({
        title: `${pname(c)} 순위, 쿠팡 검색 상위 순 | ${SITE.name}`,
        description: `${c.name} 상품을 쿠팡 검색 상위 순, 가격 낮은 순, 가격 높은 순으로 줄 세웠습니다 (${NS_FETCHED} 조회).`,
        canonical: `${base}ranking/`, noindex: true, tab: 'category',
        body: wrap('ranking', `<section class="hsec"><div class="chips" data-sort="#rk"><button class="on" data-k="slot">검색 상위 순</button><button data-k="low">가격 낮은 순</button><button data-k="high">가격 높은 순</button></div>
<h2 class="ph2">${esc(pname(c))} 상품 순위</h2>
<div class="howto"><b>순위 기준</b><p>${note} 가격은 조회 시점 가격대이며 수시로 바뀝니다.</p></div>
<ol class="rk" id="rk">${rankedStore.map(storeRankRow).join('')}</ol>${AD}</section>`),
      }));
      const bands = [...new Set(rankedStore.map((s) => priceBand(s.price)))];
      write(`category/${c.id}/explore/index.html`, page({
        title: `${pname(c)} 탐색, 가격대로 찾기 | ${SITE.name}`, description: `${c.name} 상품을 가격대로 좁혀 봅니다.`,
        canonical: `${base}explore/`, noindex: true, tab: 'category',
        body: wrap('explore', `<section class="hsec"><h2 class="ph2">조건에 맞는 <b class="blue" id="cnt">${rankedStore.length}</b>개 상품</h2><p class="shs">가격대는 ${NS_FETCHED} 조회 기준입니다.</p><div class="chips" data-filter="#ex" data-count="#cnt">${bands.map((b) => `<button>${esc(b)}</button>`).join('')}</div><ol class="rk ex" id="ex">${rankedStore.map((s, i) => storeRankRow(s, i).replace('<li ', `<li data-brand="${esc(priceBand(s.price))}" `)).join('')}</ol>${AD}</section>${c._posts.length ? `<section class="hsec">${secH(`${pname(c)} 관련 글`, `/category/${c.id}/guide/`)}<div class="glist">${c._posts.slice(0, 6).map((p) => postCard(p, kindOf(p) === 'buy' ? '구매가이드' : '가전백과')).join('')}</div></section>` : ''}`),
      }));
    }
    if (c._posts.length) {
      write(`category/${c.id}/guide/index.html`, page({
        title: `${pname(c)} 구매가이드·가전백과 | ${SITE.name}`, description: `${c.name} 고르는 법과 관리·전기요금 정보를 모았습니다.`,
        canonical: `${base}guide/`, noindex: true, tab: 'category',
        body: wrap('guide', `<section class="hsec"><div class="glist">${guideList}</div></section>`),
      }));
    }
  }

  // ══ 전체 랭킹 ══
  write('ranking/index.html', page({
    title: `카테고리별 랭킹, 구매후기 만족도 1위 모음 | ${SITE.name}`, description: '20개 가전 카테고리의 판매량 상위 제품을 구매후기 만족도 점수로 줄 세운 결과를 한곳에 모았습니다.',
    canonical: `${SITE.domain}/ranking/`, tab: 'category',
    body: `<div class="wrap wide"><h1 class="ph">카테고리별 랭킹</h1><p class="shs">각 카테고리 판매량 상위 3개 안에서 구매후기 만족도 점수가 가장 높은 제품 (${VERIFIED} 확인)</p><div class="rkall">${PCATS.map((c) => { const t = byScore(prodsOf(c)); return `<a href="/category/${c.id}/ranking/"><span class="rkc">${esc(c.name)}</span><img src="${img(t[0])}" alt="" width="96" height="96" loading="lazy"><b>${esc(t[0].brand)} ${esc(t[0].model)}</b><span>만족도 <b class="blue">${score(t[0].slug)}점</b></span></a>`; }).join('')}</div>${AD}</div>`,
  }));
  urls.push({ loc: `${SITE.domain}/ranking/`, pri: '0.8', freq: 'weekly' });

  // ══ 상품 상세 ══
  for (const p of PINDA_PRODUCTS) {
    const c = catOfProduct(p);
    const list = prodsOf(c);
    const ranked = byScore(list);
    const sRank = ranked.findIndex((x) => x.slug === p.slug) + 1;
    const sc = score(p.slug);
    const r = PINDA_REVIEWS[p.slug];
    const specs = PINDA_SPECS[p.slug] || [];
    const stars = r?.stars ? Object.entries(r.stars).map(([k, v]) => `<div class="sb"><span class="sb-l">${k}</span><span class="sb-t"><i style="width:${v}%"></i></span><span class="sb-v">${v}%</span></div>`).join('') : '';
    const others = list.filter((x) => x.slug !== p.slug);
    const guides = c._posts.slice(0, 4);
    const body = `<div class="wrap wide pd">
<nav class="bc"><a href="/category/">카테고리</a> › <a href="/category/${c.id}/">${esc(c.name)}</a></nav>
<section class="pdtop"><div class="pdimg"><img src="${img(p)}" alt="${esc(p.name)}" width="420" height="420" fetchpriority="high"></div>
<div class="pdinfo"><span class="pcbr">${esc(p.brand)}</span><h1>${esc(p.name)}</h1><p class="pdp">${exactPrice(p)}${p.verifiedAt === PRICE_VERIFIED_AT ? ' <small>(2026-12-14 확인)</small>' : ''}</p><p class="pds">★ ${p.rating} · 구매후기 ${fmt(p.reviewCount)}개</p>
<div class="pdrank"><a href="/category/${c.id}/ranking/"><small>${esc(c.name)} 만족도</small><b>${sRank}위</b><span>${sc}점</span></a><a href="/category/${c.id}/ranking/#sales"><small>판매량</small><b>${p.rank}위</b><span>상위 ${list.length}개 중</span></a></div>
<a class="buy big" href="${p.coupangUrl}" target="_blank" rel="${REL}">쿠팡에서 현재 가격·후기 보기 →</a>${AD}</div></section>
<section class="hsec">${secH('주요 스펙')}<div class="spec">${specs.slice(0, 6).map((s) => `<div><small>${esc(s[0])}</small><b>${esc(s[1])}</b></div>`).join('')}</div>${specs.length > 6 ? `<details class="spall"><summary>전체 스펙 보기</summary><table>${specs.map((s) => `<tr><th>${esc(s[0])}</th><td>${esc(s[1])}</td></tr>`).join('')}</table></details>` : ''}<p class="shs">가전핀다 상품 화면 표기 기준 (${VERIFIED} 확인). 구매 전 판매 페이지의 최신 사양을 확인하세요.</p></section>
<section class="hsec">${secH('종합점수')}<div class="score"><div class="sbig"><b>${sc}</b><span>/ 100</span><small>${esc(c.name)} ${list.length}개 중 ${sRank}위</small></div><div class="sdist"><p class="sdt">별점 분포</p>${stars}</div></div>
<h3 class="h3s">항목별 구매자 응답</h3>${scoreBars(p.slug, 6)}<p class="shs">각 항목에서 가장 많이 고른 응답과 그 비율입니다. 점수는 별점 분포(최고 100·좋음 75·보통 50·별로 25·나쁨 0)만으로 계산합니다.</p></section>
${p.pros?.length ? `<section class="hsec">${secH('구매후기에서 반복되는 이야기')}<div class="pcx"><div><b>좋다는 이야기</b><ul>${p.pros.slice(0, 4).map((x) => `<li>${esc(x.replace(/(\d{1,3}(?:,\d{3})+)원/g, (m, n) => priceBand(Number(n.replace(/,/g, '')))))}</li>`).join('')}</ul></div><div><b>아쉽다는 이야기</b><ul>${(p.cons || []).slice(0, 3).map((x) => `<li>${esc(x.replace(/(\d{1,3}(?:,\d{3})+)원/g, (m, n) => priceBand(Number(n.replace(/,/g, '')))))}</li>`).join('')}</ul></div></div></section>` : ''}
<section class="hsec">${quotes(p.slug, { max: 4 })}${moreQuotes(p.slug)}</section>
<section class="hsec">${secH('구매 정보')}<div class="buyinfo"><img src="${img(p)}" alt="" width="64" height="64"><div><b>쿠팡</b><span>${exactPrice(p)} · 가격은 수시로 바뀝니다</span></div><a class="buy" href="${p.coupangUrl}" target="_blank" rel="${REL}">쿠팡에서 가격 확인</a></div><p class="shs">더 자세한 후기 분석은 <a href="${PINDA}/review/${p.slug}" target="_blank" rel="noopener">가전핀다 후기 분석</a>에서 볼 수 있습니다.</p></section>
${others.length ? `<section class="hsec">${secH(`같이 비교한 ${pname(c)}`, `/category/${c.id}/pick/`)}<div class="pcrow">${others.map((x) => pcard(x)).join('')}</div></section>` : ''}
${howtoProduct(p, c)}
${guides.length ? `<section class="hsec">${secH('관련 구매가이드', `/category/${c.id}/guide/`)}<div class="glist">${guides.map((g) => postCard(g, kindOf(g) === 'buy' ? '구매가이드' : '가전백과')).join('')}</div></section>` : ''}
</div>`;
    write(`product/${p.slug}/index.html`, page({
      title: `${p.name} 후기·장단점, 만족도 ${sc}점 | ${SITE.name}`,
      description: `${p.brand} ${KW(c).head} ${p.model} 후기 ${fmt(p.reviewCount)}개 분석: 만족도 ${sc}점, 판매량 ${p.rank}위. 장단점, 주요 스펙, 이런 분께 맞는지와 구매자 원문 후기.`,
      canonical: `${SITE.domain}/product/${p.slug}/`, tab: 'store', body, image: img(p),
      ld: { '@context': 'https://schema.org', '@type': 'Product', name: p.name, brand: { '@type': 'Brand', name: p.brand }, model: p.model, image: img(p), category: c.name },
    }));
    urls.push({ loc: `${SITE.domain}/product/${p.slug}/`, pri: '0.7', freq: 'monthly' });
  }

  // ══ 구매가이드 / 가전백과 ══
  const contentsPage = (kind) => {
    const list = kind === 'buy' ? buyPosts : wikiPosts;
    const groupName = (key) => (NS_GROUPS.find((g) => g.key === key) || {}).name || '기타';
    const items = list.map((p) => ({
      href: `/guide/${p.slug}/`, image: thumbForPost(p), title: p.title, subtitle: p.summary,
      tab: groupOfPost(p) || 'etc', tabLabel: groupName(groupOfPost(p)),
    }));
    return `<div class="wrap wide"><nav class="toptabs"><a href="/contents/guide/"${kind === 'buy' ? ' class="on"' : ''}>구매가이드</a><a href="/contents/encyclopedia/"${kind === 'wiki' ? ' class="on"' : ''}>가전백과</a><a href="/guide/">전체 글</a></nav>
<h1 class="ph">${kind === 'buy' ? '구매가이드' : '가전백과'}</h1><p class="shs">${kind === 'buy' ? '판매량 상위 제품의 구매후기와 공개 사양으로 고르는 기준을 정리한 글' : '관리·청소·전기요금·안전 점검처럼 쓰면서 생기는 문제를 공식 자료로 정리한 글'} ${list.length}편</p>${guideSection({ items, uid: 'contents', heading: kind === 'buy' ? '카테고리별 구매가이드' : '카테고리별 가전백과', moreHref: '', withCss: true })}</div>`;
  };
  write('contents/guide/index.html', page({ title: `구매가이드 | ${SITE.name}`, description: '가습기·전기장판·로봇청소기 등 판매량 상위 가전을 구매후기와 공개 사양으로 고르는 구매가이드 모음.', canonical: `${SITE.domain}/contents/guide/`, tab: 'guide', body: contentsPage('buy') }));
  write('contents/encyclopedia/index.html', page({ title: `가전백과 | ${SITE.name}`, description: '가전 관리·청소·전기요금·수명과 안전 점검을 제조사 설명서와 공공기관 자료로 정리한 가전백과.', canonical: `${SITE.domain}/contents/encyclopedia/`, tab: 'guide', body: contentsPage('wiki') }));
  urls.push({ loc: `${SITE.domain}/contents/guide/`, pri: '0.8', freq: 'weekly' }, { loc: `${SITE.domain}/contents/encyclopedia/`, pri: '0.7', freq: 'weekly' });

  // ══ 스토어 ══
  const storePanes = NS_GROUPS.map((g) => {
    const cats = (g.key === 'popular' ? PCATS : g.ids.map((id) => NS_CATS[id]));
    const pinda = cats.filter((c) => c.pinda).flatMap((c) => prodsOf(c));
    const cp = g.key === 'popular' ? [] : cats.filter((c) => !c.pinda).flatMap((c) => c.store.slice(0, 2));
    return `<div data-gp="st" data-g="${g.key}">${pinda.length ? `<div class="pgrid">${pinda.map((p) => pcard(p)).join('')}</div>` : ''}${cp.length ? `${secH('쿠팡 인기 상품', '', `구매후기 분석 전 상품 (${NS_FETCHED} 조회)`)}<div class="pgrid">${cp.map(storeCard).join('')}</div>` : ''}</div>`;
  }).join('');
  write('store/index.html', page({
    title: `스토어, 판매량 상위 가전 모아보기 | ${SITE.name}`, description: '구매후기 만족도 점수와 함께 판매량 상위 가전을 사진으로 모았습니다.',
    canonical: `${SITE.domain}/store/`, tab: 'store',
    body: `<div class="wrap wide"><h1 class="ph">스토어</h1>${groupTabs('st')}${AD}${storePanes}</div>`,
  }));
  urls.push({ loc: `${SITE.domain}/store/`, pri: '0.7', freq: 'weekly' });

  // ══ 검색 ══
  const idx = [
    ...CATS.map((c) => ({ t: c.name, u: `/category/${c.id}/`, k: '카테고리', i: thumbOf(c) })),
    ...PINDA_PRODUCTS.map((p) => ({ t: p.name, u: `/product/${p.slug}/`, k: '상품', i: img(p) })),
    ...publicPosts.map((p) => ({ t: p.title, u: `/guide/${p.slug}/`, k: kindOf(p) === 'buy' ? '구매가이드' : '가전백과', s: p.keywords.join(' '), i: thumbForPost(p) })),
  ];
  write('search-index.json', JSON.stringify(idx));
  write('search/index.html', page({
    title: `검색 | ${SITE.name}`, description: '가전비교연구소 카테고리·상품·글 검색', canonical: `${SITE.domain}/search/`, noindex: true, tab: '',
    body: `<div class="wrap wide"><h1 class="ph" id="sq">검색</h1><div id="sr" class="sres"></div></div>
<script>(function(){var q=(new URLSearchParams(location.search).get('q')||'').trim();var inp=document.querySelector('.sch input');if(inp)inp.value=q;if(!q){document.getElementById('sr').innerHTML='<p class="empty">찾는 가전 이름을 입력해 보세요. 예: 가습기, 전기장판, 로봇청소기</p>';return}document.getElementById('sq').textContent='‘'+q+'’ 검색 결과';fetch('/search-index.json').then(function(r){return r.json()}).then(function(d){var w=q.toLowerCase().split(/\\s+/);var hit=d.filter(function(x){var s=(x.t+' '+(x.s||'')).toLowerCase();return w.every(function(k){return s.indexOf(k)>=0})});var g={};hit.forEach(function(x){(g[x.k]=g[x.k]||[]).push(x)});var e=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};var h='';['카테고리','상품','구매가이드','가전백과'].forEach(function(k){if(!g[k])return;h+='<h2 class="gh">'+k+' '+g[k].length+'</h2><div class="slist">'+g[k].slice(0,30).map(function(x){return '<a href="'+x.u+'">'+(x.i?'<img src="'+e(x.i)+'" alt="" width="48" height="48" loading="lazy">':'')+'<span>'+e(x.t)+'</span></a>'}).join('')+'</div>'});document.getElementById('sr').innerHTML=h||'<p class="empty">검색 결과가 없습니다. 다른 단어로 찾아보세요.</p>'})})()</script>`,
  }));

  return urls;
}

