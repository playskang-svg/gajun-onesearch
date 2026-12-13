// 2026-12-02 신규 글 2편: 공기청정기 전기요금·소비전력 / 청소기 소비전력
// 숫자는 한국소비자원 비교공감, 한국에너지공단 효율등급 상세 화면, LG전자 제품 사양 페이지, 한국전력 요금표에서 2026-12-02에 직접 열어 확인한 값만 썼다.

export const dec02APosts = [
  {
    slug: 'air-purifier-electricity-cost',
    category: 'common',
    date: '2026.12.02',
    reviewed: '2026년 12월 2일',
    keywords: ['공기청정기전기세', '공기청정기소비전력', '공기청정기전기요금', '공기청정기24시간', '공기청정기한달전기세'],
    title: '공기청정기 전기세, 24시간 켜 두면 한 달에 얼마? 소비자원 시험 값으로 계산',
    summary:
      '소비자원이 공기청정기 8종을 시험한 연간 전기요금(1만 4천~2만 6천 원)을 소비전력으로 되돌려 24시간 가동 기준 월 요금을 계산했습니다. 누진 구간별 요금과 필터 교체비까지 비교합니다.',
    sources: [
      { org: '한국소비자원', doc: '비교공감 제2022-18호 공기청정기 (2022.10.25)', url: 'https://www.consumer.go.kr/user/ftc/consumer/cnsmrBBS/79/selectInfoRptDetail.do?infoId=A1079346' },
      { org: '한국소비자원', doc: '소비자시대 웹진 공기청정기 8종 비교 결과 (연간 유지관리 비용 표)', url: 'https://www.kca.go.kr/webzine/board/view?div=kca_2212&linkId=486&menuId=MENU00307' },
      { org: '한국전력', doc: '주요 전기요금제도(주택용전력 요금 누진제)', url: 'https://cyber.kepco.co.kr/ckepco/front/jsp/CY/H/C/CYHCHP00206.jsp' },
    ],
    body: `
<p><strong>공기청정기를 하루 종일 켜 둬도 전기세는 한 달에 몇천 원 수준입니다.</strong> 한국소비자원이 시험한 8개 제품의 연간 전기요금(1만 4천~2만 6천 원)을 24시간 가동으로 늘려 계산하면 한 달 약 3,800~7,100원입니다.</p>
<p>소비자원 자료(2022년 10월 발표)는 2026년 12월 2일에 확인했고, 8개 모두 정격풍량(최대풍량) 기준 값입니다.</p>

<h2>소비자원은 공기청정기 전기요금을 얼마로 봤나요?</h2>
<p>정격풍량으로 하루 7.2시간, 1kWh당 160원(효율관리기자재 운용규정 기준)을 적용한 연간 전기요금입니다.</p>
<div class="tscroll">
<table>
  <tr><th>제품</th><th>연간 전기요금</th><th>필터 교체비(1년마다 교체 가정)</th><th>권장 교체주기</th></tr>
  <tr><td>샤오미 AC-M13-SC</td><td>14,000원</td><td>59,000원</td><td>10~14개월</td></tr>
  <tr><td>쿠쿠 AC-20T20FWH</td><td>15,000원</td><td>54,200원</td><td>12개월</td></tr>
  <tr><td>SK매직 ACL-20U1C</td><td>15,000원</td><td>120,000원</td><td>12개월</td></tr>
  <tr><td>위닉스 APRM833-JWK</td><td>16,000원</td><td>89,000원</td><td>6~12개월</td></tr>
  <tr><td>삼성 AX070B812SND</td><td>17,000원</td><td>87,000원</td><td>6~12개월</td></tr>
  <tr><td>LG AS202NBHA</td><td>17,000원</td><td>75,000원</td><td>12개월</td></tr>
  <tr><td>코웨이 AP-2021A</td><td>21,000원</td><td>91,000원</td><td>12개월</td></tr>
  <tr><td>위니아 WPA25D0XSW</td><td>26,000원</td><td>65,000원</td><td>6~12개월</td></tr>
</table>
</div>
<p>전기요금은 제품 간 약 1.9배 차이였습니다. 필터 교체비(5만 4천~12만 원)가 전기요금보다 커서 유지비는 필터에서 더 갈립니다. 필터 선택은 <a href="/guide/air-purifier-compatible-filter-guide/">공기청정기 호환 필터 가이드</a>에 있습니다.</p>

<h2>소비전력은 몇 W로 볼 수 있나요?</h2>
<p>소비자원 자료에 소비전력 표가 없어 전기요금을 되돌려 계산했습니다. 7.2시간·160원 기준이라는 소비자원 설명을 전제로 한 역산입니다.</p>
<div class="tscroll">
<table>
  <tr><th>단계</th><th>가장 싼 제품(14,000원)</th><th>가장 비싼 제품(26,000원)</th></tr>
  <tr><td>연 사용량 = 연 요금 ÷ 160원</td><td>87.5kWh</td><td>162.5kWh</td></tr>
  <tr><td>연 가동시간 = 7.2시간 × 365일</td><td>2,628시간</td><td>2,628시간</td></tr>
  <tr><td>평균 소비전력 = 연 사용량 ÷ 가동시간</td><td>약 33W</td><td>약 62W</td></tr>
</table>
</div>
<p>최대풍량 기준 33~62W입니다. 약풍·자동모드 값은 확인하지 못해, 아래 계산은 <strong>최대풍량으로 하루 종일 돌린다는 가장 높게 잡은 경우</strong>에 가깝습니다.</p>

<h2>24시간 켜 두면 한 달 전기세는 얼마인가요?</h2>
<p>평균 소비전력 × 24시간 × 30일이면 한 달 약 24kWh(33W), 약 44.5kWh(62W)입니다.</p>
<p>구간 단가는 한국전력 주택용 저압 전력량요금(120.0원, 214.6원, 307.3원/kWh)이고, 기본요금·기후환경요금·연료비조정요금·부가세는 넣지 않았습니다.</p>
<div class="tscroll">
<table>
  <tr><th>적용 단가</th><th>33W 제품(월 24kWh)</th><th>62W 제품(월 44.5kWh)</th></tr>
  <tr><td>160원 (소비자원 환산 단가)</td><td>약 3,840원</td><td>약 7,120원</td></tr>
  <tr><td>120.0원 (처음 200kWh 구간)</td><td>약 2,880원</td><td>약 5,340원</td></tr>
  <tr><td>214.6원 (201~400kWh 구간)</td><td>약 5,140원</td><td>약 9,550원</td></tr>
  <tr><td>307.3원 (400kWh 초과 구간)</td><td>약 7,370원</td><td>약 13,680원</td></tr>
</table>
</div>
<p>집 전체 사용량이 400kWh를 넘으면 공기청정기 전기도 가장 비싼 단가로 계산됩니다. 한전 요금표는 2026년 12월 2일 확인, 기타계절(1~6월, 9~12월) 기준입니다. 겨울에는 1,000kWh 초과분에만 736.2원이 붙습니다.</p>

<h2>그래도 줄이고 싶다면 무엇을 보면 되나요?</h2>
<ul>
  <li><strong>에너지소비효율등급 라벨의 연간 에너지비용</strong>: 소비자원도 구매 시 확인하라고 안내합니다. 같은 면적용이면 낮은 쪽이 유리합니다.</li>
  <li><strong>면적당 비용</strong>: 소비자원이 낸 1㎡당 연간 비용은 위닉스 193원으로 가장 낮고 위니아 305원으로 가장 높았습니다. 작은 제품이 싸 보여도 면적당으로는 다를 수 있습니다.</li>
  <li><strong>겸용 제품</strong>: 공기청정과 제습이 따로 전기를 써서 <a href="/guide/dehumidifier-air-purifier-combo/">제습기 공기청정기 겸용 글</a>에서 나눠 계산했습니다.</li>
</ul>

<h2>결론</h2>
<p>24시간 최대풍량으로 돌려도 한 달 약 3,800~7,100원(소비자원 단가)이고, 상위 구간 단가가 붙으면 최대 약 1만 3천 원대입니다. 끄기보다 필터 교체비와 표준사용면적을 먼저 따지세요.</p>
<div class="box tip">
  <div class="bt">한 줄 정리</div>
  <p style="margin:0">✅ 소비자원 시험 8종의 연 전기요금은 1.4만~2.6만 원(7.2시간·160원 기준). 24시간 최대풍량 가정 시 월 약 3,800~7,100원이며, 필터 교체비(연 5.4만~12만 원)가 더 큽니다.</p>
</div>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">소비전력 표기를 확인했다면 공기청정기 적용 면적과 운전 모드도 함께 살펴보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inli9jd9tA" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 LG전자 퓨리케어 360도 Hit 공기청정기 AS186HWWA 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">작은 방용 미니 공기청정기의 소비전력 표기도 비교해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inljnIvNOC" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 필립스 미니 공기청정기 600 시리즈 AC0650 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

`,
  },
  {
    slug: 'vacuum-cleaner-power-consumption',
    category: 'cleaner',
    date: '2026.12.02',
    reviewed: '2026년 12월 2일',
    keywords: ['청소기소비전력', '청소기소비전력w', '청소기전기세', '유선청소기소비전력', '무선청소기전기요금', '로봇청소기전기요금'],
    title: '청소기 소비전력은 몇 W? 유선·무선·로봇 전기세를 공식 사양으로 계산',
    summary:
      '유선 청소기는 에너지공단 목록의 측정 소비전력(예: 1,226.9W), 무선 청소기는 LG전자 사양(정격 400W)으로 한 번 돌릴 때 전기요금을 계산했습니다. 로봇청소기는 공식 값을 찾지 못한 부분을 구분해 적었습니다.',
    sources: [
      { org: '한국에너지공단', doc: '효율등급 제품검색: 전기진공청소기 상세(롯데하이마트 CC-2D10B16)', url: 'https://eep.energy.or.kr/certification/certi_view_115.aspx?no=265260002' },
      { org: 'LG전자', doc: '코드제로 오브제컬렉션 A9 AX920BWE 제품 사양', url: 'https://www.lge.co.kr/product/vacuum-cleaners/ax920bwe-bkor1' },
      { org: '한국전력', doc: '주요 전기요금제도(주택용전력 요금 누진제)', url: 'https://cyber.kepco.co.kr/ckepco/front/jsp/CY/H/C/CYHCHP00206.jsp' },
    ],
    body: `
<p><strong>유선 청소기는 대체로 1,000W를 넘는 전력을 쓰지만, 한 번 돌리는 데 드는 전기요금은 몇십 원 수준입니다.</strong> 한국에너지공단 효율등급 화면에서 확인한 모델의 측정 소비전력은 1,226.9W였고, 10분 청소하면 약 33원(1kWh당 160원 환산)입니다.</p>
<p>무선 청소기는 LG전자 사양 페이지의 정격소비전력 400W로 계산했습니다. 값은 모두 2026년 12월 2일에 확인했습니다.</p>

<h2>유선 청소기 소비전력은 몇 W인가요?</h2>
<p>한국에너지공단 효율등급 제품검색에는 전기진공청소기의 측정 소비전력과 최대 흡입일률이 신고된 대로 올라옵니다. 확인한 모델(롯데하이마트 CC-2D10B16, 수입, 한국산업기술시험원 시험)의 값입니다.</p>
<div class="tscroll">
<table>
  <tr><th>항목</th><th>값</th></tr>
  <tr><td>측정 소비전력</td><td>1,226.9W</td></tr>
  <tr><td>최대 흡입일률</td><td>326.2W</td></tr>
  <tr><td>연간 에너지비용(화면 표기)</td><td>13,000원</td></tr>
  <tr><td>효율등급</td><td>4등급</td></tr>
</table>
</div>
<p>한 대의 값이라 모든 유선 청소기가 이렇지는 않습니다. 다른 모델 범위는 <a href="/guide/vacuum-type-guide/">로봇청소기·무선청소기 시험 정리 글</a>에 있습니다.</p>
<p>소비전력과 흡입력 W는 서로 다른 숫자입니다(<a href="/guide/vacuum-spec-reading/">청소기 흡입력 단위 글</a>). 이 모델도 1,226.9W 중 흡입일률은 326.2W입니다.</p>

<h2>한 번 돌릴 때와 한 달 전기요금은 얼마인가요?</h2>
<p>소비전력(kW) × 사용시간(h) = 사용량(kWh)입니다. 위 모델 1.2269kW에 소비자원 환산 단가 160원/kWh를 적용했고, 청소 시간은 가정값입니다.</p>
<div class="tscroll">
<table>
  <tr><th>청소 시간</th><th>사용량</th><th>요금(160원)</th><th>매일, 30일</th></tr>
  <tr><td>10분</td><td>0.2045kWh</td><td>약 33원</td><td>약 980원</td></tr>
  <tr><td>30분</td><td>0.6135kWh</td><td>약 98원</td><td>약 2,950원</td></tr>
</table>
</div>
<p>하루 30분씩 한 달이면 18.4kWh입니다. 한전 전력량요금만 곱하면 120.0원 구간 약 2,210원, 214.6원 구간 약 3,950원, 307.3원 구간 약 5,650원입니다(기본요금·부가세 등 제외).</p>
<p>화면의 연간 에너지비용 13,000원을 160원으로 나누면 연 약 81kWh, 이 모델로는 연 약 66시간(하루 약 11분)입니다. 산정 시간 조건은 화면에 없어 이 역산은 가정입니다.</p>

<h2>무선 청소기는 전기를 덜 쓰나요?</h2>
<p>무선은 소비전력이 아니라 충전 전력량이 요금을 정합니다. 에너지공단 효율등급 대상이 아니어서 LG 코드제로 오브제컬렉션 A9(AX920BWE) 사양 페이지에도 효율등급이 "해당없음"입니다. 같은 페이지 값입니다.</p>
<ul>
  <li>정격소비전력 400W, 터보 모드 최대소비전력 750W, 정격전압 25.2V(DC)</li>
  <li>싱글 배터리 표준모드 최대 30분, 강모드 10분, 터보모드 6분(흡입구 미장착 기준)</li>
  <li>싱글 배터리 최소 충전시간 240분</li>
</ul>
<p>충전 전력량은 사양에 없습니다. 정격 400W로 30분이면 0.2kWh, 160원 기준 약 32원이고, 터보 750W로 6분은 0.075kWh, 약 12원입니다. <strong>충전 손실을 뺀 상한에 가까운 어림값</strong>이며 제조사 공개값이 아닙니다.</p>
<p>올인원타워 항목의 소비전력 1,600W(청소시)와 먼지통 비우기 30초는 페이지에 설명이 없어 어느 동작의 값인지 확정하지 않았습니다.</p>

<h2>로봇청소기는 얼마나 드나요?</h2>
<p>로봇청소기의 공식 소비전력량(kWh)은 확인하지 못했습니다. 본체와 스테이션 값이 따로 있고, 물걸레 건조 같은 스테이션 기능도 전기를 써서 W 하나로는 계산이 안 됩니다.</p>
<p>월 사용량 = 1회 충전 전력량 + 스테이션 사용량(건조·세척) + 대기전력입니다. 설명서에 kWh 표가 없으면 전력 측정 플러그로 하루치를 재세요. 예를 들어 60W를 1시간, 30일 쓰면 1.8kWh, 160원 기준 288원입니다(계산법을 보여 주는 가정값).</p>

<h2>결론</h2>
<p>유선 청소기는 하루 30분 기준 월 약 2,950원(160원 환산), 무선은 한 번 충전분이 수십 원 수준입니다. 전기세보다 흡입력과 배터리 조건을 보는 편이 의미가 크고, 로봇청소기는 스테이션 사용량을 따로 확인해야 합니다.</p>
<div class="box tip">
  <div class="bt">한 줄 정리</div>
  <p style="margin:0">✅ 에너지공단 확인 모델 1,226.9W로 10분 청소 약 33원, 하루 30분·30일 약 2,950원(160원 환산). 무선은 정격 400W 기준 상한 어림 1회 약 32원, 로봇청소기는 공식 kWh 미확인.</p>
</div>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">소비전력 표기를 확인했다면 무선 스틱청소기 사양과 맞춰 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inlnaZIVoa" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 비브르 스톰파워 무선 스틱 청소기 V25000 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">로봇청소기의 충전·운전 조건도 함께 확인해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inlweGwAOy" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 로보락 S10 MaxV Ultra 로봇청소기 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

`,
  },
];
