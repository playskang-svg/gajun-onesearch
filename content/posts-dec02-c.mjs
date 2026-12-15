// 2026-12-02 신규 글 2편 (gajun 포크 C): 오일 라디에이터 전기요금 계산 · 스타일러 살균 코스 vs 표준 코스
// 숫자는 한전 요금표(2026-12-02 확인), 신일 설명서, 한국소비자원 의류관리기 시험, LG전자 제품·고객지원 페이지에서 확인한 값만 사용.

export const dec02CPosts = [
  {
    slug: 'oil-radiator-electricity-cost',
    category: 'common',
    date: '2026.12.02',
    keywords: ['라디에이터전기요금', '오일히터전기세', '라디에이터전기세', '3000w라디에이터전기료', '전기히터전기요금계산'],
    title: '오일 라디에이터 전기요금, 3000W 하루 6시간 30일 켜면 얼마 나올까 (2026년 12월 기준)',
    summary:
      '3000W 라디에이터를 하루 6시간 한 달 켜면 540kWh가 추가됩니다. 소비전력(W)과 하루 사용시간으로 추가 사용량을 구하고, 2026년 12월 한전 주택용 누진 구간에 넣어 한 달 청구액이 얼마나 늘어나는지 계산표로 정리했습니다.',
    body: `
<p><strong>3000W 오일 라디에이터를 하루 6시간씩 30일 켜면 한 달에 540kWh를 더 씁니다. 평소 월 250kWh 집은 청구액이 약 44,880원에서 약 231,170원으로 18만 6천 원쯤 늘어납니다.</strong><br>
2026년 12월 2일 한국전력 주택용 저압 요금표 기준, 자동 온도조절로 멈추는 시간을 빼지 않은 최대치입니다.</p>

<div class="box tip">
  <div class="bt">3줄 요약</div>
  <p style="margin:0">① 추가 사용량(kWh) = 소비전력(W) ÷ 1000 × 하루 시간 × 30일<br>② 12월 주택용은 200kWh, 400kWh에서 구간이 바뀌고, 400kWh를 넘으면 기본요금도 7,300원<br>③ 7핀 1,500W 하루 4시간만 켜도 평소 250kWh 집은 약 5만 6천 원 증가</p>
</div>

<h2>라디에이터 소비전력은 몇 W를 기준으로 계산하나요?</h2>
<p>신일 사용설명서 기준 5핀 1,005W, 7핀 1,500W, 11핀 2,100W, 15핀 2,800W와 3,000W입니다. 다나와·컴퓨존에도 7핀(SER-K15LT, SER-K15LM)은 1,500W입니다.</p>
<p>같은 7핀도 모델마다 다르니 상세페이지의 W를 확인하세요. 요금은 핀 수가 아니라 W가 정합니다.</p>

<h2>한 달에 kWh를 얼마나 더 쓰게 되나요?</h2>
<p>정격 소비전력으로 계속 가열했다고 가정한 30일 추가 사용량입니다.</p>
<div class="tscroll">
<table>
  <tr><th>소비전력</th><th>하루 2시간</th><th>하루 4시간</th><th>하루 6시간</th><th>하루 8시간</th></tr>
  <tr><td>1,000W (5핀급)</td><td>60kWh</td><td>120kWh</td><td>180kWh</td><td>240kWh</td></tr>
  <tr><td>1,500W (7핀급)</td><td>90kWh</td><td>180kWh</td><td>270kWh</td><td>360kWh</td></tr>
  <tr><td>3,000W (15핀급)</td><td>180kWh</td><td>360kWh</td><td>540kWh</td><td>720kWh</td></tr>
</table>
</div>

<h2>2026년 12월 누진 구간에 넣으면 청구액은 얼마가 되나요?</h2>
<p>1~6월·9~12월 주택용 저압 요금입니다.</p>
<ul>
  <li>200kWh 이하: 기본요금 910원, kWh당 120.0원</li>
  <li>201~400kWh: 1,600원, 214.6원</li>
  <li>400kWh 초과: 7,300원, 307.3원</li>
</ul>
<p>여기에 기후환경요금 kWh당 9원, 2026년 4분기 연료비조정요금 kWh당 5원, 부가세 10%, 전력산업기반기금 2.7%가 붙습니다. 이 방식의 200, 300, 350, 400, 500kWh 청구액(31,220원, 57,760원, 70,640원, 83,530원, 126,160원)이 공개된 계산 예시와 일치합니다.</p>
<div class="tscroll">
<table>
  <tr><th>추가 사용</th><th>평소 150kWh 집<br>(평소 23,670원)</th><th>평소 250kWh 집<br>(평소 44,880원)</th></tr>
  <tr><td>1,500W 하루 2시간 (90kWh)</td><td>42,300원 (+18,630원)</td><td>68,070원 (+23,190원)</td></tr>
  <tr><td>1,500W 하루 4시간 (180kWh)</td><td>65,490원 (+41,820원)</td><td>100,810원 (+55,930원)</td></tr>
  <tr><td>1,500W 하루 6시간 (270kWh)</td><td>97,190원 (+73,520원)</td><td>133,400원 (+88,520원)</td></tr>
  <tr><td>1,500W 하루 8시간 (360kWh)</td><td>129,770원 (+106,100원)</td><td>165,990원 (+121,110원)</td></tr>
  <tr><td>3,000W 하루 6시간 (540kWh)</td><td>194,960원 (+171,290원)</td><td>231,170원 (+186,290원)</td></tr>
</table>
</div>
<p>복지할인, 검침일수, 아파트 관리비 배분은 반영하지 않았고, 평소 사용량은 가정값입니다.</p>

<h2>같은 시간을 켜도 집마다 차이가 큰 이유는 무엇인가요?</h2>
<p>누진 구간 때문입니다. 400kWh 초과 구간의 추가 1kWh는 부가세와 기금까지 약 360원이라, 1,500W를 한 시간 켜면 약 540원입니다. 200kWh 이하 구간에서는 같은 한 시간이 약 230원입니다(위 요금 항목으로 계산). 구간을 넘으면 기본요금도 바뀌어 실제 차이는 더 큽니다.</p>
<p>12~2월에 한 달 1,000kWh를 넘기면 넘은 몫에 슈퍼유저 단가(저압 736.2원)가 붙습니다.</p>

<h2>표의 금액보다 실제는 줄어들 수 있나요?</h2>
<p>줄어들 수 있습니다. 설정 온도에 닿으면 가열을 줄이거나 멈추기 때문입니다. 얼마나 줄지는 방 크기·단열·외기 온도에 따라 다르고 공식 시험 자료가 없어 넣지 않았습니다.</p>
<p>표는 상한값으로 보고, 스마트 플러그나 검침 사용량으로 한 주 정도 재 보세요.</p>
<p>함께 보기: <a href="/guide/electric-heater-types-guide/">전기히터 난방기 5종 비교</a>, <a href="/guide/heating-mat-compare/">전기장판·카본매트 차이</a>, <a href="/guide/electricity-cost/">가전 전기요금 계산법</a></p>

<div class="box tip">
  <div class="bt">제휴 링크 안내</div>
  <p style="margin:0">아래 링크는 네이버 쇼핑 커넥트 활동의 일환으로, 구매가 이뤄지면 일정액의 수수료를 받을 수 있는 링크입니다. 구매자가 내는 가격은 달라지지 않습니다.</p>
</div>
<p>사기 전에 소비전력(W)과 타이머 유무를 확인하세요. 신일N위시웨이 7핀 24시간 타이머 라디에이터는 2026년 12월 2일 표시가 68,000원이었습니다(가격 수시 변동).</p>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">난방기를 새로 장만한다면 소비전력(W)과 타이머·과열 차단 기능부터 제품 상세에서 확인해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inltRl5mDc" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 포첸 2단 쿼츠 히터 LM-FH700 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<p style="text-align:center;margin:18px 0"><a href="https://naver.me/x4lSN16s" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="네이버 쇼핑에서 신일 7핀 오일 라디에이터 소비전력과 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

<h2>결론</h2>
<div class="box tip">
  <div class="bt">한 줄 정리</div>
  <p style="margin:0">✅ 추가 kWh = W ÷ 1000 × 하루 시간 × 30일. 250kWh 집 기준 1,500W 하루 4시간은 약 +55,930원, 3,000W 하루 6시간은 약 +186,290원입니다(2026년 12월, 저압, 정격 계속 가열 가정).</p>
</div>

<h2>출처</h2>
<ul>
  <li>한전ON, 주택용(저압/고압) 전기요금표 — <a href="https://online.kepco.co.kr/PRM005D00" target="_blank" rel="noopener">online.kepco.co.kr</a> (2026년 12월 2일 확인)</li>
  <li>한국전력 2026년 4분기 연료비조정단가 +5원, 기후환경요금 kWh당 9원 — 한전 공지(2026년 9월 21일 발표) 및 요금 계산 예시 <a href="https://geullin.kr/jeongiyogeum" target="_blank" rel="noopener">geullin.kr</a> (2026년 12월 2일 확인)</li>
  <li>신일 라디에이터 사용 설명서(소비전력 핀 수별 표기) — <a href="https://www.shinil.co.kr" target="_blank" rel="noopener">shinil.co.kr</a> (2026년 12월 2일 확인)</li>
  <li>다나와 신일 전기 라디에이터 상품정보(SER-K15LT·K15LM 1500W) — <a href="https://search.danawa.com/dsearch.php?query=%EC%8B%A0%EC%9D%BC%20%EC%A0%84%EA%B8%B0%20%EB%9D%BC%EB%94%94%EC%97%90%EC%9D%B4%ED%84%B0" target="_blank" rel="noopener">danawa.com</a> (2026년 12월 2일 확인)</li>
</ul>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">난방 방식별 전기요금을 비교 중이라면 쿼츠 히터 소비전력 표기도 확인해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inltRl5mDc" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 포첸 2단 쿼츠 히터 LM-FH700 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

`,
  },

  {
    slug: 'styler-sterilize-vs-standard-course',
    category: 'washer',
    date: '2026.12.02',
    keywords: ['스타일러살균코스', '스타일러표준코스차이', '스타일러살균표준차이', '스타일러바이러스코스', '의류관리기살균코스'],
    title: '스타일러 살균 코스와 표준 코스 차이, 시간·스팀·언제 쓰는지 (2026년 12월)',
    summary:
      '스타일러 표준 코스는 구김과 냄새를 정리하는 짧은 코스이고, 살균·바이러스 코스는 스팀과 열을 더 오래 써서 시간이 길어집니다. LG전자 안내와 한국소비자원 시험에서 확인된 시간·유지 조건만 모아, 어떤 옷에 어떤 코스를 쓰면 되는지 정리했습니다.',
    body: `
<p><strong>스타일러 표준 코스는 입은 옷의 구김과 냄새를 정리하는 짧은 코스이고, 살균 코스는 스팀과 열로 세균을 줄이려고 시간을 늘린 코스입니다.</strong><br>
LG전자 2026년형 3벌 모델 기준 표준 스타일링 29분, 표준 살균 64분입니다. 바이러스 코스는 예열 35분이 더 붙습니다(LG 고객지원). 자료는 2026년 12월 2일 확인했습니다.</p>

<div class="box tip">
  <div class="bt">3줄 요약</div>
  <p style="margin:0">① 매일 입은 옷은 표준 스타일링, 아이 옷·침구·오랜만에 꺼낸 옷은 살균 코스.<br>② 소비자원 시험에서 표준 코스도 시험균 4종·냄새 물질을 99% 이상 줄였습니다(살균 코스는 미시험).<br>③ 바이러스 코스는 모피·가죽·캐시미어·울·시폰·리넨 같은 섬세한 옷을 손상시킬 수 있습니다.</p>
</div>

<h2>표준 코스와 살균 코스는 무엇이 다른가요?</h2>
<div class="tscroll">
<table>
  <tr><th>코스</th><th>확인된 시간</th><th>작동 방식·시험 결과</th></tr>
  <tr><td>표준 스타일링</td><td>LG 3벌 2026년형 29분, 소비자원 시험 SC5MSR82S(5벌) 31분</td><td>스팀과 바람으로 구김을 완화하고 냄새를 줄입니다. 소비자원 시험에서 구김 제거는 2.5~3.0등급(5등급 기준) 보통 수준</td></tr>
  <tr><td>표준 살균(스팀 살균)</td><td>LG 3벌 2026년형 64분</td><td>LG는 KATRI시험연구원에서 셔츠 1벌 조건으로 유해 세균 9종 99.99% 살균을 시험했다고 안내합니다(사용 환경에 따라 달라질 수 있음)</td></tr>
  <tr><td>바이러스</td><td>표준 살균 대비 예열 35분 추가(LG 고객지원)</td><td>내부 온도를 60도 이상으로 10분 이상 유지, 스팀도 표준 대비 더 분출. LG 안내 기준 인플루엔자 99%, 코로나(MHV) 99%, 아데노 95% 제거(2017년 서울대 산학 시험)</td></tr>
</table>
</div>
<p>시간은 모델과 옷의 양에 따라 다릅니다. 5벌 SC5MBR42S 제품 페이지에는 코스 종류(스타일링 강력·표준·급속, 스팀 위생살균 표준·바이러스)만 있고 시간은 없었습니다.</p>

<h2>표준 코스만 써도 살균이 되나요?</h2>
<p>한국소비자원 의류관리기 3종(삼성·LG·코웨이) 시험(2026년 9월 16일)에서 표준스타일링 코스는 담배·땀 냄새 물질과 시험균 4종(황색포도상구균, 대장균, 폐렴간균, 녹농균)을 모두 99% 이상 줄였습니다. 코스 시간은 LG 31분, 삼성 37분, 코웨이 45분이었습니다.</p>
<p>살균 코스가 얼마나 더 나은지 보여 주는 시험 자료는 찾지 못했습니다. LG의 99.99%와 소비자원의 99% 이상은 기관·균주·방법이 달라 비교할 수 없습니다.</p>

<h2>상황별로 어떤 코스를 쓰면 되나요?</h2>
<div class="tscroll">
<table>
  <tr><th>상황</th><th>코스 선택 기준</th></tr>
  <tr><td>출근복·외투의 구김과 냄새</td><td>표준 스타일링이면 충분한 경우가 대부분입니다. 29~45분 안팎</td></tr>
  <tr><td>아이 옷, 인형, 침구, 오랜만에 꺼낸 옷</td><td>살균 코스(LG는 아기옷·인형·침구 살균 다운로드 코스도 안내). 시간이 길어 저녁에 걸어 두는 편이 편합니다</td></tr>
  <tr><td>가족이 감기·독감을 앓은 뒤</td><td>바이러스 코스를 봅니다. 예열이 길어 총 시간이 가장 깁니다</td></tr>
  <tr><td>모피·가죽·캐시미어·울·시폰·리넨</td><td>LG 고객지원은 위생 살균 코스가 모두 스팀을 쓰므로 이런 섬세 의류는 변형·변색될 수 있다고 안내합니다. 케어라벨 확인이 먼저입니다</td></tr>
</table>
</div>

<h2>살균 코스는 전기를 얼마나 더 쓰나요?</h2>
<p>확인되지 않았습니다. 소비자원은 최대용량 표준스타일링 코스만 332~397Wh로 측정했고, 살균·바이러스 코스 전력량은 공개된 값이 없습니다. 참고로 LG는 SC5MBR42S 스팀 출력을 1단 600W·880W, 2단 1,480W로 안내합니다.</p>
<p>표준 코스 전기요금은 <a href="/guide/air-styler-electricity-cost/">스타일러 전기요금 글</a>, 용량과 설치 공간은 <a href="/guide/air-styler-guide/">스타일러 선택 가이드</a>에 있습니다.</p>

<div class="box tip">
  <div class="bt">제휴 링크 안내</div>
  <p style="margin:0">아래 링크는 네이버 쇼핑 커넥트 활동의 일환으로, 구매가 이뤄지면 일정액의 수수료를 받을 수 있는 링크입니다. 구매자가 내는 가격은 달라지지 않습니다.</p>
</div>
<p>구매 전에 쓸 코스(살균·바이러스·아기옷)와 소요시간 표기를 확인하세요. LG 스타일러 5벌(SC5MBR42S)은 2026년 12월 2일 표시가 1,548,000원이었습니다(가격 수시 변동).</p>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">스타일러를 고른다면 용량(벌 수)과 살균 코스 구성부터 제품 상세에서 확인해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inlwHKHPEa" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 LG전자 오브제컬렉션 스타일러 SC5MBR4ES 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<p style="text-align:center;margin:18px 0"><a href="https://naver.me/5l2vckVz" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="네이버 쇼핑에서 LG 스타일러 5벌 코스 구성과 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

<h2>결론</h2>
<p>살균·바이러스 코스는 아이 옷·침구·아픈 뒤의 옷처럼 이유가 있을 때 쓰세요. 제조사 시험 문구는 제조사 시험으로 읽어야 합니다.</p>
<div class="box tip">
  <div class="bt">한 줄 정리</div>
  <p style="margin:0">✅ 표준 스타일링 29~45분(구김·냄새), 표준 살균 64분(LG 3벌 2026년형), 바이러스 코스는 예열 35분 추가. 섬세 의류는 바이러스 코스 전에 케어라벨을 확인하세요.</p>
</div>

<h2>출처</h2>
<ul>
  <li>한국소비자원, 「의류관리기 품질비교 시험평가 결과」 비교공감 제2026-15호(2026년 9월 16일) — <a href="https://www.consumer.go.kr/user/ftc/consumer/cnsmrBBS/79/selectInfoRptDetail.do?infoId=A1081416" target="_blank" rel="noopener">consumer.go.kr</a> (2026년 12월 2일 확인)</li>
  <li>LG전자, LG 스타일러 오브제컬렉션 3벌(2026 NEW) 제품 페이지, 표준 스타일링 29분·표준 살균 64분 — <a href="https://www.lge.co.kr/product/lg-styler/sc3gne52" target="_blank" rel="noopener">lge.co.kr</a> (2026년 12월 2일 확인)</li>
  <li>LG전자, LG 스타일러 AI 오브제컬렉션 SC5MBR42S 제품 페이지(코스 구성, 스팀 출력) — <a href="https://www.lge.co.kr/product/lg-styler/sc5mbr42s" target="_blank" rel="noopener">lge.co.kr</a> (2026년 12월 2일 확인)</li>
  <li>LG전자 고객지원, 「바이러스 코스가 궁금해요」(2026년 5월 29일) — <a href="https://www.lge.co.kr/support/solutions-20151457987736" target="_blank" rel="noopener">lge.co.kr</a> (2026년 12월 2일 확인)</li>
</ul>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">코스 차이를 확인했다면 스타일러 용량과 설치 조건도 함께 살펴보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inlwHKHPEa" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 LG전자 오브제컬렉션 스타일러 SC5MBR4ES 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

`,
  },
];
