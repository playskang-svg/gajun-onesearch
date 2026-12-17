import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, CATEGORIES } from '../content/site.mjs';
import { posts } from '../content/posts.mjs';
import { pages } from '../content/pages.mjs';
import { figures } from '../content/figures-map.mjs';
import { faqs } from '../content/faqs.mjs';
import { REDIRECTS, isPublicPost } from '../content/publication.mjs';
import { renderPost, renderList, renderPage, renderHome, postModIso } from './template.mjs';
import { toolsContent } from './tools-page.mjs';
import { withPinda, visualize } from '../content/pinda-map.mjs';
import { buildNs } from './ns-site.mjs';
import { addPhotos } from '../content/post-photos.mjs';
import { PINDA_PRODUCTS } from '../content/pinda-products.mjs';
import { expandCoupangCards } from './article-sections.mjs';
import { POPULAR_SLUGS } from '../content/popular.mjs';
// 글 전용 생성 이미지(hero·mid). 파일이 실제로 있는 항목만 쓴다.
const POST_IMAGES = (() => {
  const p = resolve(dirname(fileURLToPath(import.meta.url)), '../content/post-images.json');
  if (!existsSync(p)) return {};
  const pub = resolve(dirname(fileURLToPath(import.meta.url)), '../public');
  const raw = JSON.parse(readFileSync(p, 'utf8'));
  const out = {};
  for (const [slug, v] of Object.entries(raw)) {
    const ok = (u) => u && existsSync(pub + u);
    const img = {};
    if (ok(v.hero)) { img.hero = v.hero; img.heroAlt = v.heroAlt || ''; }
    if (ok(v.mid)) { img.mid = v.mid; img.midAlt = v.midAlt || ''; }
    if (img.hero || img.mid) out[slug] = img;
  }
  return out;
})();

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(ROOT, 'dist');

// 상품 썸네일의 빈 alt 를 상품명으로 채운다 (이미지 검색·접근성 — SEO 체크리스트 alt 항목)
const ALT_BY_IMAGE = new Map(PINDA_PRODUCTS.map((p) => [p.image, p.name]));
const fillProductAlt = (html) =>
  html.replace(/<img\b([^>]*?)src="https:\/\/gajun\.pinda\.kr(\/products\/[^"]+)"([^>]*?)alt=""/g, (m, a, img, b) =>
    ALT_BY_IMAGE.has(img) ? `<img${a}src="https://gajun.pinda.kr${img}"${b}alt="${ALT_BY_IMAGE.get(img).replace(/"/g, '&quot;')}"` : m
  ).replace(/<img\b([^>]*?)src="(https:\/\/ads-partners\.coupang\.com\/[^"]+)"([^>]*?)alt=""/g, '<img$1src="$2"$3alt="쿠팡에서 상품 보기 (제휴 링크)"');

function write(relPath, html) {
  const full = resolve(OUT, relPath);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, /\.html$/.test(relPath) ? fillProductAlt(html) : html, 'utf8');
}

// 애드센스·검색 품질 게이트: 짧은 초고를 지우지는 않되, 독자 판단에 필요한
// 근거·비교·실행 순서를 보강하기 전까지 목록·사이트맵에서 제외하고 noindex 처리한다.
const redirected = (p) => Boolean(REDIRECTS[`/guide/${p.slug}/`]);
const publicPosts = posts.filter(isPublicPost);
const heldPosts = posts.filter((p) => !isPublicPost(p) && !redirected(p));

/** 보강 대기(noindex) 글로 가는 본문 내부 링크는 글자만 남기고 링크를 제거한다 (보강 후 index 전환되면 자동으로 링크 복원) */
const heldSlugs = new Set(heldPosts.map((p) => p.slug));
const unlinkHeld = (html) =>
  html.replace(/<a href="\/guide\/([a-z0-9-]+)\/?"[^>]*>([\s\S]*?)<\/a>/g, (m, slug, text) => (heldSlugs.has(slug) ? text : m));

/** 같은 카테고리 우선, 부족하면 다른 공개 글로 채운다.
 * 시작 위치를 글 slug 기준으로 돌려, 앞쪽 글만 내부링크를 몰아받지 않고
 * 오래된 글까지 관련 글 링크가 닿게 한다(결정적 회전이라 빌드마다 동일). */
function relatedFor(post) {
  const rotate = (list, seed) => {
    if (list.length < 2) return list;
    let h = 0;
    for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const at = h % list.length;
    return [...list.slice(at), ...list.slice(0, at)];
  };
  const same = publicPosts.filter((p) => p.category === post.category && p.slug !== post.slug);
  const other = publicPosts.filter((p) => p.category !== post.category);
  return [...rotate(same, post.slug).slice(0, 6), ...rotate(other, post.slug + ':other')].slice(0, 10);
}

