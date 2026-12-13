// 2026-12-05 신규 글 2편: 오방난로 전기세 · 욕실 온풍기 전기세
// 계산 기준은 oil-radiator-electricity-cost(2026-12-02)와 같다: 한전 주택용 저압 기타계절 요금표,
// 기후환경요금 9원, 2026년 4분기 연료비조정단가 +5원, 부가세 10%(반올림), 전력산업기반기금 2.7%(10원 미만 버림), 청구액 10원 미만 버림.
// 소비전력·설치 조건은 신일전자 사용설명서·카탈로그, 힘펠 휴젠뜨3 제품 자료, 한국전기설비규정(KEC) 234.5에서 확인한 값만 사용.

export const dec05Posts = [
  {
    slug: 'obang-heater-electricity-cost',
    category: 'common',
    date: '2026.12.05',
    keywords: ['오방난로전기세', '오방난로전기요금', '오방난로하루8시간', '오방난로소비전력', '오방향전기히터전기세'],
    title: '오방난로 전기세, 하루 8시간 틀면 한 달 얼마? (2026년 12월 기준)',
    summary:
      '2,000W 오방난로를 하루 8시간 한 달 켜면 480kWh가 늘고, 평소 250kWh 쓰는 집은 청구액이 약 16만 4천 원 오릅니다. 켜는 면 수(W)와 시간별 한 달 요금을 2026년 12월 한전 누진 요금으로 계산했습니다.',
    body: `
<p><strong>오방난로를 2,000W로 하루 8시간씩 30일 켜면 한 달에 480kWh를 더 씁니다. 평소 월 250kWh 집은 청구액이 약 44,880원에서 약 209,440원으로 16만 4천 원 넘게 늘어납니다.</strong><br>
한 면만 700W로 켜면 168kWh, 약 51,590원입니다.</p>
<p>2026년 12월 5일 한국전력 주택용 저압 요금표 기준, 온도조절로 멈추는 시간을 빼지 않은 최대치입니다.</p>

<div class="box tip">
  <div class="bt">3줄 요약</div>
  <p style="margin:0">① 한 달 추가 사용량(kWh) = 켠 면의 W 합 ÷ 1000 × 하루 시간 × 30일입니다.<br>② 12월 주택용 저압은 200kWh, 400kWh에서 구간이 바뀌고, 400kWh를 넘으면 기본요금이 7,300원, 단가가 307.3원으로 오릅니다.<br>③ 오방난로는 면을 골라 켤 수 있으니, 혼자 있을 때 한 면만 켜는 습관이 요금을 가장 크게 줄입니다.</p>
</div>


<p class="aff-lead" style="margin:18px 0 4px;text-align:center">오방난로는 면별 소비전력과 넘어짐 차단 기능을 상세 사양에서 확인하세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/jm6l2uzzYi" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 오방향 전기난로 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<h2>오방난로 소비전력은 몇 W인가요?</h2>
<p>오방난로는 다섯 방향에 발열체를 둔 전기난로입니다. 신일전자 원통형(SEH-HW2800HS, SEH-KR2825B) 설명서 기준 옆면 한 면 700W, 윗면 500W이고 면마다 따로 켭니다. 최대 소비전력은 2,800W입니다.</p>
<p>신일 2025년 겨울 카탈로그의 석영관 히터 SEH-Y1850EM은 1,850W입니다. 내 제품의 면당 W는 설명서나 정격 라벨에서 확인하세요.</p>

<h2>하루 4·6·8시간 켜면 한 달에 몇 kWh를 쓰나요?</h2>
<p>정격 소비전력으로 계속 발열한다고 가정한 30일 추가 사용량입니다.</p>
<div class="tscroll">
<table>
  <tr><th>켠 면(소비전력)</th><th>하루 4시간</th><th>하루 6시간</th><th>하루 8시간</th></tr>
  <tr><td>한 면 (700W)</td><td>84kWh</td><td>126kWh</td><td>168kWh</td></tr>
  <tr><td>두 면 (1,400W)</td><td>168kWh</td><td>252kWh</td><td>336kWh</td></tr>
  <tr><td>2,000W급</td><td>240kWh</td><td>360kWh</td><td>480kWh</td></tr>
  <tr><td>최대 (2,800W)</td><td>336kWh</td><td>504kWh</td><td>672kWh</td></tr>
</table>
</div>
<p>2,000W 하루 8시간이면 하루 16kWh, 평소 250kWh 집의 세 배 가까이입니다.</p>

<h2>하루 8시간 켜면 고지서는 얼마가 되나요?</h2>
<p>12월은 기타계절(1~6월, 9~12월) 요금입니다.</p>
<ul>
  <li>200kWh 이하: 기본요금 910원, kWh당 120.0원</li>
  <li>201~400kWh: 1,600원, 214.6원</li>
  <li>400kWh 초과: 7,300원, 307.3원</li>
</ul>
<p>여기에 기후환경요금 kWh당 9원, 2026년 4분기 연료비조정단가 kWh당 5원, 부가세 10%, 전력산업기반기금 2.7%를 더했습니다. 200kWh 31,220원, 400kWh 83,530원으로 <a href="/guide/oil-radiator-electricity-cost/">오일 라디에이터 전기요금 글</a>과 같은 기준입니다.</p>
<div class="tscroll">
<table>
  <tr><th>사용 조건 (30일)</th><th>평소 150kWh 집<br>(평소 23,670원)</th><th>평소 250kWh 집<br>(평소 44,880원)</th></tr>
  <tr><td>한 면 700W, 하루 4시간</td><td>40,750원 (+17,080원)</td><td>66,520원 (+21,640원)</td></tr>
  <tr><td>한 면 700W, 하루 8시간</td><td>62,400원 (+38,730원)</td><td>96,470원 (+51,590원)</td></tr>
  <tr><td>두 면 1,400W, 하루 8시간</td><td>121,090원 (+97,420원)</td><td>157,290원 (+112,410원)</td></tr>
  <tr><td>2,000W, 하루 4시간</td><td>80,940원 (+57,270원)</td><td>122,540원 (+77,660원)</td></tr>
  <tr><td>2,000W, 하루 8시간</td><td>173,240원 (+149,570원)</td><td>209,440원 (+164,560원)</td></tr>
  <tr><td>2,800W, 하루 8시간</td><td>242,750원 (+219,080원)</td><td>278,970원 (+234,090원)</td></tr>
</table>
</div>
<p>주택용 저압, 복지할인·TV 수신료 제외, 30일 기준입니다. 평소 사용량은 예시이니 지난달 고지서 값으로 다시 계산하세요.</p>

<h2>같은 시간을 켜도 집마다 요금이 다른 이유는 무엇인가요?</h2>
<p>누진 구간 때문입니다. 평소 250kWh 집이 2,000W를 하루 8시간 켜면 합계 730kWh로, 330kWh가 307.3원인 3구간에 들어갑니다. 그래서 같은 480kWh를 더 써도 150kWh 집보다 1만 5천 원쯤 더 늘어납니다.</p>
<p>12~2월에는 월 1,000kWh 초과분에 슈퍼유저 단가(저압 kWh당 736.2원)가 붙습니다.</p>

<h2>오방난로 전기세를 줄이려면 어떻게 하나요?</h2>
<ul>
  <li><strong>사람이 있는 쪽 면만 켜기</strong>: 700W 한 면과 2,000W를 8시간씩 비교하면 평소 250kWh 집 기준 한 달 11만 원 이상 차이입니다.</li>
  <li><strong>꺼짐 예약 쓰기</strong>: 신일 원통형 설명서 기준 1~8시간, 1시간 단위입니다.</li>
  <li><strong>보조 난방으로 쓰기</strong>: 보일러로 기본 온도를 잡고 앉은 자리만 데우세요. 방식 차이는 <a href="/guide/electric-heater-types-guide/">전기히터 5종 비교</a>에 있습니다.</li>
  <li><strong>일주일 실측하기</strong>: 표는 계속 발열 가정의 상한값입니다. 스마트 플러그나 계량기로 실제 값을 재 보세요.</li>
</ul>

<h2>오방난로를 안전하게 쓰려면 무엇을 확인해야 하나요?</h2>
<p>신일 원통형 설명서 안내입니다.</p>
<ul>
  <li>벽에서 30cm 이상, 커튼·종이 등 타는 물건과 100cm 이상 띄우기</li>
  <li>전도 안전장치(넘어지면 전원 차단), 12시간 연속 작동 시 자동 꺼짐</li>
  <li>콘센트는 벽면 단독 사용 권장, 멀티탭은 허용 전력 2,800W 이상 확인</li>
  <li>푹신한 방석이나 카펫 위에서 사용 금지</li>
</ul>
<p>살 때는 KC 인증, 과열 방지, 전도 안전장치를 확인하세요. 공정위·한국소비자원은 2025년 12월 주의보에서 KC 인증 제품 선택, 장시간 사용 자제, 미사용 시 플러그 뽑기를 당부했습니다. 2,000W는 220V에서 약 9.1A이니 다른 고전력 가전과 한 멀티탭에 꽂지 마세요.</p>
<p>함께 보기: <a href="/guide/home-fan-heater-electricity-cost/">가정용 온풍기 전기세</a>, <a href="/guide/bathroom-heater-electricity-cost/">욕실 온풍기 전기세</a>, <a href="/guide/electricity-cost/">가전 전기요금 계산법</a></p>


<p class="aff-lead" style="margin:18px 0 4px;text-align:center">오방난로는 면별 소비전력과 넘어짐 차단 기능을 상세 사양에서 확인하세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/jm6l2uzzYi" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 오방향 전기난로 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<h2>결론</h2>
<div class="box tip">
  <div class="bt">한 줄 정리</div>
  <p style="margin:0">✅ 평소 250kWh 집 기준(2026년 12월, 저압, 계속 발열 가정) 하루 8시간: 한 면 700W 약 +51,590원, 2,000W 약 +164,560원, 2,800W 약 +234,090원. 면 수를 줄이고 꺼짐 예약을 거는 것이 가장 큰 절약입니다.</p>
</div>

<h2>출처</h2>
<ul>
  <li>한전ON, 주택용(저압/고압) 전기요금표 — <a href="https://online.kepco.co.kr/PRM005D00" target="_blank" rel="noopener">online.kepco.co.kr</a> (2026년 12월 5일 확인)</li>
  <li>한국전력공사, 「2026년 4분기 연료비조정단가 산정내역」(2026년 9월 21일 공지, 적용 단가 kWh당 5.0원) — <a href="https://www.kepco.co.kr/home/media/newsroom/notice/boardView.do?boardMngNo=14&amp;boardNo=2759" target="_blank" rel="noopener">kepco.co.kr</a> (2026년 12월 5일 확인)</li>
  <li>신일전자, SEH-HW2800HS·KR2825B 사용설명서(면별 소비전력, 꺼짐 예약, 이격 거리, 콘센트 안내) — <a href="https://shinil.co.kr/files/import/pds/manual/1691_1/SEH-HW2800HS_KR2825B-4fc9d2d5.pdf" target="_blank" rel="noopener">shinil.co.kr</a> (2026년 12월 5일 확인)</li>
  <li>신일전자, 2025 겨울가전 카탈로그(SEH-Y1850EM 1,850W) — <a href="https://www.shinil.co.kr/files/import/pds/catalog/13/_2025_-9ede14e8.pdf" target="_blank" rel="noopener">shinil.co.kr</a> (2026년 12월 5일 확인)</li>
  <li>노써치, 신일전자 SEH-HW2800HS 스펙(최대 소비전력 2,800W) — <a href="https://nosearch.com/product/season/electric_heater/detail/SEH-HW2800HS" target="_blank" rel="noopener">nosearch.com</a> (2026년 12월 5일 확인)</li>
  <li>공정거래위원회·한국소비자원, 「겨울철 난방용품 화재 안전사고 주의보 발령」(2025년 12월) — <a href="https://www.ftc.go.kr/www/selectBbsNttView.do?bordCd=3&amp;key=12&amp;searchCtgry=01,02&amp;nttSn=46724" target="_blank" rel="noopener">ftc.go.kr</a></li>
</ul>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">난방기 전기요금을 비교 중이라면 PTC 온풍기 소비전력 표기도 확인해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inlt6gI7Ge" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 따스온 PTC 스마트 리모컨 온풍기 CYH-2300PTC 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

`,
  },

  {
    slug: 'bathroom-heater-electricity-cost',
    category: 'common',
    date: '2026.12.05',
    keywords: ['욕실온풍기전기세', '욕실온풍기전기요금', '화장실온풍기전기세', '욕실난방기전기세', '욕실온풍기20분'],
    title: '욕실 온풍기 전기세, 샤워 때 20분씩 쓰면 한 달 얼마? (2026년 12월 기준)',
    summary:
      '1,200W 천장형 욕실 온풍기를 하루 20분 한 달 쓰면 12kWh, 평소 250kWh 집은 약 3,090원 늘어납니다. 천장형·벽걸이형 W별, 20·40·60분, 가족 수별 요금과 설치 전 확인할 전기 안전 기준을 정리했습니다.',
    body: `
<p><strong>천장형 욕실 온풍기(온풍 1,200W)를 하루 20분씩 30일 쓰면 한 달 12kWh가 늘고, 평소 월 250kWh 집은 청구액이 약 3,090원 늘어납니다.</strong><br>
2,000W 벽걸이형은 20kWh, 약 5,150원입니다.</p>
<p>2026년 12월 5일 한국전력 주택용 저압 요금표 기준, 발열이 줄어드는 시간을 빼지 않은 최대치입니다.</p>

<div class="box tip">
  <div class="bt">3줄 요약</div>
  <p style="margin:0">① 한 달 추가 사용량 = W ÷ 1000 × (하루 분 ÷ 60) × 30일입니다.<br>② 천장형은 같은 제품도 환기 몇 W, 온풍 1,100~1,200W, 드라이 최대 1,500W로 모드마다 다릅니다.<br>③ 평소 사용량이 200kWh·400kWh 바로 아래인 집은 20분만 써도 요금이 몇 배 더 오를 수 있습니다.</p>
</div>

<h2>욕실 온풍기 소비전력은 몇 W인가요?</h2>
<p>천장형(복합 환풍기)과 벽걸이형의 제조사 자료 값입니다.</p>
<div class="tscroll">
<table>
  <tr><th>종류·제품</th><th>모드</th><th>소비전력</th></tr>
  <tr><td>천장형 힘펠 휴젠뜨3 (FHD3-C150P)</td><td>환기 1~4단</td><td>3~9W</td></tr>
  <tr><td>천장형 힘펠 휴젠뜨3</td><td>온풍 1~3단</td><td>1,100~1,200W</td></tr>
  <tr><td>천장형 힘펠 휴젠뜨3</td><td>제습(건조) 온</td><td>650~750W</td></tr>
  <tr><td>천장형 힘펠 휴젠뜨3</td><td>헤어·바디 드라이 온</td><td>1,200~1,500W</td></tr>
  <tr><td>벽걸이형 신일 욕실용 PTC 온풍기 (SEH-PT8160)</td><td>히팅 1단 / 2단</td><td>900W / 1,500W</td></tr>
</table>
</div>
<p>환기만 돌리면 10W도 안 되지만 온풍·드라이는 1,000W대입니다. 벽걸이형은 2,000W급도 있으니 정격 라벨을 먼저 보세요.</p>

<h2>하루 20·40·60분 쓰면 한 달 요금이 얼마나 늘어나나요?</h2>
<p>평소 월 250kWh 집(청구액 약 44,880원)에 욕실 온풍기 사용량만 더한 값입니다.</p>
<p>12월 기타계절 요금(200kWh 이하 kWh당 120.0원, 201~400kWh 214.6원, 400kWh 초과 307.3원)에 기후환경요금 9원, 2026년 4분기 연료비조정단가 5원, 부가세 10%, 전력산업기반기금 2.7%를 넣었습니다. <a href="/guide/oil-radiator-electricity-cost/">오일 라디에이터</a>, <a href="/guide/obang-heater-electricity-cost/">오방난로</a> 글과 같은 기준입니다.</p>
<div class="tscroll">
<table>
  <tr><th>소비전력</th><th>하루 20분</th><th>하루 40분</th><th>하루 60분</th></tr>
  <tr><td>1,100W (천장형 온풍 1단)</td><td>11kWh, +2,830원</td><td>22kWh, +5,670원</td><td>33kWh, +8,500원</td></tr>
  <tr><td>1,200W (천장형 온풍 3단)</td><td>12kWh, +3,090원</td><td>24kWh, +6,180원</td><td>36kWh, +9,270원</td></tr>
  <tr><td>1,500W (벽걸이 2단·드라이)</td><td>15kWh, +3,860원</td><td>30kWh, +7,730원</td><td>45kWh, +11,590원</td></tr>
  <tr><td>2,000W (벽걸이 2,000W급)</td><td>20kWh, +5,150원</td><td>40kWh, +10,310원</td><td>60kWh, +15,460원</td></tr>
</table>
</div>
<p>30일, 주택용 저압, 복지할인·TV 수신료 제외 기준입니다.</p>

<h2>가족 수대로 쓰면 한 달에 얼마인가요?</h2>
<p>한 사람이 샤워마다 20분씩 켠다고 가정했습니다(평소 250kWh 집).</p>
<div class="tscroll">
<table>
  <tr><th>가족 수 (하루 사용)</th><th>천장형 1,200W</th><th>벽걸이 2,000W</th></tr>
  <tr><td>1인 (20분)</td><td>+3,090원</td><td>+5,150원</td></tr>
  <tr><td>2인 (40분)</td><td>+6,180원</td><td>+10,310원</td></tr>
  <tr><td>3인 (60분)</td><td>+9,270원</td><td>+15,460원</td></tr>
  <tr><td>4인 (80분)</td><td>+12,370원</td><td>+20,610원</td></tr>
</table>
</div>
<p>샤워 직전 5~10분만 켜고, 샤워 중에는 끄거나 제습 모드로 낮추면 시간이 줄어듭니다.</p>

<h2>평소 사용량에 따라 같은 20분도 요금이 다른가요?</h2>
<p>다릅니다. 구간 경계 바로 아래 집은 몇 kWh만 더해도 구간과 기본요금이 바뀝니다. 1,200W를 하루 20분(12kWh) 쓸 때입니다.</p>
<ul>
  <li>평소 150kWh 집: 약 +1,820원 (1구간 안에서 끝남)</li>
  <li>평소 195kWh 집: 약 +3,340원 (2구간으로 넘어가며 기본요금 910원→1,600원)</li>
  <li>평소 250kWh 집: 약 +3,090원</li>
  <li>평소 395kWh 집: 약 +10,240원 (3구간으로 넘어가며 기본요금 1,600원→7,300원)</li>
</ul>
<p>390kWh대 집은 다른 큰 전기 사용부터 줄이세요. 전기난방을 함께 쓴다면 <a href="/guide/home-fan-heater-electricity-cost/">가정용 온풍기 전기세 글</a>의 "하루 몇 시간까지" 계산도 보세요.</p>

<h2>욕실 온풍기 설치 전에 무엇을 확인해야 하나요?</h2>
<p><strong>욕실 콘센트 규정.</strong> 한국전기설비규정(KEC) 234.5에 따라 욕실처럼 몸이 젖은 채 전기를 쓰는 곳의 콘센트는 다음 조건을 갖춰야 합니다.</p>
<ul>
  <li>인체감전보호용 누전차단기(정격감도전류 15mA 이하, 동작시간 0.03초 이하)나 3kVA 이하 절연변압기로 보호된 전로, 또는 누전차단기 달린 콘센트</li>
  <li>접지극이 있는 방적형(물 튐 방지 덮개) 콘센트</li>
</ul>
<p><strong>방수 등급(IPX).</strong> IPX4는 여러 방향에서 튀는 물을 막는 수준이며, 신일 SEH-PT8160도 IPX4입니다. 물줄기를 직접 맞아도 된다는 뜻은 아니니 샤워기와 떨어진 벽에 다세요. "생활방수"만 있으면 판매처에 등급을 물어보세요.</p>
<p><strong>설치 높이.</strong> 같은 설명서는 바닥에서 1.8m 이상, 천장과 50cm 이상 떨어뜨리라고 하며, 부족하면 과열과 안전사고 위험이 있다고 적었습니다. 내 제품 설명서 수치를 따르세요.</p>
<p><strong>회로와 전류.</strong> 220V에서 2,000W는 약 9.1A, 1,200W는 약 5.5A입니다. 헤어드라이어 등과 같이 꽂거나 멀티탭을 쓰면 차단기가 떨어지거나 과열될 수 있습니다. 천장형은 전문 시공으로 설치하고 배선 용량을 확인받으세요.</p>

<h2>결론</h2>
<div class="box tip">
  <div class="bt">한 줄 정리</div>
  <p style="margin:0">✅ 하루 20분 기준(2026년 12월, 저압, 평소 250kWh 집): 천장형 1,200W 약 +3,090원, 벽걸이 2,000W 약 +5,150원. 4인 가족 80분이면 1,200W 약 +12,370원. 설치 전 누전차단기·방적형 콘센트와 IPX 숫자를 확인하세요.</p>
</div>

<h2>출처</h2>
<ul>
  <li>한전ON, 주택용(저압/고압) 전기요금표 — <a href="https://online.kepco.co.kr/PRM005D00" target="_blank" rel="noopener">online.kepco.co.kr</a> (2026년 12월 5일 확인)</li>
  <li>한국전력공사, 「2026년 4분기 연료비조정단가 산정내역」(2026년 9월 21일 공지) — <a href="https://www.kepco.co.kr/home/media/newsroom/notice/boardView.do?boardMngNo=14&amp;boardNo=2759" target="_blank" rel="noopener">kepco.co.kr</a> (2026년 12월 5일 확인)</li>
  <li>한국전기설비규정(KEC) 234.5 콘센트의 시설, 기후에너지환경부 공고 — <a href="https://www.law.go.kr/flDownload.do?flSeq=160132559" target="_blank" rel="noopener">law.go.kr</a> (2026년 12월 5일 확인)</li>
  <li>신일전자, 욕실용 PTC 온풍기 SEH-PT8160·SEH-TG8366 사용설명서(900W/1,500W, IPX4, 설치 높이) — <a href="https://www.shinil.co.kr/files/import/pds/manual/1860_1/SEH-PT8160_SEH-TG8366_-3283bc20.pdf" target="_blank" rel="noopener">shinil.co.kr</a> (2026년 12월 5일 확인)</li>
  <li>힘펠 욕실 환기가전 휴젠뜨3 제품 자료(FHD3-C150P 모드별 소비전력) — <a href="https://brand.hldni.com/taehwagang/file/%EC%84%A4%EB%B9%84%EC%A0%84%EA%B8%B0_%EC%9A%95%EC%8B%A4%EB%B3%B5%ED%95%A9%ED%99%98%ED%92%8D%EA%B8%B0.pdf" target="_blank" rel="noopener">힘펠 휴젠뜨3 PDF</a> (2026년 12월 5일 확인)</li>
</ul>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">욕실 난방 시간을 정했다면 온풍기 안전장치와 소비전력 표기부터 확인해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inlukOYMUu" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 홈플래닛 PTC 타워 리모컨 온풍기 DQ2133R 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">다른 PTC 온풍기와 표기 사양을 함께 비교해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inlt6gI7Ge" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 따스온 PTC 스마트 리모컨 온풍기 CYH-2300PTC 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

`,
  },
];
