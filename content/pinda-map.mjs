// 기존 글(유입 상위 글 포함)에 가전핀다 TOP3 구매 카드와 같은 제품군 구매 가이드 링크를 붙인다.
// 기존 글 파일을 고치지 않고 빌드할 때 본문 첫 h2 앞에 넣는다. (2026-12-11, GA4 28일 유입 페이지 기준)
import fs from 'node:fs';
import { picks, hero, strip, product } from './pinda-picks.mjs';

// slug → [가전핀다 카테고리, 강조 상품 slug]
export const PINDA_MAP = {
  'electric-heater-types-guide': ['heater', 'ttasuon-ptc-remote-heater-cyh-2300ptc'],
  'home-fan-heater-electricity-cost': ['heater', 'homeplanet-ptc-tower-heater-dq2133r'],
  'obang-heater-electricity-cost': ['heater', 'pochen-2-step-quartz-heater-lm-fh700'],
  'bathroom-heater-electricity-cost': ['heater', 'homeplanet-ptc-tower-heater-dq2133r'],
  'oil-radiator-electricity-cost': ['heater', 'ttasuon-ptc-remote-heater-cyh-2300ptc'],
  'cordless-vacuum-battery': ['cordless-vacuum', 'vivre-stormpower-stick-vacuum-v25000'],
  'vacuum-cleaner-power-consumption': ['cordless-vacuum', 'vivre-stormpower-stick-vacuum-v25000'],
  'handheld-vacuum-role': ['cordless-vacuum', 'dsgachumall-handy-vacuum-yq-669'],
  'cordless-car-vacuum-guide': ['cordless-vacuum', 'freelabel-car-vacuum-airgun-ls-3000'],
  'vacuum-spec-reading': ['cordless-vacuum', 'vivre-stormpower-stick-vacuum-v25000'],
  'vacuum-type-guide': ['robot-vacuum', 'lg-codezero-r5-r585wka'],
  'robot-vacuum-smell': ['robot-vacuum', 'roborock-qrevo-curv-2-flow-rre0bel'],
  'air-styler-electricity-cost': ['styler', 'lg-styler-objet-sc5mbr4es'],
  'air-styler-guide': ['styler', 'lg-styler-objet-sc5mbr4es'],
  'styler-sterilize-vs-standard-course': ['styler', 'lg-styler-objet-sc5mbr4es'],
  'humidifier-hygiene': ['humidifier', 'sungod-mini-dual-mist-humidifier-j8'],
  'humidifier-newborn-safety': ['humidifier', 'homeplanet-ultrasonic-humidifier-4l-h1001d11'],
  'humidifier-types-guide': ['humidifier', 'homeplanet-ultrasonic-humidifier-4l-h1001d11'],
  'mini-humidifier-guide': ['humidifier', 'sungod-mini-dual-mist-humidifier-j8'],
  'humidifier-humidity-placement': ['humidifier', 'dr-har-5l-dual-mist-humidifier'],
  'dehumidifier-vs-aircon': ['dehumidifier', 'winix-pposong-dehumidifier-12l-dxte120-mpk'],
  'dehumidifier-air-purifier-combo': ['dehumidifier', 'winix-pposong-dehumidifier-12l-dxte120-mpk'],
  'energy-grade1-dehumidifier': ['dehumidifier', 'lg-whisen-objet-dehumidifier-20l-dq205pega'],
  'low-noise-dehumidifier': ['dehumidifier', 'winix-pposong-dehumidifier-12l-dxte120-mpk'],
  'mini-dehumidifier-guide': ['dehumidifier', 'debbiehouse-peltier-mini-dehumidifier-db-dh7'],
  'winter-condensation-dehumidifier': ['dehumidifier', 'winix-pposong-dehumidifier-12l-dxte120-mpk'],
  'heating-mat-compare': ['electric-blanket', 'hanil-27-emf-safe-carbon-mat-washable'],
  'electric-blanket-electricity-cost': ['electric-blanket', 'hanil-carbon-electric-blanket-hl-d205'],
  'air-purifier-electricity-cost': ['air-purifier', 'lg-puricare-360-hit-as186hwwa'],
  'air-purifier-compatible-filter-guide': ['air-purifier', 'lg-puricare-360-hit-as186hwwa'],
  'dishwasher-capacity-guide': ['dishwasher', 'samsung-bespoke-countertop-dishwasher-dw30fb300cw0'],
  'lg-dishwasher-buying-guide': ['dishwasher', 'lg-dios-objet-builtin-dishwasher-12-due1bgle'],
  'no-drill-dishwasher-guide': ['dishwasher', 'samsung-bespoke-countertop-dishwasher-dw30fb300cw0'],
  'nespresso-vertuo-pop-plus-guide': ['coffee-machine', 'nespresso-vertuo-pop-plus-gcv6'],
  'winter-laundry-dryer-vs-indoor-drying': ['clothes-dryer', 'winix-inverter-compact-dryer-4kg-hs3e400'],
  'dryer-filter-clean': ['clothes-dryer', 'samsung-ai-dryer-21kg-dv21dg8200'],
  'dryer-lifespan': ['clothes-dryer', 'samsung-ai-dryer-21kg-dv21dg8200'],
};