// ── 글 상세 (REDIRECTS 에 있는 옛 주소는 새 글로 보내는 stub 만 쓴다)
for (const [from, to] of Object.entries(REDIRECTS)) {
  write(
    `${from.replace(/^\//, '')}index.html`,
    `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="robots" content="noindex"><link rel="canonical" href="${SITE.domain}${to}"><meta http-equiv="refresh" content="0;url=${to}"><title>이동 중</title></head><body><a href="${to}">새 주소로 이동</a></body></html>`
  );
}
write('_redirects', Object.entries(REDIRECTS).map(([from, to]) => `${from} ${to} 301`).join('\n') + '\n');

const publicSlugSet = new Set(publicPosts.map((p) => p.slug));
const bySlug = new Map(publicPosts.map((p) => [p.slug, p]));
const popularPosts = POPULAR_SLUGS.map((s) => bySlug.get(s)).filter(Boolean);
/** 같은 카테고리 안에서 날짜순으로 이전 글·다음 글을 고른다 (공개 글만). */
const catOrder = new Map();
for (const p of [...publicPosts].sort((a, b) => a.date.localeCompare(b.date) || a.slug.localeCompare(b.slug))) {
  if (!catOrder.has(p.category)) catOrder.set(p.category, []);
  catOrder.get(p.category).push(p);
}
function neighbors(post) {
  const list = catOrder.get(post.category) || [];
  const i = list.indexOf(post);
  if (i < 0 || list.length < 2) return {};
  return { prev: list[(i - 1 + list.length) % list.length], next: list[(i + 1) % list.length] };
}
/** 관련 글 상자와 겹치지 않는 인기 글 최대 4편 */
function popularFor(post, related) {
  const skip = new Set([post.slug, ...related.map((p) => p.slug)]);
  return popularPosts.filter((p) => !skip.has(p.slug)).slice(0, 4);
}
for (const post of posts.filter((p) => !redirected(p))) {
  const fig = figures[post.slug] ? figures[post.slug]() : '';
  const noindex = !publicPosts.includes(post);
  const rel = relatedFor(post);
  write(
    `guide/${post.slug}/index.html`,
    unlinkHeld(renderPost(addPhotos(visualize(withPinda({ ...post, ...(POST_IMAGES[post.slug] ? { images: POST_IMAGES[post.slug] } : {}), body: expandCoupangCards(post.body) }, publicSlugSet))), rel, fig, faqs[post.slug]?.length ? faqs[post.slug] : post.faq ?? [], { noindex, ...(noindex ? {} : neighbors(post)), popular: noindex ? [] : popularFor(post, rel) }))
  );
}

// ── 허브
const groups = CATEGORIES.map((c) => ({
  name: c.name,
  desc: c.desc,
  posts: publicPosts.filter((p) => p.category === c.id),
})).filter((g) => g.posts.length);

write(
  'guide/index.html',
  renderList({
    title: `가전 상식 | ${SITE.name}`,
    description:
      '세탁기·에어컨·냉장고 관리부터 수명, 전기요금까지. 실제로 쓰면서 부딪히는 문제를 기준과 함께 정리했습니다.',
    canonical: `${SITE.domain}/guide/`,
    heading: '가전 상식',
    intro:
      '가전은 사고 나서가 더 깁니다. 냄새가 나고, 물이 떨어지고, 전기요금이 오를 때 무엇부터 봐야 하는지 정리했습니다. 직접 할 수 있는 것과 전문가에게 맡길 것을 구분해 적었습니다.',
    groups,
    activeCat: 'hub',
  })
);

// ── 카테고리별
for (const c of CATEGORIES) {
  const list = publicPosts.filter((p) => p.category === c.id);
  if (!list.length) continue;
  write(
    `guide/category/${c.id}/index.html`,
    renderList({
      title: `${c.name} 관리와 정보 | ${SITE.name}`,
      description: `${c.name} — ${c.desc}. 원인 진단부터 관리 주기까지 정리했습니다.`,
      canonical: `${SITE.domain}/guide/category/${c.id}/`,
      heading: c.name,
      intro: c.intro,
      groups: [{ name: `${c.name} 글 ${list.length}편`, desc: c.desc, posts: list }],
      activeCat: c.id,
    })
  );
}

// ── 정책·소개 페이지
for (const p of pages) {
  write(`guide/${p.slug}/index.html`, renderPage(p));
}

// ── 비용 비교 도구 (/compare/)
write(
  'compare/index.html',
  renderPage({
    title: '가전 사용 비용 비교 계산기',
    description: '두 제품의 구매가·설치비·월 전력량·소모품 비용을 넣어 사용 기간 전체 비용과 차액 회수 시점을 계산합니다. 입력값은 저장하지 않습니다.',
    heading: '가전 사용 비용 비교',
    html: toolsContent,
    path: '/compare/',
  })
);

