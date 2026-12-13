// 2026-11-13 작업지시 WO-261113-1858-34-gajun: LG식기세척기 · 초음파세척기 · 업소용식기세척기
// 2026-11-14 작업지시 WO-261114-1135-05-gajun: 식기세척기세제 · 무타공식기세척기
const fig = (src, alt, w = 1080, h = 608) =>
  `<figure class="fig" style="margin:18px 0"><img src="/img/${src}" alt="${alt}" width="${w}" height="${h}" style="max-width:100%;height:auto;border-radius:8px" loading="lazy"></figure>`;

export const dishwasherPosts = [
  {
    slug: 'lg-dishwasher-buying-guide',
    category: 'kitchen',
    date: '2026.11.13',
    keywords: ['LG식기세척기', '엘지식기세척기6인용', '무타공식기세척기', '프리스탠딩식기세척기', 'LG 식기세척기 빌트인'],
    title: 'LG 식기세척기 고르는 법, 12인용·14인용 차이와 설치 방식 3가지 (2026년 11월)',
    summary:
      'LG 식기세척기는 건조 방식(열풍+스팀·스팀·논스팀)과 설치 방식(빌트인 전용·프리스탠딩 겸용)으로 고릅니다. LG전자 공식 구매 가이드와 설치가이드로 12인용·14인용 차이, 걸레받이 높이, 6인용·무타공 대안을 정리했습니다.',
    body: `
${fig('lg-dishwasher-thumb.jpg', 'LG 식기세척기 고르는 법 12인용 14인용 설치 방식 썸네일', 1200, 630)}

<p><strong>LG 식기세척기는 "어떻게 말리느냐(건조 방식)"와 "어디에 넣느냐(설치 방식)" 두 가지로 고르면 됩니다.</strong><br>
LG전자 구매 가이드, 설치가이드, 제품 페이지를 2026년 11월 13일에 확인해 정리했습니다.</p>

<div class="box tip">
  <div class="bt">3줄 요약</div>
  <p style="margin:0">① 3~4인 가구는 14인용, 1~2인은 12인용부터 봅니다.<br>② 물기까지 말리고 싶으면 열풍+스팀(D*E6 계열), 실속형은 스팀(D*E5·D*E4)입니다.<br>③ 싱크대 걸레받이 높이(150mm/100mm)를 먼저 재고, 빌트인 전용인지 프리스탠딩 겸용인지 확인합니다.</p>
</div>

<h2>LG 식기세척기 라인업은 어떻게 나뉘나요?</h2>
<p>LG전자 구매 가이드 비교표입니다. 모델명의 *는 색상·세부 구성에 따라 바뀌는 자리입니다.</p>
<div class="tscroll">
<table>
  <tr><th>계열</th><th>용량</th><th>설치(걸레받이)</th><th>100℃ 트루스팀</th><th>열풍 건조</th><th>자동 문열림 건조</th></tr>
  <tr><td>열풍+스팀 D*E6**E</td><td>14인용</td><td>빌트인 10cm·15cm</td><td>O</td><td>O</td><td>O</td></tr>
  <tr><td>열풍+스팀 D*E6**L*E</td><td>14인용</td><td>빌트인 15cm</td><td>O</td><td>O</td><td>O</td></tr>
  <tr><td>스팀 D*E5**E</td><td>14인용</td><td>빌트인 15cm</td><td>O</td><td>X</td><td>O</td></tr>
  <tr><td>스팀 D*E4**E</td><td>12인용</td><td>빌트인 15cm</td><td>O</td><td>X</td><td>O</td></tr>
  <tr><td>논스팀 D*E1**LE</td><td>12인용</td><td>빌트인 15cm</td><td>X</td><td>X</td><td>O</td></tr>
  <tr><td>논스팀 DUB61TBE</td><td>12인용</td><td>빌트인 15cm</td><td>X</td><td>X</td><td>X</td></tr>
</table>
</div>
<p>토네이도 세척날개와 연수장치는 모두 같고, 차이는 <strong>스팀과 건조</strong>입니다. 트루스팀의 100℃는 발생기 내부 온도이고, 식기 온도는 더 낮을 수 있습니다.</p>
<p>예로 DUE6BGL1E(14인용 열풍+스팀)는 11월 13일 할인 전 2,080,000원, 할인가 1,560,000원이었습니다(혜택 별도, 수시 변동).</p>

${fig('lg-dishwasher-rack.jpg', '식기세척기 하단 바구니에 접시와 냄비가 가지런히 들어간 모습')}

<h2>12인용과 14인용, 우리 집은 어느 쪽인가요?</h2>
<p>LG전자는 14인용 DUE6BGE를 "3~5인 가구용"으로 표기합니다. 한국소비자원은 3~4인이면 12~14인용이 일반적이라고 설명했습니다.</p>
<ul>
  <li><strong>1~2인, 설거지가 하루 한 번</strong>: 12인용(또는 소형)</li>
  <li><strong>3~4인, 냄비까지 넣고 싶다</strong>: 14인용</li>
  <li><strong>5인 이상</strong>: 14인용을 기준으로 하루 두 번 돌릴지 계산</li>
</ul>
<p>용량별 1회 소비전력량은 <a href="/guide/dishwasher-capacity-guide/">식기세척기 6인용 vs 12인용 비교</a>에 정리했습니다.</p>

<h2>빌트인 전용과 프리스탠딩 겸용은 무엇이 다른가요?</h2>
<div class="tscroll">
<table>
  <tr><th>구분</th><th>설치 위치</th><th>확인할 것</th></tr>
  <tr><td>빌트인 전용(일반 걸레받이용)</td><td>싱크대 하부장</td><td>걸레받이 높이 150mm</td></tr>
  <tr><td>빌트인 전용(낮은 걸레받이용)</td><td>싱크대 하부장</td><td>걸레받이 100mm, 120mm 이하면 DEB 계열 권장</td></tr>
  <tr><td>프리스탠딩 겸용(DF로 시작)</td><td>싱크대 밖에 단독 또는 하부장</td><td>하부장에 넣으려면 걸레받이 절단 필요</td></tr>
  <tr><td>카운터탑</td><td>싱크대 상판 위</td><td>급수관 최대 길이 5m 안에만 설치</td></tr>
</table>
</div>
<p>설치 공간은 높이 845mm, 깊이 600mm, 너비 598mm입니다. 높이 조절은 빌트인 전용 최대 60mm, 프리스탠딩 겸용 최대 30mm입니다.</p>
<p><strong>빌트인 전용 모델은 무게추가 없어 좌우 고정이 필수</strong>입니다(LG전자 답변). 고정하지 않으면 안전사고 위험이 있으니, 당장 세워 쓸 거라면 프리스탠딩 겸용(DF 계열)을 고르세요.</p>

${fig('lg-dishwasher-sink-pipe.jpg', '싱크대 아래 급수와 배수 호스가 연결된 주방 하부장 내부')}

<h2>LG 식기세척기 6인용이나 무타공 제품은 있나요?</h2>
<p>2026년 11월 13일 LG전자 사업자몰 분류는 <strong>14인용·12인용·세트</strong>뿐이었고, 6인용과 현재 판매 카운터탑 모델은 확인하지 못했습니다. 판매처에서 출시 연도와 단종 여부를 먼저 보세요.</p>
<p><strong>무타공(무설치)</strong>이 목적이라면 물탱크형 소형이 대안입니다. 소비자원 소형 시험(2025년 9월)에서 6개 중 4개가 급수관 없이 쓸 수 있었습니다.</p>

${fig('lg-dishwasher-countertop.jpg', '주방 상판 위에 올려 둔 물탱크형 소형 식기세척기')}

<h2>사기 전에 확인할 체크리스트</h2>
<ol>
  <li>싱크대 걸레받이 높이를 잰다(150mm인지 100mm인지).</li>
  <li>매립할지, 세워 둘지 정한다 → 세워 둘 거면 DF 계열.</li>
  <li>물기까지 말려야 하면 열풍+스팀, 아니면 스팀 계열.</li>
  <li>가정용인지 확인한다(아래 '흔한 실수').</li>
  <li>설치비 별도 여부를 확인한다(LG전자 목록에 "설치 환경에 따라 별도 설치비" 안내).</li>
</ol>

<h2>흔한 실수: 가게·사무실에 가정용을 설치하는 것</h2>
<p>LG전자는 가정용 제품을 <strong>상업적인 용도(음식점·카페·급식 시설 등)로는 설치할 수 없다</strong>고 안내합니다. 게스트하우스·어린이집·회사 탕비실처럼 여럿이 쓰는 곳은 <strong>무상 품질보증 기간이 50% 단축</strong>됩니다. 가게용이라면 <a href="/guide/commercial-dishwasher-guide/">업소용 식기세척기 고르는 법</a>을 먼저 보세요.</p>

${fig('lg-dishwasher-inside.jpg', '식기세척기 내부 스테인리스 벽과 회전 노즐에서 물이 뿜어지는 모습')}

<h2>결론</h2>
<p>빌트인 전용은 세워 둘 수 없고, 가정용은 가게에 설치할 수 없다는 점만 기억하세요.</p>
<div class="box tip">
  <div class="bt">한 줄 정리</div>
  <p style="margin:0">✅ 3~4인은 14인용, 말림까지 원하면 열풍+스팀, 걸레받이 높이 재고 빌트인/프리스탠딩 결정.</p>
</div>

<p class="aff-lead" style="margin:18px 0 4px;text-align:center">1~2인 가구라면 12인용 빌트인 모델의 걸레받이 높이와 건조 방식부터 확인해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inlomw49Tg" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 LG전자 디오스 오브제컬렉션 빌트인 식기세척기 12인용 DUE1BGLE 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

<p class="aff-lead" style="margin:18px 0 4px;text-align:center">냄비까지 한 번에 넣고 싶다면 14인용 빌트인 모델의 설치 공간과 건조 방식을 비교해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inloAXMNSC" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 LG전자 디오스 오브제컬렉션 빌트인 식기세척기 14인용 DUE6BGL3E 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
`,
  },
  {
    slug: 'ultrasonic-cleaner-guide',
    category: 'kitchen',
    date: '2026.11.13',
    keywords: ['초음파세척기', '무설치식기세척기', '린나이식기세척기', '안경 초음파세척기', '초음파 과일세척기'],
    title: '초음파세척기 효과, 안경·식기·과일에 어디까지 될까? 쓰기 전 확인할 4가지',
    summary:
      '초음파세척기는 물속 미세 기포로 틈새 때를 떼어내는 기기라 안경·액세서리처럼 작은 물건에 맞습니다. 식기 전체 세척이나 잔류농약 제거는 공식 세척법·식기세척기와 비교해 판단하는 법을 정리했습니다.',
    body: `
${fig('ultrasonic-cleaner-thumb.jpg', '초음파세척기 효과 안경 식기 과일 쓰임새 정리 썸네일', 1200, 630)}

<p><strong>초음파세척기는 물에 미세한 진동을 줘 생긴 기포가 틈새의 때를 떼어내는 기기입니다.</strong><br>
그래서 안경 코받침, 시계줄, 반지처럼 솔이 닿기 어려운 작은 물건에 잘 맞고, 기름진 그릇을 한 번에 많이 씻는 일은 일반 식기세척기가 더 적합합니다.<br>
이 글은 한국소비자원 식기세척기 시험, 식품의약품안전처 잔류농약 세척법, 학술지 자료를 2026년 11월 13일에 확인해 정리했습니다.</p>

<div class="box tip">
  <div class="bt">3줄 요약</div>
  <p style="margin:0">① 안경·액세서리·면도기 헤드 같은 작은 물건 → 초음파세척기가 편합니다.<br>② 하루 설거지 전체 → 일반 식기세척기(무설치형 포함)가 맞습니다.<br>③ 과일 잔류농약은 식약처 안내대로 물에 담갔다가 흐르는 물로 헹구는 것만으로도 80% 이상 제거된다고 안내돼 있습니다.</p>
</div>

<h2>초음파세척기는 어떤 원리로 닦이나요?</h2>
<p>세척조의 물에 20kHz를 넘는 초음파 진동을 주면 아주 작은 기포가 생겼다가 터지기를 반복합니다(캐비테이션). 이때 생기는 힘이 표면과 틈새의 오염을 밀어냅니다. 솔질이 필요 없어 모양이 복잡한 물건에 강하지만, 기포의 힘이 표면에도 닿기 때문에 <strong>오래 돌릴수록 좋은 것은 아닙니다.</strong></p>

${fig('ultrasonic-cleaner-bubbles.jpg', '초음파세척기 수조 속 물에 미세한 기포가 생기는 모습')}

<h2>무엇을 넣어도 되고, 무엇은 조심해야 하나요?</h2>
<div class="tscroll">
<table>
  <tr><th>물건</th><th>판단</th><th>이유</th></tr>
  <tr><td>안경(테·코받침)</td><td>짧게 사용</td><td>틈새 피지 제거에 편함. 렌즈 코팅은 오래 돌리면 손상 우려</td></tr>
  <tr><td>금속 시계줄·반지</td><td>적합</td><td>틈새가 많고 단단한 소재</td></tr>
  <tr><td>소프트 콘택트렌즈</td><td>주의</td><td>반복 초음파 처리로 표면·습윤성 변화가 관찰된 연구가 있음</td></tr>
  <tr><td>진주·오팔 등 무른 보석, 접착 장식</td><td>피함</td><td>표면 손상·접착 풀림 우려</td></tr>
  <tr><td>시계 본체·전자기기</td><td>피함</td><td>방수 등급과 무관하게 진동·침수 위험</td></tr>
</table>
</div>
<p>한국안광학회지(2011)에 실린 연구는 안경원에서 안경용 초음파세척기로 소프트렌즈를 세척하는 실태를 조사하고, 반복 초음파 처리 시 렌즈 표면과 습윤성 변화가 나타났다며 주의가 필요하다고 결론 내렸습니다. 안경 렌즈도 제조사 설명서에서 초음파 세척 가능 여부를 먼저 확인하세요.</p>

${fig('ultrasonic-cleaner-items.jpg', '세척 후 마른 수건 위에 정리된 안경과 시계줄, 보관 케이스')}

<h2>초음파세척기로 과일 잔류농약이 더 잘 빠지나요?</h2>
<p>싱크대에 넣는 휴대용 초음파 장치가 "잔류농약 제거"를 내세우는 경우가 많습니다. 하지만 비교 기준이 되는 공식 안내는 이미 있습니다. 식품의약품안전처(식품안전나라, 2024년 8월 8일 게시)는 <strong>수돗물로만 잘 세척해도 80% 이상의 잔류농약 제거 효과</strong>를 볼 수 있다고 안내합니다.</p>
<div class="tscroll">
<table>
  <tr><th>식품</th><th>식약처 안내 세척법</th></tr>
  <tr><td>딸기</td><td>물에 1분 담근 뒤 흐르는 물에 30초 이상 헹구기</td></tr>
  <tr><td>포도</td><td>송이째 물에 1분 담갔다가 흐르는 물에 헹구기</td></tr>
  <tr><td>사과</td><td>물에 씻거나 헝겊으로 닦기, 꼭지 부분 주의</td></tr>
  <tr><td>깻잎·상추</td><td>물에 5분 담근 뒤 흐르는 물에 30초 정도 씻기</td></tr>
</table>
</div>
<p>초음파 장치가 이보다 얼마나 더 제거하는지 공인 시험 결과는 이번에 확인하지 못했습니다. 제품이 "농약 ○% 제거"를 표시한다면 어느 기관의 어떤 시험인지 성적서를 확인하고, 없다면 위 세척법을 기본으로 두는 편이 안전합니다.</p>

${fig('ultrasonic-cleaner-sink-fruit.jpg', '싱크대 물 속에 넣은 휴대용 원통형 초음파 장치와 과일')}

<h2>설거지가 목적이면 무설치 식기세척기가 낫나요?</h2>
<p>설거지 전체가 목적이라면 검증된 자료가 더 많은 쪽은 일반 식기세척기입니다. 한국소비자원이 3~6인용 소형 식기세척기 6개를 시험한 결과(2025년 9월 게시) 세척성능은 6개 모두 우수했고, 그중 4개는 물탱크·외부 물통을 써서 급수관 연결 없이 사용할 수 있었습니다. 연간 전기요금은 25,000~47,000원으로 건조 방식에 따라 차이가 컸습니다.</p>
<p>린나이 등 여러 제조사가 소형·빌트인 식기세척기를 판매하므로, 브랜드보다 <strong>급수 방식(무설치/직결)·건조 방식·내부 치수</strong>를 같은 기준으로 비교하세요. 용량 고르는 법은 <a href="/guide/dishwasher-capacity-guide/">식기세척기 6인용 vs 12인용</a>, LG 제품군은 <a href="/guide/lg-dishwasher-buying-guide/">LG 식기세척기 고르는 법</a>에 정리했습니다.</p>

${fig('ultrasonic-cleaner-no-install-dw.jpg', '주방 상판 위 물통이 달린 무설치 소형 식기세척기')}

<h2>쓰기 전 확인할 4가지</h2>
<ol>
  <li><strong>무엇을 씻을지</strong>: 작은 물건이면 초음파, 그릇 전체면 식기세척기.</li>
  <li><strong>세척 시간</strong>: 짧게 여러 번이 기본. 오래 돌리지 않는다.</li>
  <li><strong>세정제</strong>: 설명서가 허용한 중성세제 소량만. 식기류에 쓰는 세척제는 위생용품 기준상 용도(과일·채소용/식기용)가 나뉩니다.</li>
  <li><strong>광고 문구</strong>: "멸균", "농약 ○% 제거"는 근거 시험을 확인.</li>
</ol>

<h2>결론</h2>
<p>초음파세척기는 안경·액세서리 같은 작은 물건의 틈새 세척용으로 쓰면 만족도가 높고, 설거지 대체나 농약 제거 기대는 공식 자료와 비교해 판단해야 합니다. 설거지가 목적이면 무설치 소형 식기세척기를, 과일은 식약처 세척법을 기본으로 두세요.</p>
<div class="box tip">
  <div class="bt">한 줄 정리</div>
  <p style="margin:0">✅ 작은 물건은 초음파, 그릇은 식기세척기, 과일은 물에 담갔다가 흐르는 물로.</p>
</div>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">사용 범위를 확인했다면 초음파 세척기 수조 용량부터 살펴보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/jr0sQyYjBI" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 빈크루즈 초음파 세척기 BCUC-750 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">바닥 청소까지 맡길 기기가 필요하다면 스팀청소기 사양도 확인해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/jr0wTKi5vM" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 한경희생활과학 2in1 스팀청소기 HSM-1010TI 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

`,
  },
  {
    slug: 'commercial-dishwasher-guide',
    category: 'kitchen',
    date: '2026.11.13',
    keywords: ['업소용식기세척기', '업소용식기세척기세제', '식당 식기세척기', '언더카운터 식기세척기', '도어형 식기세척기'],
    title: '업소용 식기세척기 고르는 법, 가정용을 못 쓰는 이유와 세제·소독 기준',
    summary:
      '가게에는 가정용 식기세척기를 설치할 수 없는 경우가 많습니다(LG전자는 상업 용도 설치 불가). 업소용 형태(언더카운터·도어형·컨베이어) 선택 기준과 세척제 종류, 급식 위생 기준의 식기 표면 71℃ 확인법을 정리했습니다.',
    body: `
${fig('commercial-dishwasher-thumb.jpg', '업소용 식기세척기 고르는 법 세제와 소독 기준 썸네일', 1200, 630)}

<p><strong>식당·카페라면 가정용 식기세척기 대신 업소용을 써야 하는 이유가 분명히 있습니다.</strong><br>
LG전자는 가정용 식기세척기를 음식점·카페·급식 시설 같은 상업 용도로는 설치하지 않는다고 안내하고, 학교급식 위생 매뉴얼은 식기세척기 사용 시 식기 표면 온도 71℃ 이상을 확인해 기록하라고 정하고 있습니다.<br>
이 글은 LG전자 안내, 식약처 위생용품 기준(국가법령정보센터), 충북교육청 학교급식 위생관리 자료를 2026년 11월 13일에 확인해 정리했습니다.</p>

<div class="box tip">
  <div class="bt">3줄 요약</div>
  <p style="margin:0">① 가정용은 상업 용도 설치 불가·공용 사용 시 보증 단축(LG전자 기준) → 가게는 업소용.<br>② 형태는 하루 식기량과 공간으로: 언더카운터 → 도어형 → 컨베이어.<br>③ 세제는 '식품용 기구·용기용(자동식기세척기용 포함)' 세척제와 헹굼보조제를 구분해 씁니다.</p>
</div>

<h2>가게에서 가정용 식기세척기를 쓰면 안 되나요?</h2>
<p>LG전자 식기세척기 제품 페이지 질문 답변은 다음처럼 안내합니다.</p>
<ul>
  <li><strong>설치 불가</strong>: 영업·산업·연구/실험 용도(상업용 식기세척기를 써야 하는 음식점, 카페, 급식 시설, 연구소, 실험실 등)</li>
  <li><strong>무상 보증 기간 50% 단축</strong>: 가정과 비슷하지만 여러 사람이 함께 쓰는 곳(게스트하우스, 어린이집, 회사 탕비실, 기숙사 공용 공간 등)</li>
</ul>
<p>다른 제조사도 조건이 다를 수 있으니, 가정용을 가게에 둘 생각이라면 구매 전에 제조사에 사용 장소를 밝히고 보증 조건을 확인하세요.</p>

${fig('commercial-dishwasher-door.jpg', '식당 주방의 스테인리스 도어형 업소용 식기세척기')}

<h2>업소용 식기세척기는 어떤 형태가 있나요?</h2>
<div class="tscroll">
<table>
  <tr><th>형태</th><th>구조</th><th>맞는 곳</th><th>확인할 것</th></tr>
  <tr><td>언더카운터형</td><td>작업대 아래에 넣고 앞문을 열어 랙을 밀어 넣음</td><td>카페, 소규모 식당, 바</td><td>작업대 높이·깊이, 컵 랙 크기</td></tr>
  <tr><td>도어형(후드형)</td><td>후드를 들어 올리고 랙을 통과시킴</td><td>점심 피크가 있는 식당</td><td>전기 용량, 배기·습기, 작업 동선</td></tr>
  <tr><td>컨베이어형</td><td>랙이나 식기가 벨트로 연속 이동</td><td>급식실, 대형 식당</td><td>설치 길이, 전기·급배수 공사</td></tr>
</table>
</div>
<p>제품마다 전기 사양(단상/삼상), 급수 온도, 1회 세척 시간이 크게 다릅니다. 이 표는 형태의 차이를 정리한 것이고, 처리량 숫자는 모델별 사양서에서 확인해야 합니다. 특히 <strong>전기 용량과 배수 위치</strong>는 매장 공사와 연결되므로 계약 전에 현장 확인을 받으세요.</p>

${fig('commercial-dishwasher-undercounter.jpg', '카페 카운터 아래에 들어간 언더카운터형 식기세척기와 컵 랙')}

<h2>업소용 식기세척기 세제는 무엇을 써야 하나요?</h2>
<p>식약처 「위생용품의 규격 및 기준」은 세척제를 용도별로 나눕니다.</p>
<div class="tscroll">
<table>
  <tr><th>유형</th><th>용도</th></tr>
  <tr><td>과일·채소용 세척제</td><td>사람이 그대로 먹는 과일·채소를 씻는 데 사용</td></tr>
  <tr><td>식품용 기구·용기용 세척제</td><td>조리기구·식기 등 식품용 기구·용기(<strong>자동식기세척기용 포함</strong>) 세척</td></tr>
  <tr><td>식품 제조·가공장치용 세척제</td><td>식품 제조·가공 장치 세척</td></tr>
  <tr><td>헹굼보조제</td><td>헹굼 과정에서 잔류물 제거·건조 촉진 등 보조 역할</td></tr>
</table>
</div>
<p>같은 기준은 기구·용기용 세척제를 쓴 뒤 <strong>음용에 적합한 물로 세척제가 남지 않게 헹궈야</strong> 하고, 손 세척 시 흐르는 물이라면 식기류는 5초 이상 씻도록 정하고 있습니다. 업소용 세제를 고를 때는 제품 표시에서 이 유형(식품용 기구·용기용, 자동식기세척기용)을 확인하고, 세척기 제조사가 권장하는 세제·헹굼보조제 조합을 따르세요.</p>

${fig('commercial-dishwasher-detergent.jpg', '업소용 식기세척기 옆에 놓인 라벨 없는 세제통과 헹굼보조제 통')}

<h2>소독은 어느 온도까지 확인해야 하나요?</h2>
<p>충북교육청 학교급식 위생관리 자료는 식기세척기를 쓸 때 <strong>설정 온도가 유지되는지, 식기 표면 온도가 71℃ 이상인지 온도 스티커(thermo-label)로 확인해 기록</strong>하라고 안내합니다. 식기세척기가 없거나 살균 기능이 없다면 열탕 소독(100℃ 이상에서 30초 이상) 또는 전기살균 소독기(160~180℃에서 30분 이상)를 쓰도록 하고 있습니다.</p>
<p>일반 식당에 이 학교급식 기준이 그대로 의무로 적용되는지는 업종별 규정을 따로 확인해야 하지만, <strong>식기 표면 71℃ 확인</strong>은 업소용 세척기의 성능을 점검하는 간단하고 객관적인 방법입니다. 기기를 고를 때 헹굼 온도 설정과 온도 표시 기능이 있는지 함께 보세요.</p>

${fig('commercial-dishwasher-rack.jpg', '업소용 식기세척기 랙에 꽂힌 접시들')}

<h2>계약 전 체크리스트</h2>
<ol>
  <li>하루 최대 식기량(피크 1시간 기준)과 설치 공간을 적는다.</li>
  <li>전기 사양(단상/삼상)과 차단기 용량, 급수·배수 위치를 확인한다.</li>
  <li>헹굼 온도 설정·표시 기능이 있는지, 식기 표면 71℃ 확인이 가능한지 본다.</li>
  <li>전용 세제·헹굼보조제의 유형 표시와 월 사용량을 확인한다.</li>
  <li>렌탈이면 세제 공급·정기 점검 포함 여부와 해지 조건을 본다.</li>
</ol>
<p>가정용 제품군의 차이는 <a href="/guide/lg-dishwasher-buying-guide/">LG 식기세척기 고르는 법</a>, 물얼룩 관리는 <a href="/guide/dishwasher-rinse-watermark/">식기세척기 린스와 물얼룩</a>을 참고하세요.</p>

${fig('commercial-dishwasher-conveyor.jpg', '급식실 주방의 긴 컨베이어형 식기세척 라인', 1080, 608)}

<h2>결론</h2>
<p>가게라면 가정용 대신 업소용을 고르고, 형태는 하루 식기량과 공간, 세제는 '식품용 기구·용기용(자동식기세척기용)' 표시, 성능은 식기 표면 71℃ 확인으로 점검하면 됩니다.</p>
<div class="box tip">
  <div class="bt">한 줄 정리</div>
  <p style="margin:0">✅ 가게는 업소용, 세제는 자동식기세척기용 표시 확인, 식기 표면 71℃로 성능 점검.</p>
</div>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">업소용 기준을 확인했다면 식기세척기 용량과 설치 조건부터 살펴보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/jr0Cf8PKBo" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 우성 업소용 식기세척기 WSD-8000 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">전용 세제 사용 조건도 함께 확인해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/jr0ujPIFi0" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 프로쉬 그린레몬 식기세척기 세제 클래식 70p 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

`,
  },
  {
    slug: 'dishwasher-detergent-guide',
    category: 'kitchen',
    date: '2026.11.14',
    keywords: ['식기세척기세제', '식기세척기 세제 추천', '업소용식기세척기세제', '식기세척기 린스', '식기세척기 주방세제'],
    title: '식기세척기 세제 고르는 법, 주방세제 넣으면 안 되는 이유와 제형별 차이 (2026년 11월)',
    summary:
      '식기세척기 세제는 제품 표시에 "식품용 기구·용기용(자동식기세척기용)"이 적힌 전용 세제를 써야 합니다. 한국소비자원 2026년 1월 비교시험과 식약처 기준으로 주방세제를 넣으면 안 되는 이유, 캡슐·타블렛·가루·액체 차이, 1회 세척 비용과 적정량을 정리했습니다.',
    body: `
${fig('dishwasher-detergent-thumb.jpg', '식기세척기 세제 고르는 법 주방세제 넣으면 안 되는 이유 썸네일', 1200, 630)}

<p><strong>식기세척기에는 반드시 "식기세척기 전용" 세제를 넣어야 합니다.</strong><br>
손 설거지용 주방세제는 거품이 많이 나서 기기 밖으로 넘치거나 고장의 원인이 될 수 있다고 한국소비자원이 안내합니다(2026년 1월 8일 비교공감 제2026-1호).<br>
이 글은 한국소비자원 식기세척기 세제 비교시험, 식약처 세척제 표시 기준, LG전자 사용 안내를 2026년 11월 14일에 확인해 정리했습니다.</p>

<div class="box tip">
  <div class="bt">3줄 요약</div>
  <p style="margin:0">① 포장 뒷면에 "식품용 기구·용기용(자동식기세척기용)" 표시가 있는지 본다.<br>② 편하게 쓰려면 캡슐·타블렛, 양 조절이 필요하면 가루·액체.<br>③ 많이 넣는다고 더 깨끗해지지 않는다. 권장량을 지키고, 물얼룩은 린스로 잡는다.</p>
</div>

<h2>식기세척기에 일반 주방세제를 넣으면 왜 안 되나요?</h2>
<p>손 설거지용 주방세제는 거품을 많이 내도록 만들어져 있고, 식기세척기용 세제는 거품이 거의 나지 않습니다. 한국소비자원과 생활가정용품 사업자 협의체가 낸 안내에 따르면 <strong>과하게 생긴 거품이 기기 밖으로 넘치면 고장의 원인</strong>이 될 수 있고, 기름기·물얼룩도 제대로 씻기지 않을 수 있습니다. LG전자 사용 안내는 거품 때문에 고장뿐 아니라 감전·화재 위험까지 언급합니다.</p>
<p>급하다고 주방세제를 "조금만" 넣는 것도 같은 문제를 만듭니다. 전용 세제가 떨어졌다면 그날은 손 설거지를 하는 편이 안전합니다.</p>

${fig('dishwasher-detergent-foam.jpg', '일반 주방세제를 써서 싱크대 주변에 거품이 넘친 모습 (예시 이미지)')}

<h2>포장에서 무엇을 보면 전용 세제인지 알 수 있나요?</h2>
<p>식약처는 2023년 7월 1일부터 세척제 유형 표시를 숫자(1종·2종·3종)에서 <strong>용도</strong>로 바꿨습니다. 포장 뒷면 "유형" 칸을 보면 됩니다.</p>
<div class="tscroll">
<table>
  <tr><th>지금 표시(2023.7~)</th><th>예전 표시</th><th>쓰는 곳</th><th>식기세척기</th></tr>
  <tr><td>과일·채소용 세척제</td><td>1종</td><td>과일·채소, 식기 손 설거지</td><td>사용 불가(거품)</td></tr>
  <tr><td>식품용 기구·용기용 세척제</td><td>2종</td><td>조리기구·용기(자동식기세척기용 포함)</td><td>"자동식기세척기용" 표시 제품</td></tr>
  <tr><td>식품 제조·가공장치용 세척제</td><td>3종</td><td>식품 공장 설비</td><td>가정용 아님</td></tr>
</table>
</div>
<p>"2종이니까 아무거나 된다"가 아니라, <strong>"자동식기세척기용"이라는 문구까지</strong> 확인하는 것이 정확합니다. 예전 표시(1종·2종)가 남은 재고도 아직 판매되니 둘 다 알아 두면 헷갈리지 않습니다.</p>

<h2>캡슐·타블렛·가루·액체, 어떤 제형이 좋을까요?</h2>
<p>한국소비자원 안내는 제형별 특징을 이렇게 정리합니다. 미국 컨슈머리포트도 같은 방향으로, 1회분 캡슐(팩)이 세척력은 앞서는 편이고 젤·가루는 1회 비용이 낮다고 설명합니다.</p>
<div class="tscroll">
<table>
  <tr><th>제형</th><th>장점</th><th>단점</th><th>이런 집에</th></tr>
  <tr><td>캡슐·타블렛</td><td>정량이라 편함, 린스·효소가 함께 든 제품 많음</td><td>1회 비용이 높은 편, 습기에 약함</td><td>매일 꽉 채워 돌리는 3~4인</td></tr>
  <tr><td>가루(파우더)</td><td>양 조절이 자유로움, 값이 싼 편</td><td>계량이 번거롭고 흘리기 쉬움</td><td>오염 정도가 들쭉날쭉한 집</td></tr>
  <tr><td>액체(젤)</td><td>빨리 녹음, 소형기에 양 맞추기 쉬움</td><td>세척 성분 외 액상 유지 성분이 들어 있음</td><td>6인용 이하 소형·짧은 코스</td></tr>
</table>
</div>
<p>LG전자는 액상 세제가 액체 상태를 유지하는 성분 때문에 같은 양이라도 세척 성분이 상대적으로 적을 수 있다고 설명합니다. 세척력이 아쉬우면 제형을 바꿔 보는 것이 첫 번째 방법입니다.</p>

${fig('dishwasher-detergent-types.jpg', '조리대 위에 놓인 캡슐형, 가루형, 액체형 식기세척기 세제 용기')}

<h2>비싼 세제가 더 잘 씻기나요? 1회 비용은 얼마인가요?</h2>
<p>꼭 그렇지는 않습니다. 한국소비자원 비교시험(2026년 1월 게시)은 가성비가 좋은 제품으로 1회 세척당 384원(타블렛)과 505원(액체) 제품을 꼽았는데, 두 제품 모두 일상 조건에서 별 2~3개를 받았습니다. 1회 가격은 2025년 6월 공식 판매처 가격과 12~14인용 권장 사용량 기준입니다.</p>
<p>세제를 비교할 때는 한 통 가격이 아니라 <strong>"1회 권장량 기준 1회 비용"</strong>으로 나눠 보세요. 하루 한 번 돌리면 1회 100원 차이가 1년에 약 36,500원 차이입니다.</p>

<h2>세제는 얼마나 넣어야 하나요?</h2>
<p>제품에 적힌 권장 사용량이 기준이고, <strong>식기 양보다 오염 정도</strong>로 조절합니다(LG전자 안내). 애벌 헹굼을 해서 오염이 적으면 적게, 눌어붙은 냄비가 많으면 권장량까지 넣습니다.</p>
<ul>
  <li><strong>너무 많이</strong>: 세제가 식기에 남거나 세척 효율이 떨어질 수 있습니다(한국소비자원).</li>
  <li><strong>너무 적게</strong>: 기름기와 얼룩이 남습니다.</li>
  <li><strong>투입구가 젖어 있으면</strong>: 캡슐이 미리 녹아 붙습니다. 마른 상태에서 넣고, 젖은 손으로 만지지 않습니다.</li>
  <li><strong>다른 세제와 섞지 않기</strong>: 거품 과다로 고장·안전사고 위험이 있습니다.</li>
</ul>

${fig('dishwasher-detergent-insert.jpg', '마른 식기세척기 세제 투입구에 캡슐 세제를 넣는 손')}

<h2>린스(헹굼보조제)는 꼭 써야 하나요? 식초로 대신해도 되나요?</h2>
<p>린스는 식기 표면의 물을 빨리 마르게 해 <strong>물자국과 얼룩을 줄이는 역할</strong>을 합니다. 유리컵에 하얀 얼룩이 자주 남는다면 린스 보충부터 확인하세요(원인별 정리는 <a href="/guide/dishwasher-rinse-watermark/">식기세척기 린스와 물자국</a> 글 참고). LG전자 연구원 답변에 따르면 식초·구연산·베이킹소다로 린스를 대신하면 안 됩니다. 물방울 증발을 돕지 못하고, 강한 산성이 세제통 부품을 상하게 할 수 있기 때문입니다.</p>

${fig('dishwasher-detergent-glass.jpg', '식기세척기에서 꺼낸 물얼룩 없는 투명한 유리컵들')}

<h2>업소용 식기세척기 세제는 가정용과 같나요?</h2>
<p>다릅니다. 업소용 세척기는 고온·단시간 코스에 맞춘 전용 세제와 헹굼제를 자동 투입 장치로 넣는 경우가 많아, 세척기 제조사가 권장하는 세제를 쓰는 것이 원칙입니다. 표시 유형은 같은 "식품용 기구·용기용"이지만 가정용 캡슐을 업소용에 넣으면 투입 장치와 맞지 않습니다. 가게용 기기 선택은 <a href="/guide/commercial-dishwasher-guide/">업소용 식기세척기 고르는 법</a>에 정리했습니다.</p>

<h2>흔한 실수: 세척이 안 되면 세제부터 의심하는 것</h2>
<p>세척이 약해졌을 때 세제를 바꾸기 전에 <strong>하단 필터</strong>를 먼저 보세요. 음식물 찌꺼기가 쌓이면 물 순환이 약해져 어떤 세제를 넣어도 얼룩이 남습니다. 필터를 꺼내 흐르는 물에 헹군 뒤 다시 끼우는 것만으로 해결되는 경우가 많습니다. 용량별 기기 선택이 고민이면 <a href="/guide/lg-dishwasher-buying-guide/">LG 식기세척기 12인용·14인용 고르는 법</a>도 함께 보세요.</p>

${fig('dishwasher-detergent-filter.jpg', '식기세척기 하단 필터를 꺼내 흐르는 물에 헹구는 손')}

<h2>결론</h2>
<p>식기세척기 세제는 포장 "유형"에서 자동식기세척기용인지 확인하고, 편의성(캡슐·타블렛)과 양 조절(가루·액체) 중 우리 집에 맞는 제형을 고른 뒤, 1회 비용으로 비교하면 됩니다. 주방세제는 소량이라도 넣지 말고, 물얼룩은 세제를 늘리는 대신 린스와 필터 청소로 잡으세요.</p>
<div class="box tip">
  <div class="bt">한 줄 정리</div>
  <p style="margin:0">✅ "자동식기세척기용" 표시 확인 → 제형 선택 → 1회 비용 비교, 주방세제·식초 대용은 금지.</p>
</div>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">제형별 차이를 확인했다면 식기세척기 전용 세제 사용량 표기부터 살펴보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/jr0ujPIFi0" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 프로쉬 그린레몬 식기세척기 세제 클래식 70p 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">물얼룩이 걱정된다면 린스 사용 조건도 함께 확인해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/jr0vAjnHjM" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 프로쉬 식기세척기 린스 750ml 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

`,
  },
  {
    slug: 'no-drill-dishwasher-guide',
    category: 'kitchen',
    date: '2026.11.14',
    keywords: ['무타공식기세척기', '무설치식기세척기', '프리스탠딩식기세척기', '물탱크 식기세척기', '원룸 식기세척기'],
    title: '무타공 식기세척기, 설치 없이 쓸 수 있을까? 물탱크형·분기수전·프리스탠딩 비교',
    summary:
      '무타공 식기세척기는 벽·싱크대에 구멍을 뚫지 않고 쓰는 방식으로, 물탱크에 직접 물을 붓는 무설치형과 수전에 분기 밸브를 다는 카운터탑형이 있습니다. 한국소비자원 소형 식기세척기 시험과 제조사 설치가이드로 방식별 차이, 공간 치수, 전기요금 차이를 정리했습니다.',
    body: `
${fig('no-drill-dishwasher-thumb.jpg', '무타공 식기세척기 설치 없이 쓸 수 있을까 썸네일', 1200, 630)}

<p><strong>무타공 식기세척기는 "물을 어떻게 넣느냐"에 따라 두 가지로 나뉩니다.</strong><br>
물탱크에 직접 물을 붓는 <strong>무설치(물탱크)형</strong>과, 싱크대 수전에 분기 밸브를 달아 호스로 물을 받는 <strong>카운터탑 급수형</strong>입니다. 둘 다 구멍을 뚫지 않아 전월세 집에서도 쓸 수 있습니다.<br>
한국소비자원 소형 식기세척기 시험(2025년 9월 게시)에서는 6개 제품 중 4개가 급수관 없이 내장 물탱크나 외부 물통으로 쓸 수 있었습니다(2026년 11월 14일 확인).</p>

<div class="box tip">
  <div class="bt">3줄 요약</div>
  <p style="margin:0">① 이사·원룸이면 물탱크형, 매일 돌리면 분기수전 급수형이 편하다.<br>② 상판 깊이·상부장까지 높이·배수 위치를 먼저 잰다.<br>③ 건조 방식에 따라 연간 전기요금이 최대 1.9배 차이 난다.</p>
</div>

<h2>무타공과 무설치는 같은 말인가요?</h2>
<p><strong>무타공</strong>은 "구멍을 뚫지 않는다", <strong>무설치</strong>는 "급수 연결 자체가 없다"에 가깝습니다.</p>
<p>무설치형은 모두 무타공이지만, 무타공형 중에는 분기 밸브를 다는 작업이 필요한 제품도 있습니다. 상세페이지에서 <strong>"급수 방식: 물탱크 / 직수"</strong>를 확인하세요.</p>

${fig('no-drill-dishwasher-countertop.jpg', '원룸 주방 상판 위에 놓인 흰색 소형 식기세척기')}

<h2>방식별로 무엇이 다른가요?</h2>
<div class="tscroll">
<table>
  <tr><th>방식</th><th>물 넣는 법</th><th>필요한 작업</th><th>장점</th><th>단점</th></tr>
  <tr><td>물탱크(무설치)형</td><td>매번 물통에 직접 붓기</td><td>없음(배수 호스만 싱크대로)</td><td>이사·원룸에 바로 사용</td><td>매번 물 붓기, 용량 작음</td></tr>
  <tr><td>카운터탑 급수형</td><td>수전 분기 밸브 → 급수 호스</td><td>분기 밸브 장착(타공 없음)</td><td>자동 급수, 매일 쓰기 편함</td><td>수전 모양에 따라 장착 불가</td></tr>
  <tr><td>프리스탠딩(바닥형)</td><td>직수 연결</td><td>급수·배수 연결, 공간 필요</td><td>12~14인용 대용량</td><td>하부장 밖 공간 차지</td></tr>
</table>
</div>
<p>LG전자 설치가이드는 카운터탑 모델을 <strong>급수관 최대 길이 5m 안</strong>에 설치하도록 안내합니다. 수전에서 먼 곳이라면 호스 길이부터 확인하세요.</p>

${fig('no-drill-dishwasher-tank.jpg', '소형 식기세척기 상단 물탱크에 물병으로 물을 붓는 손')}

<h2>물탱크형은 매번 물을 얼마나 부어야 하나요?</h2>
<p>제품마다 다르지만 소형 물탱크형은 보통 한 번 돌릴 때 탱크를 가득 채워야 합니다. 소비자원 시험 대상은 1~2인 가구 기준의 6인용 이하 제품이었습니다.</p>
<p><strong>하루 두 번 이상</strong> 돌린다면 급수형이 덜 번거롭습니다. 용량 기준은 <a href="/guide/dishwasher-capacity-guide/">식기세척기 6인용 vs 12인용 비교</a>에 정리했습니다.</p>

<h2>분기수전 급수형은 어떤 수전에 달 수 있나요?</h2>
<p>분기 밸브는 수전 끝(토수구)이나 아래 급수 배관에 끼워 물길을 하나 더 만드는 부품입니다. 나사 규격이 맞지 않거나 풀아웃·센서 수전이면 장착이 어렵거나 별도 부품이 필요할 수 있습니다.</p>
<p><strong>수전 사진을 판매처에 보내 장착 가능 여부를 묻는 것</strong>이 가장 확실합니다. 전월세라면 원래 부품을 보관했다가 이사할 때 되돌려 놓으세요.</p>

${fig('no-drill-dishwasher-faucet.jpg', '싱크대 수전 옆에 연결된 분기 밸브와 급수 호스')}

<h2>설치 전에 무엇을 재야 하나요?</h2>
<ol>
  <li><strong>상판 깊이</strong>: 기기 깊이 + 뒤쪽 호스 공간(보통 몇 cm)을 더해도 앞으로 튀어나오지 않는지.</li>
  <li><strong>상부장까지 높이</strong>: 문과 위 뚜껑(물탱크형)을 열 높이가 확보되는지.</li>
  <li><strong>배수 위치</strong>: 배수 호스가 싱크볼까지 닿고, 꺾이거나 기기보다 높게 지나가지 않는지.</li>
  <li><strong>콘센트</strong>: 멀티탭이 아닌 벽 콘센트에 바로 꽂을 수 있는지(설명서 권장 사항 확인).</li>
</ol>

${fig('no-drill-dishwasher-measure.jpg', '줄자로 조리대에서 상부장까지 높이를 재는 손')}

<h2>프리스탠딩 식기세척기도 무타공으로 쓸 수 있나요?</h2>
<p>프리스탠딩은 바닥에 세우는 12~14인용 크기라 급수는 직수 연결이 기본입니다. 다만 하부장을 뜯거나 상판에 구멍을 낼 필요가 없어 무타공 대안으로 많이 찾습니다.</p>
<p>LG전자는 <strong>DF로 시작하는 프리스탠딩 겸용</strong> 모델만 세워 둘 수 있고, 빌트인 전용은 고정 설치가 필수입니다. 자세한 구분은 <a href="/guide/lg-dishwasher-buying-guide/">LG 식기세척기 설치 방식 3가지</a>에 정리했습니다.</p>

${fig('no-drill-dishwasher-freestanding.jpg', '주방 하부장 옆에 세워 둔 프리스탠딩 식기세척기')}

<h2>전기요금은 얼마나 차이 나나요?</h2>
<p>소비자원 소형 시험에서 6개 제품의 <strong>연간 전기요금은 약 25,000~47,000원</strong>으로, 건조 방식에 따라 최대 1.9배 차이 났습니다. 히터를 오래 쓰는 열풍 건조가 높은 편입니다.</p>
<p>매일 돌린다면 가격 차이보다 이 요금 차이가 더 클 수 있으니 소비전력과 건조 방식을 함께 보세요. 소형기도 전용 세제를 써야 하며, 고르는 법은 <a href="/guide/dishwasher-detergent-guide/">식기세척기 세제 고르는 법</a>에 있습니다.</p>

<h2>흔한 실수: "무설치"라서 배수도 필요 없다고 생각하는 것</h2>
<p>물탱크형도 세척한 물은 <strong>배수 호스로 싱크볼에 버립니다.</strong> 호스가 닿지 않는 자리에서는 쓸 수 없고, 억지로 늘이면 물이 역류할 수 있습니다. 놓을 자리는 싱크대 옆으로 정하세요.</p>

<h2>결론</h2>
<p>이사가 잦거나 원룸이면 물탱크형, 매일 쓰면 분기수전 급수형, 대용량이면 프리스탠딩 겸용입니다.</p>
<div class="box tip">
  <div class="bt">한 줄 정리</div>
  <p style="margin:0">✅ 원룸·이사는 물탱크형, 매일 쓰면 분기수전형, 배수 호스 닿는 싱크대 옆에 설치.</p>
</div>

<p class="aff-lead" style="margin:18px 0 4px;text-align:center">하부장 공사 없이 상판에 올려 쓰는 카운터탑 방식이 맞다면 급수 연결 방식과 놓을 자리 치수부터 확인해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inln7rqzcW" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 삼성전자 Bespoke 카운터탑 식기세척기 6인용 DW30FB300CW0 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">설치 조건이 되는 집이라면 빌트인 식기세척기 용량도 함께 비교해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inlomw49Tg" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 LG전자 디오스 오브제컬렉션 빌트인 식기세척기 12인용 DUE1BGLE 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

`,
  },
];