let plan = [];
try {
  plan = JSON.parse(fs.readFileSync(new URL('./_plan-dec11.json', import.meta.url), 'utf8'));
} catch {
  plan = [];
}

/** 같은 가전핀다 카테고리의 새 구매 가이드 링크 (최대 4개) */
function guideLinks(cat, selfSlug, publicSlugs) {
  const list = plan.filter((p) => p.pcat === cat && p.slug !== selfSlug && publicSlugs.has(p.slug)).slice(0, 4);
  if (!list.length) return '';
  const lis = list.map((p) => `<li><a href="/guide/${p.slug}/">${p.kw} 구매 가이드</a></li>`).join('');
  return `<div class="box tip"><div class="bt">제품을 고르는 중이라면</div><ul style="margin:0">${lis}</ul></div>`;
}

/** 빌드 때 본문에 카드·링크를 넣은 사본을 돌려준다 */
export function withPinda(post, publicSlugs) {
  const m = PINDA_MAP[post.slug];
  if (!m || post.body.includes('class="picks"')) return post;
  const [cat, focus] = m;
  const block = `\n${picks(cat, { focus, focusBadge: '이 글과 맞는 제품' })}\n${guideLinks(cat, post.slug, publicSlugs)}\n`;
  const i = post.body.indexOf('<h2');
  const body = i < 0 ? post.body + block : post.body.slice(0, i) + block + post.body.slice(i);
  return { ...post, body };
}

/**
 * 노써치식 시각화: 글 맨 위 대표 상품 사진 + '리뷰 보러가기', 본문 소제목 아래 상품 띠(사진+버튼).
 * picks 블록이 있는 글에만 적용한다.
 */
export function visualize(post) {
  const s = post.body.indexOf('<section class="picks"');
  if (s < 0) return post;
  const e = post.body.indexOf('</section>', s) + 10;
  const slugs = [...new Set([...post.body.slice(s, e).matchAll(/gajun\.pinda\.kr\/review\/([a-z0-9-]+)/g)].map((x) => x[1]))];
  if (!slugs.length) return post;
  const before = post.body.slice(0, e);
  const parts = post.body.slice(e).split(/(?=<h2)/);
  const done = new Set();
  const out = parts.map((sec) => {
    if (done.size >= 3 || !sec.startsWith('<h2') || /결론|출처|자주 묻는/.test(sec.slice(0, 120))) return sec;
    const txt = sec.replace(/<[^>]+>/g, ' ');
    const hit = slugs.find((sl) => {
      if (done.has(sl)) return false;
      const p = product(sl);
      return (p.model && txt.includes(p.model)) || txt.includes(p.brand);
    });
    if (!hit) return sec;
    const i = sec.indexOf('</p>');
    if (i < 0) return sec;
    done.add(hit);
    return sec.slice(0, i + 4) + '\n' + strip(hit) + '\n' + sec.slice(i + 4);
  });
  return { ...post, hero: hero(slugs[0]), body: before + out.join('') };
}