// ── 홈(/): vite 가 만든 SPA 는 /finder/ (noindex) 로 옮기고, / 는 서버에서 완성된 HTML 로 낸다.
//    애드센스가 "제휴 링크 위주의 얇은 메인"으로 거절한 원인을 바로잡는 핵심 단계.
const spaPath = resolve(OUT, 'index.html');
if (existsSync(spaPath)) {
  const spa = readFileSync(spaPath, 'utf8')
    .replace(/<link rel="canonical" href="[^"]*" \/>/, '<link rel="canonical" href="https://gajun.kr/finder/" />')
    .replace('<meta name="twitter:card"', '<meta name="robots" content="noindex, follow" />\n    <meta name="twitter:card"');
  if (!/noindex/.test(spa)) throw new Error('finder: noindex 삽입 실패 — index.html 구조가 바뀌었는지 확인');
  write('finder/index.html', spa);
}
// 노써치식 홈·카테고리·허브 6탭·상품 상세·구매가이드·스토어 (홈 '/' 포함)
const nsUrls = buildNs({ write, publicPosts });

// ── sitemap.xml (앱 홈 + 허브 + 카테고리 + 글 + 정책)
const today = new Date().toISOString().slice(0, 10);
const latestMod = (list) => list.map((p) => postModIso(p)).sort().at(-1);
const urls = [
  { loc: `${SITE.domain}/`, pri: '1.0', freq: 'weekly', mod: latestMod(publicPosts) },
  { loc: `${SITE.domain}/guide/`, pri: '0.9', freq: 'weekly', mod: latestMod(publicPosts) },
  { loc: `${SITE.domain}/compare/`, pri: '0.6', freq: 'yearly' },
  ...CATEGORIES.filter((c) => publicPosts.some((p) => p.category === c.id)).map((c) => ({
    loc: `${SITE.domain}/guide/category/${c.id}/`,
    pri: '0.7',
    freq: 'weekly',
    mod: latestMod(publicPosts.filter((p) => p.category === c.id)),
  })),
  ...publicPosts.map((p) => ({ loc: `${SITE.domain}/guide/${p.slug}/`, pri: '0.8', freq: 'monthly', mod: postModIso(p) })),
  ...pages.map((p) => ({ loc: `${SITE.domain}/guide/${p.slug}/`, pri: '0.3', freq: 'yearly' })),
  ...nsUrls,
];

write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) =>
      `  <url><loc>${u.loc}</loc><lastmod>${u.mod || today}</lastmod><changefreq>${u.freq}</changefreq><priority>${u.pri}</priority></url>`
  )
  .join('\n')}
</urlset>
`
);

// ── rss.xml (글만, 최신순)
const rssItems = publicPosts
  .slice(0, 30)
  .map((p) => {
    const d = new Date(p.date.replace(/\./g, '-') + 'T09:00:00+09:00');
    return `    <item>
      <title>${p.title.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</title>
      <link>${SITE.domain}/guide/${p.slug}/</link>
      <guid isPermaLink="true">${SITE.domain}/guide/${p.slug}/</guid>
      <pubDate>${d.toUTCString()}</pubDate>
      <description>${p.summary.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</description>
    </item>`;
  })
  .join('\n');

write(
  'rss.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE.name}</title>
    <link>${SITE.domain}/</link>
    <atom:link href="${SITE.domain}/rss.xml" rel="self" type="application/rss+xml"/>
    <description>${SITE.description}</description>
    <language>ko</language>
    <lastBuildDate>${new Date((latestMod(publicPosts) || today) + 'T09:00:00+09:00').toUTCString()}</lastBuildDate>
${rssItems}
  </channel>
</rss>
`
);

// ── robots.txt
// 다음(Daum) 웹마스터도구 소유 확인: 사이트 등록 화면에서 받은 PIN 코드를 DAUM_WEBMASTER_PIN 에 넣으면
// robots.txt 첫 줄에 '#DaumWebMasterTool:PIN' 이 들어간다. 비워 두면 아무것도 쓰지 않는다.
const DAUM_WEBMASTER_PIN = '8b2470d97e0f8743c00734e4e038ee2069e0f9735b92b047c7eb1a0f3136fcf4:q1NETlRFWibVKaVco+1Bow==';
write(
  'robots.txt',
  `${DAUM_WEBMASTER_PIN ? `#DaumWebMasterTool:${DAUM_WEBMASTER_PIN}\n` : ''}User-agent: *
Allow: /

Sitemap: ${SITE.domain}/sitemap.xml
`
);

// ── ads.txt (Google AdSense crawler compliance)
write(
  'ads.txt',
  `google.com, pub-4030620718116834, DIRECT, f08c47fec0942fa0
`
);

console.log(
  `콘텐츠 생성 완료 — 공개 글 ${publicPosts.length}편, 보강 대기(noindex) ${heldPosts.length}편, 카테고리 ${groups.length}개, 정책 ${pages.length}개, sitemap ${urls.length} URL`
);
