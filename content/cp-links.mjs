// 쿠팡 파트너스(psa1226, AF8819972) 웹 발급 링크. 글 본문에서 ${cp('글-slug', 0)} 처럼 쓴다.
// 데이터는 cp-links-data.mjs (2026-12-16 파트너스 웹 상품검색 → 링크 생성으로 발급).
// 가격은 발급 시점 값이라 화면에는 가격대만 보여 주고, 정확한 가격은 버튼에서 확인하게 한다.
import { CP_LINKS } from './cp-links-data.mjs';

const REL = 'nofollow sponsored noopener';
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function band(won) {
  if (!won) return '';
  if (won < 10000) return '1만 원 미만';
  if (won < 100000) return `${Math.floor(won / 10000)}만 원대`;
  return `${Math.floor(won / 100000) * 10}만 원대`;
}

function shortName(t) {
  return String(t || '').split(',')[0].replace(/\s+/g, ' ').trim().slice(0, 48);
}

/** 글 slug의 i번째 발급 상품 버튼. 상품명·가격대를 함께 보여 준다. 발급 데이터가 없으면 빈 문자열. */
export function cp(slug, i = 0, label) {
  const p = (CP_LINKS[slug] || [])[i];
  if (!p) return '';
  const name = shortName(p.title);
  const text = label || `${name} 가격·후기 보기`;
  const pb = band(p.price);
  return `<p class="buy-wrap"><span class="buy-note">쿠팡 판매 상품: ${esc(name)}${pb ? ` (확인 시점 ${pb})` : ''}</span><br><a class="buy" href="${p.url}" target="_blank" rel="${REL}">${esc(text)} <span aria-hidden="true">→</span></a></p>`;
}

export function cpCount(slug) {
  return (CP_LINKS[slug] || []).length;
}
