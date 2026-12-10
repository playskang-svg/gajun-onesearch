// 2026-12-10 일회성: 네이버 클릭 상위 글에 쿠팡 파트너스(psa1226, AF8819972) 버튼 2개(상단·결론 앞) 삽입
import fs from 'node:fs';
const L = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const M = [
  ['electric-heater-types-guide', 'heater', '난방기 종류를 정했다면 소비전력(W)과 과열 차단 기능부터 제품 상세에서 확인해 보세요.', 'PTC 온풍기 소비전력·가격 확인하기'],
  ['cordless-vacuum-battery', 'vbat', '배터리를 바꿔도 흡입력이 안 돌아온다면 본체 교체 비용과 비교해 볼 때입니다.', '무선 스틱청소기 가격 확인하기'],
  ['home-projector-guide', 'proj', '입문형 빔프로젝터는 밝기(안시)와 해상도 표기가 제각각이니 상세 사양을 이 글 기준표와 맞춰 보세요.', '가정용 빔프로젝터 사양·가격 확인하기'],
  ['commercial-fridge-at-home', 'bizfridge2', '업소용 쇼케이스를 집에 둘 계획이라면 소비전력과 설치 배송 조건을 먼저 확인하세요.', '업소용 음료 쇼케이스 가격 확인하기'],
  ['washer-freeze-prevention-guide', 'freeze', '베란다 수도관이 자주 언다면 과열방지 센서가 있는 동파방지 열선을 미리 감아 두는 방법도 있습니다.', '동파방지 열선 가격 확인하기'],
  ['air-styler-electricity-cost', 'styler2', '전기요금까지 계산해 보고 들일지 정했다면, 벌 수와 코스 구성을 제품 상세에서 비교해 보세요.', 'LG 스타일러 5벌 가격 확인하기'],
  ['air-styler-guide', 'styler2', '의류관리기를 고를 때는 한 번에 넣는 벌 수와 설치 공간(폭·깊이)을 먼저 재 보세요.', 'LG 스타일러 5벌 가격 확인하기'],
  ['humidifier-hygiene', 'humclean', '가습기 물때(흰 석회)는 구연산을 물에 녹여 불린 뒤 헹구면 잘 빠집니다.', '세척용 구연산 가격 확인하기'],
  ['dehumidifier-vs-aircon', 'dehum', '제습기를 따로 들이기로 했다면 하루 제습량(L)과 소비전력을 같이 보세요.', '12L 제습기 가격 확인하기'],
  ['dehumidifier-air-purifier-combo', 'dehum', '제습과 공기청정을 따로 쓰기로 했다면 제습기는 하루 제습량부터 보세요.', '12L 제습기 가격 확인하기'],
  ['low-noise-dehumidifier', 'dehum', '소음 수치는 제품 상세의 dB 표기와 측정 모드를 함께 확인하세요.', '12L 제습기 가격 확인하기'],
  ['energy-grade1-dehumidifier', 'dehum', '등급과 함께 하루 제습량·소비전력을 같은 표에서 비교해 보세요.', '12L 제습기 가격 확인하기'],
  ['rechargeable-hand-warmer-guide', 'warmer', '이 글의 기준(표면온도, KC 인증번호)을 제품 상세에서 그대로 확인해 보세요.', '충전식 손난로 가격·인증 확인하기'],
  ['humidifier-newborn-safety', 'heathum', '가열식은 물을 끓여 내보내므로 화상 방지 구조와 인증 표시를 꼭 확인하세요.', '가열식 가습기 가격 확인하기'],
  ['monitor-refresh-rate', 'mon', '144Hz를 제대로 쓰려면 그래픽카드 출력과 케이블 규격도 함께 맞춰야 합니다.', '144Hz 모니터 가격 확인하기'],
  ['heating-mat-compare', 'mat', '온수매트는 크기(싱글·더블)와 보일러 소비전력을 먼저 비교하세요.', '온수매트 더블 가격 확인하기'],
  ['obang-heater-electricity-cost', 'obang', '오방난로는 면별 소비전력과 넘어짐 차단 기능을 상세 사양에서 확인하세요.', '오방향 전기난로 가격 확인하기'],
];
const btn = (url, alt) => `<p style="text-align:center;margin:18px 0"><a href="${url}" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 ${alt}" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>`;
const files = fs.readdirSync('content').filter(f => /^posts.*\.mjs$/.test(f)).map(f => 'content/' + f);
let done = 0;
for (const [slug, key, lead, alt] of M) {
  const url = L[key]?.short_link; if (!url) { console.log('no link', slug); continue; }
  const file = files.find(f => fs.readFileSync(f, 'utf8').includes(`slug: '${slug}'`));
  if (!file) { console.log('no file', slug); continue; }
  let src = fs.readFileSync(file, 'utf8');
  const start = src.indexOf(`slug: '${slug}'`);
  const bStart = src.indexOf('body: `', start) + 7;
  const bEnd = src.indexOf('`', bStart);
  let body = src.slice(bStart, bEnd);
  if (body.includes(url)) { console.log('already', slug); continue; }
  const block = `\n<p class="aff-lead" style="margin:18px 0 4px;text-align:center">${lead}</p>\n${btn(url, alt)}\n`;
  // 상단: 첫 <h2> 앞(도입·요약 뒤 = 상단 20% 안)
  const h1 = body.indexOf('<h2');
  // 결론 앞: 마지막 '정리/결론/요약/마무리/FAQ/자주' h2, 없으면 마지막 h2
  const hs = [...body.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)];
  let last = hs.filter(m => /정리|결론|요약|마무리|한눈에|체크리스트|자주|FAQ/.test(m[1])).pop() || hs[hs.length - 1];
  if (h1 < 0 || !last) { console.log('no h2', slug); continue; }
  let lastIdx = last.index;
  if (lastIdx === h1) lastIdx = -1;
  if (lastIdx > 0) body = body.slice(0, lastIdx) + block + body.slice(lastIdx);
  body = body.slice(0, h1) + block + body.slice(h1);
  src = src.slice(0, bStart) + body + src.slice(bEnd);
  fs.writeFileSync(file, src);
  done++; console.log('ok', slug, file, lastIdx > 0 ? '2 buttons' : '1 button');
}
console.log('done', done);
