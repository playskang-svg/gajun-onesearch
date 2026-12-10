// 2026-12-10 일회성: 네이버 노출 많고 CTR 낮은 글 제목·요약 앞부분 보강 (본문 내용 범위 안에서)
import fs from 'node:fs';
const T = {
  'rechargeable-hand-warmer-guide': '충전식 손난로 고를 때, 몇 도까지 오르고 몇 시간 가는지 먼저 봐야 하는 이유',
  'air-styler-guide': '의류관리기(스타일러), 세탁기 대신 쓸 수 있을까? 소비자원 시험으로 본 효과와 한계',
  'energy-grade': '에너지효율 1등급 가전, 비싸게 사도 전기요금으로 돌려받을 수 있을까?',
  'humidifier-hygiene': '가습기 안 씻고 틀어도 될까? 매일 청소해야 하는 이유와 세척 순서',
  'aircon-clean-cost': '에어컨 청소 비용, 견적이 업체마다 다른 이유와 비교할 항목',
  'humidifier-newborn-safety': '신생아 가습기, 가열식·초음파 중 무엇이 안전할까? 브랜드보다 먼저 볼 인증 기준',
};
const files = fs.readdirSync('content').filter(f => /^posts.*\.mjs$/.test(f)).map(f => 'content/' + f);
for (const [slug, t] of Object.entries(T)) {
  const file = files.find(f => fs.readFileSync(f, 'utf8').includes(`slug: '${slug}'`));
  let src = fs.readFileSync(file, 'utf8');
  const s = src.indexOf(`slug: '${slug}'`);
  const ti = src.indexOf('title:', s);
  const te = src.indexOf('\n', ti);
  const old = src.slice(ti, te);
  src = src.slice(0, ti) + `title: ${JSON.stringify(t).replace(/^"|"$/g, "'")},` + src.slice(te);
  fs.writeFileSync(file, src);
  console.log(slug, '|', old.trim(), '=>', t);
}
