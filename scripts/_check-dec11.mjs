// 2026-12-11 리뷰형 글 배치 검사: node scripts/_check-dec11.mjs a   (a~h)
import fs from 'node:fs';
const b = process.argv[2];
if (!b) throw new Error('배치 문자(a~h)를 주세요');
const B = b.toUpperCase();
const plan = JSON.parse(fs.readFileSync('content/_plan-dec11.json', 'utf8')).filter((p) => p.batch === B);
const pm = await import(`../content/posts-dec11-${b}.mjs`);
const fm = await import(`../content/faqs-dec11-${b}.mjs`);
const posts = pm[`dec11${B}Posts`];
const faqs = fm[`faqsDec11${B}`];
if (!Array.isArray(posts)) throw new Error(`export dec11${B}Posts 없음`);
if (!faqs) throw new Error(`export faqsDec11${B} 없음`);
const planAll = JSON.parse(fs.readFileSync('content/_plan-dec11.json', 'utf8')).map((x) => x.slug);
const existing = (await import('../content/posts.mjs')).posts.map((p) => p.slug).filter((s) => !planAll.includes(s));
const text = (h) => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
let bad = 0;
const bodies = [];
for (const p of plan) {
  const post = posts.find((x) => x.slug === p.slug);
  const errs = [];
  if (!post) { console.log('MISSING', p.slug); bad++; continue; }
  if (existing.includes(post.slug)) errs.push('기존 slug와 중복');
  for (const k of ['slug', 'category', 'date', 'keywords', 'title', 'summary', 'body']) if (!post[k]) errs.push('필드 없음 ' + k);
  if (post.category !== p.cat) errs.push(`category ${post.category} != ${p.cat}`);
  if (post.date !== '2026.12.11') errs.push('date');
  const kw = p.kw.replace(/\s+/g, '');
  if (!post.title.replace(/\s+/g, '').includes(kw)) errs.push('제목에 키워드 없음');
  if (post.title.length > 60) errs.push('제목 60자 초과 ' + post.title.length);
  const t = text(post.body);
  if (t.length < 1800) errs.push('본문 짧음 ' + t.length);
  if (!post.body.includes('class="picks"')) errs.push('picks 블록 없음');
  const buys = (post.body.match(/class="buy"/g) || []).length;
  if (buys < 5) errs.push('구매 버튼 적음 ' + buys);
  if (!post.body.includes('gajun.pinda.kr/review/')) errs.push('가전핀다 리뷰 링크 없음');
  if (!/<h2>결론<\/h2>/.test(post.body)) errs.push('결론 h2 없음');
  if (!/<h2>출처<\/h2>/.test(post.body)) errs.push('출처 h2 없음');
  if (/—/.test(post.title + post.body)) errs.push('em dash 사용');
  // 구매자 원문 인용(blockquote.rq)은 출처를 밝힌 남의 말이므로 체험담 검사에서 뺀다
  if (/써\s?보니|써\s?봤|사용해\s?보니|직접\s?써/.test(post.body.replace(/<blockquote class="rq[\s\S]*?<\/blockquote>/g, '').replace(/<[^>]+>/g, ' '))) errs.push('체험담 표현');
  const internal = [...post.body.matchAll(/href="\/guide\/([a-z0-9-]+)\/"/g)].map((m) => m[1]);
  const allPlan = JSON.parse(fs.readFileSync('content/_plan-dec11.json', 'utf8')).map((x) => x.slug);
  for (const s of internal) if (!existing.includes(s) && !allPlan.includes(s)) errs.push('없는 내부링크 ' + s);
  if (internal.length < 2) errs.push('내부링크 2개 미만');
  const fq = faqs[post.slug];
  if (!Array.isArray(fq) || fq.length < 3) errs.push('FAQ 3개 미만');
  // 중복 검사는 헬퍼가 만든 공통 블록(카드 묶음·버튼·TOP3 표)을 빼고 직접 쓴 문장만 본다
  const own = text(post.body.replace(/<section class="picks"[\s\S]*?<\/section>/g, '').replace(/<p class="buy-wrap">[\s\S]*?<\/p>/g, '').replace(/<div class="tscroll"><table><tr><th>제품<\/th><th>가격대<\/th>[\s\S]*?<\/table><\/div>/g, '').replace(/<div class="pick[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/g, '').replace(/<div class="rqs[\s\S]*?<\/blockquote><\/div>/g, ''));
  if (own.length < 1300) errs.push('직접 쓴 본문 짧음 ' + own.length);
  if (own.length > 2300) errs.push('직접 쓴 본문 김(2,300자 이하로 줄일 것) ' + own.length);
  if (/<p>[^<]{260,}<\/p>/.test(post.body)) errs.push('260자 넘는 문단');
  bodies.push([post.slug, own]);
  console.log(errs.length ? 'FAIL' : 'ok  ', post.slug, '|', t.length + '자', '| 버튼', buys, '|', post.title, errs.length ? '\n     → ' + errs.join(', ') : '');
  if (errs.length) bad++;
}
// 같은 배치 안 문장 중복(30자 이상 같은 문장) 검사
const seen = new Map();
for (const [slug, t] of bodies) for (const s of t.split(/(?<=[.?!다요])\s/)) if (s.length >= 40) { if (seen.has(s) && seen.get(s) !== slug) { console.log('DUP 문장', slug, '<>', seen.get(slug) || seen.get(s), s.slice(0, 50)); bad++; } else seen.set(s, slug); }
const extra = posts.filter((x) => !plan.find((p) => p.slug === x.slug)).map((x) => x.slug);
if (extra.length) { console.log('계획에 없는 글', extra); bad++; }
console.log(bad ? `\n문제 ${bad}건` : '\n전부 통과');
process.exit(bad ? 1 : 0);
