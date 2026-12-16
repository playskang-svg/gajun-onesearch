// 2026-12-10 신규 글 2편: 전기장판 전기세 · 동파방지 열선
// 키워드 검증(마피아넷 2026-12-10): '전기장판 전기세' 모바일 월 1,220 · 웹사이트 영역 모바일 1순위 /
// '동파방지 열선' 모바일 월 5,640 · 정보성 · 웹사이트 영역 모바일 1순위.
// 요금 계산 기준은 obang-heater-electricity-cost(2026-12-05)와 같다: 한전 주택용 저압 기타계절, 기후환경요금 9원,
// 2026년 4분기 연료비조정단가 +5원, 부가세 10%(반올림), 전력산업기반기금 2.7%(10원 미만 버림), 청구액 10원 미만 버림.
// 쿠팡 링크는 psa1226(AF8819972) 계정에서 2026-12-10 발급.

export const dec10Posts = [
  {
    slug: 'electric-blanket-electricity-cost',
    category: 'common',
    date: '2026.12.10',
    keywords: ['전기장판전기세', '전기장판전기요금', '전기요전기세', '카본매트전기세', '전기장판하루8시간'],
    title: '전기장판 전기세, 밤새 8시간씩 한 달 켜면 얼마? 싱글·더블 W별 계산 (2026년 12월 기준)',
    summary:
      '싱글 59W 전기장판을 하루 8시간 한 달 켜면 약 14kWh, 평소 250kWh 쓰는 집은 청구액이 약 3,650원 늘어납니다. 더블 118W·150W 제품과 한국소비자원 탄소매트 시험값으로 한 달 전기세를 계산했습니다.',
    body: `
<p><strong>싱글 전기장판(정격 59W)을 하루 8시간씩 30일 켜면 한 달에 약 14kWh를 더 쓰고, 평소 월 250kWh 집은 청구액이 약 3,650원 늘어납니다.</strong><br>
더블(118W)은 약 7,300원, 150W 제품은 약 9,270원입니다.</p>
<p>2026년 12월 10일 한국전력 주택용 저압 요금표 기준, 최고 온도로 계속 켠 최대치입니다.</p>

<div class="box tip">
  <div class="bt">3줄 요약</div>
  <p style="margin:0">① 한 달 추가 사용량(kWh) = 정격 W ÷ 1000 × 하루 시간 × 30일<br>② 소비자원 시험: 최고 온도 8시간에 478~893Wh, 한 달 에너지 비용 2,300~4,300원<br>③ 대부분 한 달 1만 원 안쪽. 요금이 크게 오르면 히터·온풍기를 먼저 의심하세요.</p>
</div>

<h2>전기장판 소비전력은 몇 W인가요?</h2>
<p>전기장판(전기요·카본매트 포함)은 표기값이 대개 수십~150W 안팎으로 히터보다 훨씬 낮습니다. 일월 카본매트(IWGML-KM59S-ST·KM59-ST)는 상품정보 고시에 싱글(90×180cm) 59W, 더블(140×180cm) 118W로 적혀 있습니다.</p>
<p>내 제품의 W는 온도조절기 뒷면, 매트 모서리 라벨, 상세페이지 '정격전압/소비전력' 칸에서 확인하세요.</p>

<h2>하루 8시간·10시간 켜면 한 달 몇 kWh를 쓰나요?</h2>
<p>정격 소비전력으로 계속 발열한다고 가정한 30일 추가 사용량입니다.</p>
<div class="tscroll">
<table>
  <tr><th>제품(정격)</th><th>하루 8시간</th><th>하루 10시간</th></tr>
  <tr><td>싱글 59W</td><td>14.2kWh</td><td>17.7kWh</td></tr>
  <tr><td>더블 118W</td><td>28.3kWh</td><td>35.4kWh</td></tr>
  <tr><td>150W급</td><td>36.0kWh</td><td>45.0kWh</td></tr>
</table>
</div>
<p>더블 한 달 사용량(약 28kWh)은 2,000W 오방난로 8시간(하루 16kWh) 이틀 치도 안 됩니다.</p>

<h2>실제로 켜 보면 표기 W만큼 쓰나요?</h2>
<p>한국소비자원은 2025년 12월 탄소매트 10종을 최대 설정온도로 8시간 켜고 소비전력량을 쟀습니다. 일부 제품 값입니다.</p>
<div class="tscroll">
<table>
  <tr><th>제품</th><th>8시간 소비전력량</th><th>최대 표면온도</th><th>소비자원 산정 월 에너지 비용</th></tr>
  <tr><td>일월 IW-KM59S-SP10 (싱글)</td><td>478Wh</td><td>48℃</td><td>2,300원</td></tr>
  <tr><td>경동나비엔 EME510-SP (싱글)</td><td>662Wh</td><td>51℃</td><td>3,200원</td></tr>
  <tr><td>곰표한일전자 MSP-C100GY (싱글)</td><td>753Wh</td><td>56℃</td><td>3,600원</td></tr>
  <tr><td>한일의료기 HL-S205 (미디움)</td><td>788Wh</td><td>55℃</td><td>3,800원</td></tr>
  <tr><td>듀플렉스 전기요SS (슈퍼싱글)</td><td>893Wh</td><td>64℃</td><td>4,300원</td></tr>
</table>
</div>
<p>정격 59W 일월 싱글이 8시간에 478Wh(59W×8시간=472Wh)를 썼으니, 최고 온도에서는 표기 W에 가깝게 씁니다. 중간 온도로 내리면 발열이 멈췄다 켜지기를 반복해 줄어듭니다.</p>
<p>소비자원 월 비용은 자체 기준이라 아래 누진 계산과 다릅니다.</p>

<h2>우리 집 고지서는 얼마나 늘어나나요?</h2>
<p>12월 기타계절 요금은 200kWh 이하 기본요금 910원·kWh당 120.0원, 201~400kWh 1,600원·214.6원입니다. 여기에 기후환경요금 kWh당 9원, 2026년 4분기 연료비조정단가 kWh당 5원, 부가세 10%, 전력산업기반기금 2.7%를 더했습니다. <a href="/guide/obang-heater-electricity-cost/">오방난로 전기세 글</a>과 같은 기준입니다.</p>
<div class="tscroll">
<table>
  <tr><th>사용 조건 (30일)</th><th>평소 150kWh 집<br>(평소 23,670원)</th><th>평소 250kWh 집<br>(평소 44,880원)</th></tr>
  <tr><td>싱글 59W, 하루 8시간</td><td>25,800원 (+2,130원)</td><td>48,530원 (+3,650원)</td></tr>
  <tr><td>싱글 59W, 하루 10시간</td><td>26,340원 (+2,670원)</td><td>49,440원 (+4,560원)</td></tr>
  <tr><td>더블 118W, 하루 8시간</td><td>27,940원 (+4,270원)</td><td>52,180원 (+7,300원)</td></tr>
  <tr><td>더블 118W, 하루 10시간</td><td>29,010원 (+5,340원)</td><td>54,000원 (+9,120원)</td></tr>
  <tr><td>150W, 하루 8시간</td><td>29,100원 (+5,430원)</td><td>54,150원 (+9,270원)</td></tr>
  <tr><td>150W, 하루 10시간</td><td>30,470원 (+6,800원)</td><td>56,470원 (+11,590원)</td></tr>
</table>
</div>
<p>주택용 저압, 복지할인·TV 수신료 제외 기준입니다. 평소 사용량이 많을수록 늘어난 몫이 비싼 2구간에 들어가 증가액이 큽니다.</p>

<p class="aff-lead" style="margin:18px 0 4px;text-align:center">새로 장만한다면 상세페이지의 소비전력(W)과 KC 인증번호부터 확인하세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/jm6H6hsWU8" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 탄소열선 전기요 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

<h2>전기장판 전기세를 더 줄이려면 어떻게 하나요?</h2>
<ul>
  <li><strong>데운 뒤 저온으로</strong>: 온도 단계를 낮추는 것이 가장 직접적인 절약입니다.</li>
  <li><strong>꺼짐 예약</strong>: 10시간을 8시간으로 줄이면 더블 118W 기준 한 달 약 7kWh 절약</li>
  <li><strong>이불 덮기</strong>: 드러나 있으면 설정 온도까지 발열 시간이 길어집니다.</li>
</ul>

<h2>전기요금보다 먼저 챙길 안전 수칙은 무엇인가요?</h2>
<p>요금보다 저온화상과 과열이 문제입니다. 소비자원 시험에서 최고 온도의 표면온도는 48~64℃였습니다.</p>
<ul>
  <li>잠잘 때는 낮은 단계로 두기</li>
  <li>매트를 접거나 무거운 물건을 올린 채 켜지 않기</li>
  <li>살 때 KC 안전인증 번호가 상세페이지에 있는지 확인</li>
  <li>설명서의 사용 금지 조건(접은 상태 사용, 특정 매트리스 위 사용 등) 먼저 읽기</li>
</ul>
<p>함께 보기: <a href="/guide/heating-mat-compare/">난방 매트 비교 글</a>, <a href="/guide/electricity-cost/">가전 전기요금 계산법</a></p>

<p class="aff-lead" style="margin:18px 0 4px;text-align:center">싱글·더블 중 크기를 정했다면 같은 크기끼리 소비전력을 비교해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/jm6H6hsWU8" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 탄소열선 전기요 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<p>몇 단계로 켜고 자야 하는지는 <a href="/guide/electric-blanket-temperature-low-burn/">전기장판 온도와 저온화상 글</a>에서 온도·시간 기준으로 확인할 수 있습니다.</p>
<h2>결론</h2>
<p>난방비 부담이 크면 공기를 데우는 난방기 시간을 줄이고 장판으로 잠자리 온도를 맞추는 쪽이 유리합니다.</p>
<div class="box tip">
  <div class="bt">한 줄 정리</div>
  <p style="margin:0">✅ 평소 250kWh 집 기준(2026년 12월, 저압, 최고 온도로 계속 발열 가정) 하루 8시간: 싱글 59W 약 +3,650원, 더블 118W 약 +7,300원, 150W 약 +9,270원.</p>
</div>

<p><strong>비교해 보세요</strong>: 온수매트는 보일러가 쉬었다 켜지는 방식이라 계산이 다릅니다. <a href="/guide/water-heated-mat-electricity-cost/">온수매트 전기세 글</a>을 함께 보세요.</p>
<h2>출처</h2>
<ul>
  <li>한전ON, 주택용(저압/고압) 전기요금표 — <a href="https://online.kepco.co.kr/PRM005D00" target="_blank" rel="noopener">online.kepco.co.kr</a> (2026년 12월 10일 확인)</li>
  <li>한국전력공사, 「2026년 4분기 연료비조정단가 산정내역」(적용 단가 kWh당 5.0원) — <a href="https://www.kepco.co.kr/home/media/newsroom/notice/boardView.do?boardMngNo=14&amp;boardNo=2759" target="_blank" rel="noopener">kepco.co.kr</a></li>
  <li>한국소비자원, 「탄소매트 품질비교」 시험평가 결과(2025년 12월, 8시간 소비전력량·최대 표면온도·월간 에너지비용) — <a href="https://www.kca.go.kr/smartconsumer/board/download.do?bid=00000146&amp;did=1003983162&amp;fno=10049470&amp;menukey=7301" target="_blank" rel="noopener">kca.go.kr</a> (2026년 12월 10일 확인)</li>
  <li>예스24, 일월 전기요 IWGML-KM59S-ST·KM59-ST 상품정보 고시(싱글 59W·더블 118W) — <a href="https://www.yes24.com/product/goods/139917011" target="_blank" rel="noopener">yes24.com</a> (2026년 12월 10일 확인)</li>
</ul>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">소비전력별 요금을 확인했다면 전기요 크기와 온도 조절 단계도 살펴보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inlo5aekzk" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 한일의료기 27년형 탄소열선 프리미엄 전기요 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

`,
  },

  {
    slug: 'pipe-freeze-heating-cable-guide',
    category: 'common',
    date: '2026.12.10',
    keywords: ['동파방지열선', '동파방지열선설치', '수도열선감는법', '동파열선전기세', '정온전선'],
    title: '동파방지 열선, 수도관에 어떻게 감아야 불이 안 날까? 설치 순서와 한 달 전기세',
    summary:
      '동파방지 열선은 겹치지 않게 한 겹으로, 끝은 절연 마감하고, 보온재는 난연 재질로 덮어야 합니다. 1m당 약 15W 열선 2m를 하루 종일 켜면 한 달 약 22kWh, 평소 250kWh 집 기준 약 5,560원이 늘어납니다.',
    body: `
<p><strong>동파방지 열선은 배관을 따라 일자로 붙이거나, 감더라도 겹치지 않게 한 겹으로만 감고, 끝은 절연 마감한 뒤 난연 보온재로 덮어야 합니다.</strong><br>
열선끼리 겹치거나 뭉치면 그 자리에 열이 쌓여 피복이 녹고 누전·화재로 이어질 수 있기 때문입니다. 전기세는 생각보다 크지 않습니다. 1m당 약 15W인 열선 2m를 하루 24시간 한 달 켜 두면 약 21.6kWh, 평소 월 250kWh를 쓰는 집은 청구액이 약 5,560원 늘어납니다(2026년 12월 한전 주택용 저압 기준).</p>

<div class="box tip">
  <div class="bt">3줄 요약</div>
  <p style="margin:0">① 겹치지 않게 한 겹, 남는 열선은 뭉치지 않기, 끝은 절연 마감이 기본입니다.<br>② 열선 위는 난연·불연 보온재로 덮고, 헌 옷이나 스티로폼을 먼저 감지 마세요.<br>③ 열선만 따로 끊어 주는 누전차단기를 쓰고, 기온이 영상인 날은 전원을 내려 두세요.</p>
</div>

<h2>동파방지 열선은 어떤 원리로 수도관을 지키나요?</h2>
<p>수도관 바깥에 전기로 열을 내는 선을 붙여, 관 속 물이 얼지 않을 만큼만 데우는 방식입니다. 공사 현장에서 쓰는 것은 대개 '정온전선(자율온도 제어형)'으로, 주변 온도에 따라 발열량이 스스로 줄었다 늘었다 합니다. 조달청 나라장터에 올라온 한 공공 공사 시방서(2026년 4월)는 급수 배관용 발열선을 220V에서 배관 표면온도에 따라 1m당 10~30W, 최고 연속 사용온도 65℃ 제품으로 정하고, 열선은 배관과 보온재 사이에 설치하도록 적고 있습니다.</p>
<p>가정용으로 파는 제품은 길이(1~20m 등)별로 나오고, 일정 온도 아래에서만 켜지는 온도 센서가 달린 제품이 많습니다. 사기 전에 내 배관 길이와 제품의 1m당 W, KC 인증 표시를 먼저 확인하세요.</p>

<p class="aff-lead" style="margin:18px 0 4px;text-align:center">배관 길이를 재 두고, 과열 방지·온도 센서가 있는 제품인지 상세페이지에서 확인하세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/jm6eOXySaa" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 동파방지 열선 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

<h2>열선은 어떤 순서로 감아야 하나요?</h2>
<p>한국화재보험협회가 정리한 정온전선 손실 경감 대책과 소방서 기고문의 수칙을 설치 순서대로 묶으면 다음과 같습니다.</p>
<ol>
  <li><strong>배관 길이에 맞는 일체형 제품을 고릅니다.</strong> 남는 열선을 묶어 두거나 임의로 잘라 쓰지 않는 것이 원칙입니다. 부득이 자른 경우에는 절단부를 실리콘·마감 캡으로 밀폐해야 합니다.</li>
  <li><strong>배관을 따라 일자로 붙이는 것이 기본입니다.</strong> 발열량이 모자라 돌려 감아야 한다면 일정한 간격으로 한 겹만 감고, 열선끼리 겹치지 않게 합니다.</li>
  <li><strong>시작과 끝, 고정 부위는 내열 테이프로 붙입니다.</strong> 열선 끝에는 절연 마개를 씌워 마감합니다.</li>
  <li><strong>무리하게 당기거나 꺾지 않습니다.</strong> 피복이 손상된 열선은 바로 새것으로 바꿉니다.</li>
  <li><strong>열선 위를 난연·불연 보온재로 덮습니다.</strong> 열선을 감기 전에 헌 옷이나 스티로폼을 먼저 두르는 것은 불이 붙기 쉬운 재료를 열원에 붙이는 셈이라 피해야 합니다.</li>
  <li><strong>보온한 자리에 '발열선 있음' 표시를 붙여 둡니다.</strong> 나중에 다른 사람이 손댈 때 위험을 알 수 있게 하기 위해서입니다.</li>
</ol>

<h2>콘센트는 어떻게 연결해야 안전한가요?</h2>
<p>한 콘센트에 여러 개의 열선을 꽂지 말고, 열선만 따로 끊어 주는 누전차단기를 쓰는 것이 좋습니다. 안전저널 기고문은 열선 1m당 소비전력을 15W 정도로 보고, 그에 맞는 정격전류와 정격감도전류 15mA의 민감한 누전차단기를 고르라고 권합니다. 콘센트에 꽂는 꽂음식, 콘센트를 바꿔 다는 콘센트 겸용형이 있고, 한 달에 한두 번 시험 버튼을 눌러 제대로 끊기는지 확인하라고 안내합니다.</p>
<p>소방서 기고문은 기온이 영상으로 올라가는 날에는 열선 전원을 미리 내려 과열을 막고, 설치가 자신 없다면 전기공사 자격이 있는 전문가에게 맡기라고 당부합니다. 10년 넘은 열선은 절연 성능이 떨어질 수 있어 점검·교체 대상입니다.</p>

<h2>동파방지 열선 전기세는 한 달에 얼마인가요?</h2>
<p>1m당 15W로 보고, 정격으로 계속 발열한다고 가정한 30일 추가 요금입니다. 평소 월 250kWh(청구액 약 44,880원)를 쓰는 집 기준으로, 계산 방식은 <a href="/guide/obang-heater-electricity-cost/">오방난로 전기세 글</a>과 같습니다.</p>
<div class="tscroll">
<table>
  <tr><th>열선 길이 (1m당 15W)</th><th>하루 12시간 켤 때</th><th>하루 24시간 켤 때</th></tr>
  <tr><td>2m (30W)</td><td>10.8kWh, 약 +2,780원</td><td>21.6kWh, 약 +5,560원</td></tr>
  <tr><td>5m (75W)</td><td>27.0kWh, 약 +6,960원</td><td>54.0kWh, 약 +13,910원</td></tr>
  <tr><td>10m (150W)</td><td>—</td><td>108.0kWh, 약 +27,830원</td></tr>
</table>
</div>
<p>온도 센서가 달린 제품은 일정 온도 아래에서만 발열하므로 실제 요금은 이보다 적습니다. 반대로 1m당 30W급을 쓰면 같은 길이에서 두 배가 됩니다. 길게 감을수록, 그리고 한겨울 내내 켜 둘수록 요금이 커지니 꼭 필요한 구간(외벽 쪽 노출 배관, 계량기 주변)에만 쓰는 것이 좋습니다.</p>

<h2>열선 없이 할 수 있는 동파 예방은 무엇인가요?</h2>
<p>열선은 보조 수단입니다. 노출된 배관과 계량기함은 보온재로 감싸 두고, 한파가 오는 밤에는 수돗물을 아주 가늘게 흘려 두는 방법도 함께 씁니다. 세탁기 급수 호스와 배수 호스가 어는 문제는 <a href="/guide/washer-freeze-prevention-guide/">세탁기 동파 대처 글</a>에 순서대로 정리해 두었습니다.</p>

<p class="aff-lead" style="margin:18px 0 4px;text-align:center">길이와 1m당 W, KC 인증 표시를 함께 확인하고 고르세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/jm6eOXySaa" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 동파방지 열선 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<h2>결론</h2>
<p>동파방지 열선은 '겹치지 않게, 뭉치지 않게, 끝은 막고, 위는 난연 보온재로'만 지키면 대부분의 화재 위험을 줄일 수 있습니다. 전기세는 2m 정도면 한 달 몇천 원 수준이라, 요금보다 설치 방법과 누전차단기를 먼저 챙기는 편이 맞습니다.</p>
<div class="box tip">
  <div class="bt">한 줄 정리</div>
  <p style="margin:0">✅ 한 겹·일자 시공, 절연 마감, 난연 보온재, 열선 전용 누전차단기. 2m(약 30W)를 24시간 켜면 평소 250kWh 집 기준 한 달 약 +5,560원(2026년 12월, 저압).</p>
</div>

<h2>출처</h2>
<ul>
  <li>한국화재보험협회 방재와보험, 「정온전선의 화재위험성 및 손실 경감 대책」(2026년 1월호) — <a href="https://www.kfpa.or.kr/webzine/202601/disaster8.html" target="_blank" rel="noopener">kfpa.or.kr</a> (2026년 12월 10일 확인)</li>
  <li>소방방재신문, 「[119기고] 동파방지용 열선 화재에 주의」(인천서부소방서, 2025년 12월 31일) — <a href="https://www.fpn119.co.kr/244641" target="_blank" rel="noopener">fpn119.co.kr</a></li>
  <li>안전저널, 「열선으로 인한 화재, 막을 수 있다!」(2019년 1월 7일, 1m당 약 15W·누전차단기 15mA) — <a href="https://www.anjunj.com/news/articleView.html?idxno=22213" target="_blank" rel="noopener">anjunj.com</a></li>
  <li>조달청 나라장터, 공공 공사 시방서 M02 열선공사(2026년 4월, 1m당 10~30W·최고 연속 65℃) — <a href="https://www.g2b.go.kr/" target="_blank" rel="noopener">g2b.go.kr</a></li>
  <li>한전ON, 주택용(저압/고압) 전기요금표 — <a href="https://online.kepco.co.kr/PRM005D00" target="_blank" rel="noopener">online.kepco.co.kr</a> (2026년 12월 10일 확인)</li>
</ul>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">동파 예방과 함께 실내 보조 난방이 필요하다면 온풍기 안전장치 표기도 확인해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inlukOYMUu" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 홈플래닛 PTC 타워 리모컨 온풍기 DQ2133R 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

`,
  },
];
