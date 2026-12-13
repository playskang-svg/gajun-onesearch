// 2026-12-02 신규 글 2편(B): 제빙기 전기세 · 가습기 제습기 겸용
// 숫자 출처는 각 글 하단 '출처' 절 참고. 확인하지 못한 값은 쓰지 않았다.

export const dec02BPosts = [
  {
    slug: 'ice-maker-electricity-cost',
    category: 'kitchen',
    date: '2026.12.02',
    keywords: ['제빙기전기세', '제빙기전기요금', '가정용제빙기소비전력', '제빙기한달전기세', '제빙기소비전력'],
    title: '제빙기 전기세, 한 달에 얼마 나올까? 가정용 제빙기 소비전력으로 계산해 봤습니다',
    summary:
      '가정용 제빙기는 제품에 적힌 소비전력이 100~200W입니다. 하루 8시간 가동한다고 가정하면 한 달 전기요금은 약 2천~7천 원대, 24시간 내내 정격으로 돈다고 가정해도 1만~2만 원대입니다. 계산 과정과 한계를 함께 적었습니다.',
    body: `
<p>제빙기를 사려다 전기세가 걱정되어 찾아오셨다면, 먼저 숫자부터 말씀드립니다. 판매 페이지에 적힌 가정용 제빙기 소비전력은 <strong>100~200W</strong>였고, 한 달 요금은 <strong>하루 8시간 가동 기준으로 약 3,800~7,700원</strong>(100W 제품은 3,840원, 200W 제품은 7,680원)입니다. 24시간 내내 정격으로 돈다고 가정한 최댓값도 1만 1천~2만 3천 원 수준입니다. 아래 계산은 2026년 12월 2일에 확인한 표기값으로 직접 한 것입니다.</p>

<h2>가정용 제빙기 소비전력은 몇 W로 적혀 있나요?</h2>
<p>다나와 제품 정보와 마켓컬리 상품고시정보에 적힌 가정용 제빙기의 소비전력은 아래와 같습니다. 모두 제조사가 표기한 정격값이고, 직접 잰 값이 아닙니다.</p>
<div class="tscroll">
<table>
  <tr><th>제품(모델)</th><th>표기 소비전력</th><th>표기 일일 제빙량</th></tr>
  <tr><td>풀무원 1B15EG1WO</td><td>100W</td><td>15kg</td></tr>
  <tr><td>대우 DEM-ICY9</td><td>100W</td><td>15kg</td></tr>
  <tr><td>쿠쿠 CIM-AS09M10S</td><td>120W</td><td>9kg</td></tr>
  <tr><td>신일 SIM-H120IV</td><td>120W</td><td>표기 없음</td></tr>
  <tr><td>헵시바 에어렉스 AJ-1717H</td><td>125W</td><td>17kg</td></tr>
  <tr><td>매직쉐프 MEI-X1500BS</td><td>130W</td><td>15kg</td></tr>
  <tr><td>한일전기 EIM-D12S</td><td>150W</td><td>12kg</td></tr>
  <tr><td>신일산업 SIM-R14HM</td><td>200W</td><td>12kg</td></tr>
</table>
</div>
<p>같은 가정용이라도 두 배 차이가 납니다. 구매 전에는 상세페이지의 정격전압·소비전력 칸을 꼭 확인하세요.</p>

<h2>한 달 전기요금은 어떻게 계산하나요?</h2>
<p>계산식은 <strong>소비전력(W) × 하루 가동시간 × 30일 ÷ 1,000 × 단가</strong>입니다. 단가는 한국소비자원이 가습기 시험에서 연간 전기요금을 환산할 때 쓴 <strong>1kWh당 160원</strong>을 그대로 가져왔습니다. 실제 고지서 단가가 아니라 계산을 단순하게 하려는 가정값입니다.</p>
<div class="tscroll">
<table>
  <tr><th>소비전력</th><th>하루 4시간</th><th>하루 8시간</th><th>24시간 내내</th></tr>
  <tr><td>100W</td><td>12kWh · 1,920원</td><td>24kWh · 3,840원</td><td>72kWh · 11,520원</td></tr>
  <tr><td>120W</td><td>14.4kWh · 2,304원</td><td>28.8kWh · 4,608원</td><td>86.4kWh · 13,824원</td></tr>
  <tr><td>150W</td><td>18kWh · 2,880원</td><td>36kWh · 5,760원</td><td>108kWh · 17,280원</td></tr>
  <tr><td>200W</td><td>24kWh · 3,840원</td><td>48kWh · 7,680원</td><td>144kWh · 23,040원</td></tr>
</table>
</div>
<p>표의 칸마다 &ldquo;정격 전력으로 그 시간만큼 계속 돈다&rdquo;를 전제로 한 값입니다.</p>

<h2>24시간 켜 두면 정말 표의 마지막 칸만큼 나오나요?</h2>
<p>그렇지 않을 가능성이 큽니다. 다나와 목록의 제품 상당수에 &lsquo;얼음가득알림&rsquo; 기능이 있어서 저장 바구니가 차면 제빙을 멈추기 때문입니다. 다만 멈춘 동안 실제로 몇 W를 쓰는지 공공기관이 시험한 자료는 찾지 못했습니다. 그래서 마지막 칸은 <strong>상한선</strong>으로만 보시고, 정확히 알고 싶다면 소비전력 측정 플러그를 꽂아 한 주쯤 재 보는 방법이 가장 확실합니다.</p>

<h2>누진제 때문에 더 나올 수도 있나요?</h2>
<p>한국전력 주택용 전기요금은 사용량이 늘수록 단가가 오르는 구조입니다. 표의 금액은 단가를 160원으로 고정했기 때문에, 우리 집 월 사용량이 구간 경계 근처라면 제빙기 몇십 kWh가 더 비싸게 붙을 수 있습니다. 구간별 계산은 <a href="/guide/electricity-cost/">가전 전기요금 계산법, 소비전력에서 실제 요금까지</a>에서 정리해 두었습니다.</p>

<h2>결론</h2>
<p>가정용 제빙기는 하루 몇 시간 쓰는 용도라면 월 몇천 원, 24시간 켜 두는 최악의 경우에도 2만 원을 넘기 어려운 제품군입니다. 전기세보다 소비전력 표기가 100W인지 200W인지, 얼음을 실제로 얼마나 쓰는지를 먼저 보는 쪽이 낫습니다.</p>
<div class="box tip">
  <div class="bt">한 줄 정리</div>
  <p style="margin:0">✅ 표기 소비전력 100~200W, 하루 8시간 기준 월 3,840~7,680원(1kWh 160원 가정). 24시간 정격 가동 가정은 최대치이고, 실측은 아직 확인하지 못했습니다.</p>
</div>

<h2>출처</h2>
<ul>
  <li>다나와, 가정용 제빙기 제품 정보(풀무원·대우·쿠쿠·헵시바·매직쉐프·한일전기·신일산업 소비전력 표기), <a href="https://search.danawa.com/dsearch.php?query=%EA%B0%80%EC%A0%95%EC%9A%A9%EC%A0%9C%EB%B9%99%EA%B8%B0" target="_blank" rel="noopener">search.danawa.com</a>, 2026년 12월 2일 확인</li>
  <li>마켓컬리, 신일 가정용 제빙기 SIM-H120IV 상품고시정보(정격 220V·120W), <a href="https://www.kurly.com/goods/1002296902" target="_blank" rel="noopener">kurly.com</a>, 2026년 12월 2일 확인</li>
  <li>한국소비자원 비교공감 제2025-18호 가습기(연간 전기요금 환산 단가 1kWh당 160원), <a href="https://www.consumer.go.kr/user/ftc/consumer/cnsmrBBS/79/selectInfoRptDetail.do?infoId=A1081112" target="_blank" rel="noopener">consumer.go.kr</a>, 2026년 12월 2일 확인</li>
</ul>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">소비전력을 확인했다면 가정용 제빙기 용량과 사용 조건도 살펴보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/jr0runC5wy" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 쿠쿠 포터블 제빙기 CIM-AS09M10S 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">얼음과 음료를 함께 보관할 소형 냉장고 사양도 확인해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/jr0cujEaU8" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 마이디어 냉장고 173L MDRT237FGO01 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

`,
  },

  {
    slug: 'humidifier-dehumidifier-combo',
    category: 'common',
    date: '2026.12.02',
    keywords: ['가습기제습기겸용', '가습제습겸용', '가습제습기', '제습가습기', '가습기제습기동시'],
    title: '가습기 제습기 겸용 제품이 있을까? 확인한 사실과 한 대로 안 될 때 쓰는 방법',
    summary:
      '가습과 제습을 한 대로 하는 제품은 흔하지 않습니다. 확인된 사례와 확인하지 못한 부분을 구분해 적고, 기관별 적정 습도 안내와 가습기·제습기를 계절에 맞게 바꿔 쓰는 방법을 정리했습니다.',
    body: `
<p>결론부터 말씀드리면, <strong>가습과 제습을 한 대로 다 하는 제품은 있었지만 흔하지 않고, 지금 살 수 있는지는 확인하지 못했습니다.</strong> 확인한 자료는 2014년 코웨이 발표 하나뿐입니다. 그래서 보통은 겨울에 가습기, 습한 철에 제습기를 바꿔 쓰는 구성이 현실적입니다. 아래 내용은 2026년 12월 2일에 직접 열어 본 자료를 기준으로 썼습니다.</p>

<h2>가습과 제습을 한 대로 하는 제품이 실제로 있나요?</h2>
<ul>
  <li><strong>있었던 사례</strong>: 코웨이는 2014년 8월 제습·가습·공기청정을 합친 &lsquo;제·가습공기청정기 APT-1014E&rsquo;를 출시하면서 한국공기청정협회 공기청정(CA)·제습(HD)·가습(HH) 인증을 모두 받았다고 밝혔습니다. 제습 용량 10L, 가습 최대 시간당 380ml로 발표했습니다.</li>
  <li><strong>성능 편차</strong>: 2015년 소비자문제연구소 컨슈머리서치가 가습·제습 겸용 공기청정 제품 14개 모델을 분석했을 때, 12개는 공기청정 성능이 가습·제습 성능보다 크게 낮았습니다. 합쳐진 기능 중 하나가 약해지기 쉽다는 뜻입니다.</li>
  <li><strong>확인하지 못한 것</strong>: 현재 판매 중인 가습+제습 겸용 모델이 무엇인지는 제조사 공식 사양표로 확인하지 못했습니다. 한국소비자원 2025년 가습기 시험(13개 제품)에서 겸용으로 확인된 것은 공기청정 겸용 2개(다이슨 PH05, LG전자 HY704RWUAB)였고, 제습 겸용은 없었습니다.</li>
</ul>
<p>&lsquo;제습&rsquo;이 붙은 제품 중에는 가습이 아닌 환기 기능이 붙은 것도 있습니다. 경동나비엔 제습 환기청정기는 공기청정·환기·제습 제품으로 소개되어 있고 가습 기능은 소개되지 않았습니다. 상세페이지에서 &lsquo;가습&rsquo;이 실제 기능인지 문구만 비슷한 것인지 먼저 보세요.</p>

<h2>목표 습도는 몇 %로 잡나요?</h2>
<p>기관마다 숫자가 조금씩 다릅니다.</p>
<div class="tscroll">
<table>
  <tr><th>자료</th><th>안내하는 습도</th></tr>
  <tr><td>질병관리청 국가건강정보포털, 겨울철 한파대비 건강수칙</td><td>40~50%</td></tr>
  <tr><td>질병관리청 「건강수칙 바로알기」(2025년 12월)</td><td>40~60%</td></tr>
  <tr><td>환경보건포털 실내공기질 관리방법</td><td>온도 18~22℃, 습도 40~60%</td></tr>
  <tr><td>미국 EPA, Care for Your Air</td><td>30~50%</td></tr>
  <tr><td>메이요 클리닉</td><td>30~50%</td></tr>
</table>
</div>
<p>겹치는 구간은 <strong>40~50%</strong>입니다. 이 범위에서 시작해 창문에 물방울이 맺히면 낮추는 식으로 조절하면 됩니다. 메이요 클리닉은 습도가 너무 높으면 물방울이 맺혀 세균·집먼지진드기·곰팡이가 자랄 수 있다고 설명합니다.</p>

<h2>한 대로 안 될 때는 어떻게 구성하나요?</h2>
<ol>
  <li><strong>습도계를 먼저 놓으세요.</strong> EPA는 집 습도가 적당한지 습도계로 확인하라고 안내합니다. 며칠 재 보면 가습이 필요한지 제습이 필요한지 숫자로 나옵니다.</li>
  <li><strong>겨울은 가습기, 장마철은 제습기로 바꿉니다.</strong> 두 기기는 방향이 반대라 같은 시간에 켤 일이 거의 없습니다. 계절별로 한 대만 꺼내 두면 공간도 크게 차지하지 않습니다.</li>
  <li><strong>가습기를 사기 전에 물 널기부터 해 보세요.</strong> 질병관리청은 젖은 수건 널기, 물 떠놓기, 화분이나 수경식물 기르기를 실내습도 유지 요령으로 듭니다.</li>
  <li><strong>환기는 따로 합니다.</strong> 질병관리청은 겨울에도 하루 3번, 10~30분 정도 환기하라고 안내합니다.</li>
</ol>
<p>가습기 위치와 방별 습도는 <a href="/guide/humidifier-humidity-placement/">가습기 습도 40%? 60%? 방마다 다른 이유와 놓는 위치</a>, 겨울 결로는 <a href="/guide/winter-condensation-dehumidifier/">겨울 결로 제습기 꼭 필요할까</a>, 공기청정까지 함께 고민 중이라면 <a href="/guide/dehumidifier-air-purifier-combo/">제습기 공기청정기 겸용, 하나로 되는 집과 따로 사야 하는 집</a>을 참고하세요.</p>

<h2>결론</h2>
<p>한 대로 가습과 제습을 다 해결하겠다는 기대는 내려놓고, 습도계로 우리 집 숫자를 먼저 확인하세요. 겨울에 40~50%가 안 나오면 가습기, 창에 물방울이 맺히거나 습도가 높게 나오면 제습·환기로 대응하는 것이 지금 확인된 자료와 맞는 방법입니다.</p>
<div class="box tip">
  <div class="bt">한 줄 정리</div>
  <p style="margin:0">✅ 가습·제습 일체형은 2014년 코웨이 사례만 확인했고 현재 판매는 미확인입니다. 습도계로 40~50%를 기준 삼아 겨울엔 가습, 습할 땐 제습을 번갈아 쓰세요.</p>
</div>

<h2>출처</h2>
<ul>
  <li>ZDNet Korea, 코웨이 제습·가습·공기청정 일체형 제품 출시(2014.08.06), <a href="https://zdnet.co.kr/view?no=20140806110724" target="_blank" rel="noopener">zdnet.co.kr</a>, 2026년 12월 2일 확인</li>
  <li>경향신문, 가습·제습 겸용 공기청정 제품 14개 모델 분석(2015.03.19), <a href="https://www.khan.co.kr/article/201503191422501" target="_blank" rel="noopener">khan.co.kr</a>, 2026년 12월 2일 확인</li>
  <li>한국소비자원 비교공감 제2025-18호 가습기, <a href="https://www.consumer.go.kr/user/ftc/consumer/cnsmrBBS/79/selectInfoRptDetail.do?infoId=A1081112" target="_blank" rel="noopener">consumer.go.kr</a>, 2026년 12월 2일 확인</li>
  <li>질병관리청 국가건강정보포털, 겨울철 한파대비 건강수칙, <a href="https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=2048" target="_blank" rel="noopener">health.kdca.go.kr</a>, 2026년 12월 2일 확인</li>
  <li>질병관리청, 건강수칙 바로알기 한파대비와 한랭질환 예방(2025.12), <a href="https://www.kdca.go.kr/bbs/kdca/263/305217/download.do" target="_blank" rel="noopener">kdca.go.kr</a>, 2026년 12월 2일 확인</li>
  <li>환경보건포털, 실내공기질 관리방법, <a href="https://www.ehtis.or.kr/cmn/sym/mnu/mpm/60001024/htmlMenuView.do" target="_blank" rel="noopener">ehtis.or.kr</a>, 2026년 12월 2일 확인</li>
  <li>US EPA, Care for Your Air: A Guide to Indoor Air Quality, <a href="https://www.epa.gov/indoor-air-quality-iaq/care-your-air-guide-indoor-air-quality" target="_blank" rel="noopener">epa.gov</a>, 2026년 12월 2일 확인</li>
  <li>Mayo Clinic, Humidifiers: Ease skin, breathing symptoms, <a href="https://www.mayoclinic.org/diseases-conditions/common-cold/in-depth/humidifiers/art-20048021" target="_blank" rel="noopener">mayoclinic.org</a>, 2026년 12월 2일 확인</li>
  <li>기계설비신문, 경동나비엔 제습 환기청정기(2025.07.22), <a href="https://www.kmecnews.co.kr/news/articleView.html?idxno=42138" target="_blank" rel="noopener">kmecnews.co.kr</a>, 2026년 12월 2일 확인</li>
</ul>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">가습 겸용 공기청정기를 검토 중이라면 가습 방식과 필터 조건부터 확인해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/jr0AXxTcNE" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 다이슨 가습 공기청정기 PH2 PH05 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">제습은 따로 맡기는 편이 맞는 집이라면 제습기 사양도 함께 비교해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inlnEip9ae" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 위닉스 뽀송 제습기 12L DXTE120-MPK 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

`,
  },
];
