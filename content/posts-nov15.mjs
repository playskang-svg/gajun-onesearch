// 2026-11-15 작업지시 WO-261115-1123-gajun-auto: 미니제습기 · 버츄오팝플러스
// (엘지식기세척기는 2026-11-13 lg-dishwasher-buying-guide 에서 이미 다뤄 버츄오팝플러스로 교체)
const fig = (src, alt, w = 1080, h = 608) =>
  `<figure class="fig" style="margin:18px 0"><img src="/img/${src}" alt="${alt}" width="${w}" height="${h}" style="max-width:100%;height:auto;border-radius:8px" loading="lazy"></figure>`;

export const nov15Posts = [
  {
    slug: 'mini-dehumidifier-guide',
    category: 'common',
    date: '2026.11.15',
    keywords: ['미니제습기', '소형제습기', '원룸제습기', '펠티어제습기', '옷장제습기'],
    title: '미니 제습기 효과, 방 하나 말릴 수 있을까? 하루 제습량으로 고르는 기준 (2026년 11월)',
    summary:
      '미니 제습기는 하루 제습량이 ml 단위면 옷장·신발장용, 방 전체는 L 단위부터 봐야 합니다. 한국소비자원 제습기 시험표로 평수별 필요 제습량을 환산하고, 상세페이지에서 꼭 확인할 3가지를 정리했습니다.',
    body: `
${fig('mini-dehumidifier-thumb.jpg', '미니 제습기 효과 하루 제습량으로 고르는 기준 썸네일', 1200, 630)}

<p><strong>미니 제습기는 크기가 아니라 "하루 제습량" 숫자 하나로 용도를 가르면 됩니다.</strong><br>
이 글은 한국소비자원 제습기 시험평가(2024년 7월 공표) 표를 2026년 11월 15일에 다시 열어 평수별 필요 제습량으로 환산했습니다.</p>

<div class="box tip">
  <div class="bt">3줄 요약</div>
  <p style="margin:0">① 소비자원 시험표 기준 1평을 말리는 데 하루 약 0.75L가 필요합니다(근사 환산).<br>② 하루 0.5L 제품은 약 0.7평, 6평 원룸 전체(약 4.5L)에는 9분의 1 수준입니다.<br>③ 상세페이지에서 제습량 단위·측정 조건·물통이 차는 날짜를 먼저 확인하세요.</p>
</div>

<h2>미니 제습기는 일반 제습기와 무엇이 다른가요?</h2>
<p>"미니"라는 이름으로 팔려도 방식이 두 가지입니다.</p>
<ul>
  <li><strong>열전소자(펠티어) 방식</strong>: 작고 가볍고 조용하지만 빼내는 물이 적습니다.</li>
  <li><strong>압축기 방식</strong>: 에어컨과 같은 원리라 같은 크기에서도 물을 더 많이 뺍니다.</li>
</ul>
<div class="tscroll">
<table>
  <tr><th>구분</th><th>펠티어(열전소자)식</th><th>압축기식 소형·일반</th></tr>
  <tr><td>제습량 표기 단위</td><td>ml 단위 표기가 많음 (예: 500ml/일)</td><td>L 단위 표기 (소비자원 시험 대형 제품은 12.2~21.1L)</td></tr>
  <tr><td>잘 맞는 공간</td><td>옷장·신발장·작은 수납공간</td><td>방·거실·빨래 건조</td></tr>
  <tr><td>소음</td><td>압축기가 없어 대체로 조용한 편</td><td>소비자원 시험 대형 제품 49~57dB</td></tr>
  <tr><td>확인할 자료</td><td>판매자 표기값 (측정 조건 확인)</td><td>에너지소비효율 라벨, 한국에너지공단 제품검색</td></tr>
</table>
</div>
<p>에스콰이어 코리아가 2026년 7월 14일 소개한 미니 제습기 두 제품(보아르 모아 S2000, 홈리아 에어라이트)은 모두 하루 500ml, 물통 2L로 표기돼 있었습니다.</p>

${fig('mini-dehumidifier-hygrometer.jpg', '선반 위 습도계가 습도 62%를 보여주고 옆에 작은 제습기가 놓인 모습')}

<h2>하루 제습량 몇 L면 방 하나를 말릴 수 있나요?</h2>
<p>소비자원은 제습기 9개 제품을 약 27℃, 상대습도 60%에서 시험하고 실측 1일 제습량을 적용면적(평)으로 환산했습니다. 나눠 보면 <strong>1일 제습량 ÷ 적용면적이 0.75L/평 안팎으로 거의 일정</strong>합니다.</p>
<div class="tscroll">
<table>
  <tr><th>소비자원 시험 제품 (모델)</th><th>실측 1일 제습량</th><th>적용면적</th><th>1평당 제습량(계산)</th></tr>
  <tr><td>씽크에어 DL30F</td><td>12.2L</td><td>16평</td><td>약 0.76L</td></tr>
  <tr><td>신일전자 SDH-DY20T</td><td>18.2L</td><td>24평</td><td>약 0.76L</td></tr>
  <tr><td>LG전자 DQ203PECA</td><td>20.4L</td><td>27평</td><td>약 0.76L</td></tr>
  <tr><td>캐리어 CDHM-C020LUOW</td><td>21.1L</td><td>28평</td><td>약 0.75L</td></tr>
</table>
</div>
<p>이 비율로 역산한 필요 제습량입니다(단열·환기에 따라 달라지는 근사값).</p>
<div class="tscroll">
<table>
  <tr><th>공간 크기</th><th>필요한 하루 제습량(근사)</th><th>하루 0.5L 미니 제습기가 맡는 비율</th></tr>
  <tr><td>3평(약 10㎡)</td><td>약 2.3L</td><td>약 22%</td></tr>
  <tr><td>6평 원룸(약 20㎡)</td><td>약 4.5L</td><td>약 11%</td></tr>
  <tr><td>10평</td><td>약 7.5L</td><td>약 7%</td></tr>
  <tr><td>15평 거실</td><td>약 11.3L</td><td>약 4%</td></tr>
</table>
</div>
<p>하루 500ml 제품은 약 0.7평(2㎡ 남짓), 옷장이나 신발장 정도를 맡습니다. 이 글이 계산한 값이며, 소비자원이 미니 제습기를 시험한 결과는 아닙니다.</p>

${fig('mini-dehumidifier-water.jpg', '작은 물병과 큰 물통 두 개가 나란히 놓여 제습량 차이를 비교하는 모습')}

<h2>상세페이지에서 무엇부터 확인해야 하나요?</h2>
<p>보아르(VO-DE002)와 씽크에어(DL30F)는 실측보다 높게 표시·광고해 개선 권고를 받았습니다. 위닉스(DXJE193-LMK)는 자동모드 실측 12.0L가 표시 19.0L보다 적었습니다.</p>
<ol>
  <li><strong>하루 제습량의 단위</strong>: ml이면 수납공간용, L이면 방 단위 비교 대상입니다.</li>
  <li><strong>측정 조건</strong>: 소비자원 기준은 약 27℃, 60%입니다. 조건 표기가 없으면 보수적으로 보세요.</li>
  <li><strong>모드</strong>: 자동모드와 수동모드 제습량이 다를 수 있습니다(위닉스 사례).</li>
  <li><strong>모델명 조회</strong>: 한국에너지공단 효율관리제도 제품검색에서 확인합니다. 검색되지 않으면 판매자 표기만 근거입니다.</li>
</ol>

${fig('mini-dehumidifier-wardrobe.jpg', '옷장 아래칸에 놓인 작은 제습기와 가지런히 걸린 옷')}

<h2>어디에 두면 미니 제습기가 제 몫을 하나요?</h2>
<ul>
  <li><strong>옷장·신발장·서랍장(닫아 두는 곳)</strong>: 하루 0.5L급 미니로도 맡을 수 있습니다.</li>
  <li><strong>드레스룸·팬트리(약 1~3평)</strong>: 하루 2L 안팎이 필요해 ml 단위 두 대로도 모자랄 수 있습니다. L 단위 소형을 먼저 보세요.</li>
  <li><strong>원룸·침실(약 6평)</strong>: 약 4.5L가 필요해 L 단위 소형 압축기식이나 일반 제습기 영역입니다.</li>
  <li><strong>실내 빨래 건조</strong>: 한꺼번에 많은 수분이 나오므로 제습량이 큰 제품이 맞습니다. 기준은 <a href="/guide/energy-grade1-dehumidifier/">1등급 제습기, 어떤 기준으로 매겨질까</a>를 참고하세요.</li>
</ul>

${fig('mini-dehumidifier-laundry.jpg', '창가 옆에 놓인 소형 제습기와 접이식 건조대에 널린 빨래')}

<h2>전기요금과 제습효율은 어떻게 비교하나요?</h2>
<p>소비자원은 제습효율을 "1일 제습량(L) ÷ 1일 소비전력량(kWh)"으로 정의했고, 대형 시험 제품 중 5개가 <strong>2.6L/kWh 이상</strong>으로 상대적으로 우수했습니다. 월 요금은 월 171시간, 1kWh 160원 기준 7,000원(262W)~10,000원(363W)이었습니다.</p>
<p><strong>계산 예시(가정치이며 실제 제품이 아님)</strong>: 하루 0.5L, 40W 제품을 24시간 돌리면 0.96kWh, 효율은 약 0.52L/kWh로 2.6L/kWh의 약 5분의 1입니다. 요금이 싸다고 효율이 좋은 것은 아닙니다.</p>

<h2>물통이 크면 자주 안 비워도 되나요?</h2>
<p>물통은 제습량과 별개입니다. 하루 0.5L 제품에 물통 2L면 약 4일에 찹니다. 대형 시험 제품은 물통 3.8~5.7L에 하루 12L 이상이라 연속배수 기능을 확인하세요.</p>
<p>소음은 <a href="/guide/low-noise-dehumidifier/">저소음제습기, 데시벨 숫자보다 먼저 볼 것</a>, 겨울 결로는 <a href="/guide/winter-condensation-dehumidifier/">겨울 결로 제습기 꼭 필요할까</a>에서 이어서 볼 수 있습니다.</p>

${fig('mini-dehumidifier-entry.jpg', '겨울 현관 신발장과 유리창에 맺힌 결로 물방울')}

<h2>흔한 실수: 판매 페이지의 "사용 면적"만 믿는 것</h2>
<p>"15평 사용"이라고 적혀 있어도 하루 500ml라면 환산상 약 0.7평입니다.</p>
<p>곰팡이가 반복된다면 용량을 키우기 전에 결로·누수 원인부터 점검하세요. 에어컨 제습과의 차이는 <a href="/guide/dehumidifier-vs-aircon/">제습기와 에어컨 제습 모드, 언제 무엇을 써야 하나</a>에서 비교했습니다.</p>

<p>미니 제습기가 기대보다 약하게 느껴진다면 방식 차이일 수 있습니다. <a href="/guide/peltier-vs-compressor-dehumidifier/">펠티어 vs 컴프레서 제습기 비교표</a>에서 하루 제습량과 소음을 나란히 비교했습니다.</p>
<h2>결론</h2>
<p>ml 단위면 옷장·신발장 보조용, 방 전체는 L 단위 제품입니다. 6평 원룸이면 하루 4.5L 안팎이 필요합니다.</p>
<div class="box tip">
  <div class="bt">한 줄 정리</div>
  <p style="margin:0">✅ 하루 제습량이 ml면 옷장용, 방 하나는 평수 × 0.75L로 필요량을 먼저 계산하세요.</p>
</div>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">미니 제습기가 맞는 공간이라면 하루 제습량 표기부터 확인해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inlnpoP7RY" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 데비하우스 펠티어 미니 제습기 DB-DH7 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">방 전체를 말리려면 일반 제습기 사양도 함께 비교해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inlnEip9ae" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 위닉스 뽀송 제습기 12L DXTE120-MPK 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

`,
  },
  {
    slug: 'nespresso-vertuo-pop-plus-guide',
    category: 'kitchen',
    date: '2026.11.15',
    keywords: ['버츄오팝플러스', '버츄오팝', '버츄오업', '네스프레소버츄오', '캡슐커피머신'],
    title: '버츄오 팝 플러스, 팝·업과 뭐가 다를까? 크기·물통·컵 높이·캡슐 비용 비교 (2026년 11월)',
    summary:
      '버츄오 팝+는 팝보다 물통이 750ml로 크고 컵 높이 13.8cm까지 받으며, 업은 물통 1.4L·컵 190mm·예열 3초입니다. 네스프레소 코리아 공식 페이지(2026.11.15)로 크기와 사양, 캡슐 잔당 비용까지 정리했습니다.',
    body: `
${fig('vertuo-pop-plus-thumb.jpg', '버츄오 팝 플러스 팝 업 차이 크기 물통 컵 높이 비교 썸네일', 1200, 630)}

<p><strong>버츄오 팝+는 "물통을 덜 채우고 키 큰 컵에 아이스 커피를 받고 싶다"면 팝보다 낫고, 대가족이거나 큰 텀블러를 쓴다면 업이 맞습니다.</strong><br>
네스프레소 코리아 공식 사이트의 제품·캡슐 페이지를 2026년 11월 15일에 확인해 정리했습니다. 가격과 혜택은 수시로 바뀝니다.</p>

<div class="box tip">
  <div class="bt">3줄 요약</div>
  <p style="margin:0">① 팝은 폭이 좁고(136mm) 물통 560ml, 팝+는 폭 219mm에 물통 750ml·컵 높이 13.8cm, 업은 물통 1.4L·컵 190mm입니다.<br>② 머신 값 차이(팝+ 219,000원, 업 329,000원)보다 매일 쓰는 캡슐 값이 3년 총비용을 좌우합니다.<br>③ 버츄오 전용 머신이라 오리지널 캡슐은 쓸 수 없으니 구매 전에 확인하세요.</p>
</div>

<h2>팝, 팝+, 업은 사양이 얼마나 다른가요?</h2>
<div class="tscroll">
<table>
  <tr><th>항목</th><th>버츄오 팝</th><th>버츄오 팝+</th><th>버츄오 업</th></tr>
  <tr><td>공식 가격</td><td>199,000원</td><td>219,000원 (디럭스 239,000원)</td><td>329,000원</td></tr>
  <tr><td>크기(가로×세로×높이)</td><td>136×426×250mm</td><td>219×356×265mm</td><td>물통 측면 220×390×255mm / 후면 120×490×255mm</td></tr>
  <tr><td>물통</td><td>560ml</td><td>750ml (좌측 고정형, 분리 가능)</td><td>1.4L (위치 조절)</td></tr>
  <tr><td>최대 컵 높이</td><td>컵 받침 탈부착</td><td>13.8cm (받침 2단계 조절)</td><td>190mm</td></tr>
  <tr><td>예열</td><td>30초</td><td>30초</td><td>3초</td></tr>
  <tr><td>무게</td><td>3.5kg</td><td>3.6kg</td><td>약 4kg</td></tr>
  <tr><td>무상 보증</td><td colspan="3">1년 (정품 등록 시 1년 추가)</td></tr>
</table>
</div>
<p>세 모델 모두 아이스 &amp; 라테 모드(버튼 2번 클릭)와 리스트레토 25ml~머그 230ml 컵 사이즈를 지원합니다. 355ml XL은 시즌 한정입니다.</p>

${fig('vertuo-pop-plus-iced.jpg', '컴팩트 캡슐 커피머신 받침대 위에서 얼음 가득한 아이스 커피를 받는 모습')}

<h2>팝과 팝+는 어디서 갈리나요?</h2>
<ul>
  <li><strong>폭과 깊이</strong>: 팝+는 폭이 83mm 넓고 깊이는 70mm 짧습니다. 좁고 깊은 선반이면 팝, 앞뒤가 짧은 상판이면 팝+입니다.</li>
  <li><strong>물통</strong>: 560ml에서 750ml로 커집니다. 머그(230ml) 기준 팝은 약 2잔, 팝+는 약 3잔입니다(근사값).</li>
  <li><strong>컵 높이</strong>: 팝+는 받침 2단계 조절로 13.8cm까지 받습니다. 팝은 받침을 떼는 방식이라 실제 컵 높이를 재 보세요.</li>
  </ul>

${fig('vertuo-pop-plus-tank.jpg', '싱크대 옆에서 커피머신 물통을 분리해 물을 받는 손')}

<h2>팝+와 업은 11만원 차이를 낼 만한가요?</h2>
<p>업은 110,000원을 더 내는 대신 물통 1.4L(약 1.9배), 컵 높이 190mm, 예열 3초를 줍니다. 팝+의 캡슐 컨테이너는 에스프레소 8개 또는 머그 5개 분량입니다.</p>
<ul>
  <li><strong>팝+가 맞는 경우</strong>: 1~2인, 하루 1~2잔, 컵 높이 13.8cm 이내, 주방 상판이 좁은 집.</li>
  <li><strong>업이 맞는 경우</strong>: 190mm급 텀블러로 아이스 커피를 마시거나, 여러 명이 연달아 내리거나, 예열 대기가 싫은 경우.</li>
</ul>

<h2>머신보다 캡슐 값이 더 중요하다고요?</h2>
<p>공식 캡슐 주문 페이지(2026년 11월 15일)의 10캡슐 한 줄 기준 캡슐 당 가격은 리스트레토·에스프레소 770~920원(920원은 스타벅스 협업), 그랑 룽고 930~1,000원, 머그 1,100~1,200원이었습니다. 3년(1,095일) 비용은 다음과 같습니다.</p>
<div class="tscroll">
<table>
  <tr><th>하루 마시는 방식</th><th>캡슐 당</th><th>월(30일)</th><th>3년</th><th>팝+ 219,000원이 3년 총비용에서 차지하는 비중</th></tr>
  <tr><td>에스프레소 1잔</td><td>770원</td><td>23,100원</td><td>843,150원</td><td>약 21%</td></tr>
  <tr><td>머그 1잔(1,200원 기준)</td><td>1,200원</td><td>36,000원</td><td>1,314,000원</td><td>약 14%</td></tr>
  <tr><td>머그 2잔(1,200원 기준)</td><td>1,200원</td><td>72,000원</td><td>2,628,000원</td><td>약 8%</td></tr>
</table>
</div>
<p>캡슐 당 가격 × 1,095일로 계산했고, 묶음 할인은 빼고 계산했습니다. 하루 2잔이면 머신 값 11만원 차이는 3년 캡슐 비용의 약 4%입니다.</p>

${fig('vertuo-pop-plus-capsule.jpg', '둥근 커피 캡슐이 가득 담긴 유리 용기')}

<h2>우리 주방에 들어가는지 어떻게 확인하나요?</h2>
<ol>
  <li><strong>상판 폭과 깊이</strong>: 팝+ 219×356mm, 팝 136×426mm입니다. 콘센트와 물통 분리 공간도 남겨 두세요.</li>
  <li><strong>상부장 높이</strong>: 머신은 250~265mm이고, 헤드를 여는 공간이 더 필요합니다.</li>
  <li><strong>컵 높이</strong>: 텀블러를 받침에 올린 높이가 13.8cm(팝+) 또는 190mm(업) 안인지 재 보세요.</li>
  <li><strong>콘센트</strong>: 공식 안내서는 단독 콘센트 사용을 권장합니다(정격 220V 60Hz 1300W).</li>
</ol>

${fig('vertuo-pop-plus-measure.jpg', '줄자로 주방 상판과 벽 사이 공간을 재는 손')}

<h2>구매 전 꼭 알아둘 점은 무엇인가요?</h2>
<p>이 머신은 <strong>버츄오 캡슐 전용</strong>입니다. 오리지널 캡슐(에센자 미니·시티즈 등용)과 호환되지 않습니다.</p>
<ul>
  <li>교환·반품: 소비자분쟁해결기준에 따라 구매 후 10일 이내 초기 불량은 교환 또는 환불, 30일 이내는 교환입니다.</li>
  <li>보증: 구매 후 30일 이내 정품 등록하면 무상 보증이 최대 2년입니다.</li>
  </ul>

${fig('vertuo-pop-plus-latte.jpg', '머그잔에 담긴 따뜻한 라테와 우유를 붓는 손')}

<h2>결론</h2>
<p>1~2인이 하루 한두 잔, 컵 13.8cm 이내라면 팝+, 큰 텀블러나 여러 명이면 업, 폭 14cm 안쪽 자리라면 팝입니다.</p>
<div class="box tip">
  <div class="bt">한 줄 정리</div>
  <p style="margin:0">✅ 팝은 좁은 자리, 팝+는 물통 750ml·컵 13.8cm, 업은 물통 1.4L·컵 190mm. 3년 비용은 캡슐이 좌우합니다.</p>
</div>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">크기와 물통 조건을 확인했다면 버츄오 팝 플러스 사양과 맞춰 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inlmebDpBs" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 네스프레소 버츄오 팝 플러스 커피머신 GCV6 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">캡슐 방식이 다른 커피머신과도 함께 비교해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inllZkNAv6" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 돌체구스토 지니오S 베이직 캡슐 커피머신 9784 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

`,
  },
];
