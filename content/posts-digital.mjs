export const digitalPosts = [
  {
    slug: 'laptop-battery-care',
    reviewed: '2026년 12월 14일',
    category: 'digital',
    date: '2026.09.09',
    keywords: ['노트북배터리수명', '배터리보호모드', '노트북발열', '노트북쿨러청소', '노트북팬소음'],
    title: '노트북 배터리 수명 극대화하는 80% 충전 제한 설정과 쿨러 먼지 청소법',
    summary:
      '어댑터를 항상 꽂아두고 쓰면 배터리가 부풀어 오르는 스웰링(Swelling)이 생깁니다. 제조사별 배터리 수명 보호(80~85% 제한) 모드 설정법과 팬 소음을 잡는 쿨러 관리 요령을 정리했습니다.',
    body: `
<p>사무실이나 재택근무로 노트북에 항상 충전기를 꽂아둔 채 1~2년 쓰다 보면, 어느 날 하판이 불룩하게 솟아오르거나 터치패드가 클릭되지 않는 현상을 겪게 됩니다. <strong>100% 완충 상태와 고열이 결합해 리튬이온 파우치가 팽창한 것</strong>입니다. 간단한 시스템 설정으로 배터리 교체 비용을 예방할 수 있습니다.</p>

<h2>노트북 충전기를 계속 꽂아 둬도 되나요?</h2>
<p>계속 꽂아 쓴다면 제조사의 배터리 보호(80~85% 충전 제한) 모드를 켜 두는 편이 좋습니다. 100% 만충 상태에 열이 더해지면 배터리가 부푸는 스웰링이 생길 수 있습니다.</p>
<p>리튬 폴리머 배터리는 100% 만충전 상태에서 전극의 화학적 긴장도가 가장 높습니다. 여기에 충전 중 발생하는 열과 CPU/GPU 작업열이 더해지면 전해액이 기화하면서 배터리가 부풀어 오르는 <strong>스웰링(Swelling) 현상</strong>이 발생합니다. 이는 화재 위험뿐 아니라 트랙패드 파손과 메인보드 휨을 유발합니다.</p>

<div class="box tip">
  <div class="bt">제조사별 배터리 보호 모드 설정 경로</div>
  <ul>
    <li><strong>삼성 갤럭시북</strong> — Samsung Settings 앱 → 배터리 및 성능 → <strong>배터리 보호(최대 80% 또는 85% 충전 제한)</strong> 켬</li>
    <li><strong>LG 그램</strong> — LG Smart Assistant 앱 → 전원 관리 → <strong>배터리 수명 연장(80% 제한)</strong> 켬</li>
    <li><strong>애플 맥북</strong> — 시스템 설정 → 배터리 → 배터리 성능 상태 아이콘 → <strong>최적화된 배터리 충전</strong> 활성화</li>
    <li><strong>ASUS / 레노버</strong> — MyASUS(배터리 케어 모드 80%) / Lenovo Vantage(보존 모드 75~80%)</li>
  </ul>
</div>

<h2>노트북 팬 소음이 커졌을 때 직접 청소할 수 있나요?</h2>
<p>하판 통풍구 먼지는 전원을 끄고 에어더스터로 직접 불어낼 수 있습니다. 이때 팬 날개를 살짝 고정한 채 쏘는 것이 핵심입니다.</p>
<p>부팅만 해도 팬이 굉음을 내며 뜨거운 바람이 뿜어져 나온다면, 쿨러 흡기구와 히트싱크 핀 사이에 먼지가 부직포처럼 엉켜 공기 흐름을 막았기 때문입니다.</p>

<ol>
  <li><strong>1. 전원 끄고 어댑터 분리</strong> — 안전을 위해 전원을 완전히 종료합니다.</li>
  <li><strong>2. 하판 통풍구 먼지 확인</strong> — 하판 격자망 사이로 먼지 덩어리가 보이는지 확인합니다.</li>
  <li><strong>3. 압축공기 스프레이(에어더스터) 분사 시 주의사항 (핵심)</strong> — 에어캔을 쏠 때 <strong>이쑤시개나 얇은 플라스틱 막대로 팬 날개를 살짝 고정</strong>하고 쏴야 합니다. 고압 공기로 팬이 정격보다 빠르게 헛돌면 팬 베어링이 상할 수 있어, 날개를 고정한 채 짧게 끊어 쏘는 것이 안전합니다.</li>
</ol>

<div class="box warn">
  <div class="bt">침대나 이불 위에서 노트북을 쓰지 마세요</div>
  <p style="margin:0">이불이나 무릎 위에 노트북을 올려두면 푹신한 섬유가 바닥 흡기구를 막아 내부 온도가 크게 오릅니다. 그러면 CPU가 스스로 성능을 낮추는 서멀 쓰로틀링이 생기고, 열이 계속 쌓이면 배터리와 부품 수명에도 불리합니다. 반드시 단단한 테이블이나 거치대 위에서 쓰세요.</p>
</div>

<p>80% 충전 제한을 실제로 켜는 메뉴 위치는 제조사마다 다릅니다. LG 그램·갤럭시북·맥북별 설정 경로는 <a href="https://notebook.tipspedia.kr/posts/laptop-battery-charge-limit/">노트북 배터리 충전 제한 설정 방법</a>에 모델별로 정리돼 있습니다.</p>
<p>모니터를 오래 보는 작업 환경이라면 <a href="/guide/monitor-refresh-rate/">모니터 주사율과 눈 피로 줄이는 설정</a>도, 다른 리튬이온 가전 관리는 <a href="/guide/cordless-vacuum-battery/">무선청소기 배터리 관리법</a>도 참고하세요.</p>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">발열 관리가 필요하다면 노트북 쿨링 패드 사용 조건부터 확인해 보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/jr0EQNhLyK" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 앱코 게이밍 노트북 쿨링 패드 NC500 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<p class="aff-lead" style="margin:18px 0 4px;text-align:center">쿨러 먼지 청소에 쓸 핸디 청소기 사양도 함께 살펴보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/inlmHT7GUe" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 디에스가추몰 충전식 무선 멀티 핸디 청소기 YQ-669 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>

<h3>함께 보면 좋은 노트북 글</h3>
<p>쿨러 먼지를 청소한 뒤에도 바닥이 뜨겁다면 <a href="/guide/laptop-cooling-pad/">노트북 쿨링패드 고르는 기준</a>을 참고하세요. 배터리 교체 비용과 새 노트북 가격을 비교해 보는 중이라면 <a href="/guide/budget-laptop-recommend/">가성비 노트북 고르는 법</a>에 예산별 기준을 정리해 두었습니다.</p>
`,
  },
  {
    slug: 'monitor-refresh-rate',
    category: 'digital',
    date: '2026.09.09',
    keywords: ['모니터주사율', '144Hz체감', '모니터눈피로', '클리어타입', '블루라이트차단'],
    title: '모니터 주사율 60Hz vs 144Hz 체감 차이와 눈 피로 줄이는 해상도·글꼴 설정',
    summary:
      '144Hz 게이밍 모니터를 비싸게 사고도 윈도우 설정에서 60Hz로 방치하고 쓰는 경우가 절반이 넘습니다. 주사율 확인법과 장시간 문서·코딩 작업 시 눈 피로를 절반으로 줄이는 텍스트 튜닝법을 정리했습니다.',
    body: `
<p>주사율(Hz)은 게임을 즐기는 사람만의 영역으로 생각하기 쉽지만, 실제로는 <strong>웹 브라우징, 긴 문서 스크롤, 마우스 커서 이동 등 일상적인 컴퓨터 작업의 시각적 피로도</strong>에 지대한 영향을 미칩니다. 많은 분들이 비싼 고주사율 모니터를 사고도 윈도우 기본 60Hz로 수년간 사용하는 실수를 범합니다.</p>


<p class="aff-lead" style="margin:18px 0 4px;text-align:center">144Hz를 제대로 쓰려면 그래픽카드 출력과 케이블 규격도 함께 맞춰야 합니다.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/jm6oRieLdY" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 144Hz 모니터 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<h2>주사율(Hz)이란 무엇인가</h2>
<p>모니터가 1초 동안 화면을 새로 그려내는 횟수를 뜻합니다. <strong>60Hz는 1초에 60장</strong>, <strong>144Hz는 1초에 144장</strong>의 이미지를 보여줍니다. 주사율이 높을수록 화면의 깜빡임과 잔상(모션 블러)이 획기적으로 줄어들어 눈의 초점 근육이 덜 긴장합니다.</p>

<h2>지금 당장 확인해야 할 윈도우 144Hz 활성화 경로</h2>
<div class="box tip">
  <div class="bt">윈도우 10/11 주사율 변경 10초 완료 순서</div>
  <p style="margin:0">바탕화면 빈 곳 우클릭 → <strong>디스플레이 설정</strong> → <strong>고급 디스플레이</strong> → 하단 "새로 고침 빈도 선택"에서 <strong>60Hz로 되어 있는 값을 144Hz(또는 최대 지원 Hz)로 변경</strong></p>
</div>
<p>HDMI 케이블 버전이 낮거나(HDMI 1.4 이하), 그래픽카드 포트 대신 메인보드 내장 포트에 꽂은 경우 144Hz 옵션이 뜨지 않을 수 있으므로 DP(DisplayPort) 케이블 연결을 권장합니다.</p>

<h2>장시간 모니터 작업 시 눈 피로를 줄이는 3대 세팅</h2>
<div class="tscroll">
<table>
  <tr><th>설정 항목</th><th>권장 기준</th><th>효과</th></tr>
  <tr><td>밝기 조절</td><td>주변 실내 조명과 흰색 종이를 나란히 대고 비슷한 밝기 맞춤</td><td>동공 확장/축소 피로 최소화 (보통 120~150니트)</td></tr>
  <tr><td>ClearType 글꼴 조정</td><td>윈도우 검색창에 "ClearType 텍스트 조정" 검색 후 튜너 실행</td><td>가로 획 번짐 방지, 글자 외곽선 선명화로 가독성 극대화</td></tr>
  <tr><td>디스플레이 배율</td><td>27인치 QHD(125%), 27/32인치 4K(150%) 권장</td><td>글자 크기가 너무 작아 목을 앞으로 빼는 거북목 방지</td></tr>
</table>
</div>


<p class="aff-lead" style="margin:18px 0 4px;text-align:center">주사율 표기를 확인했다면 144Hz 모니터 해상도와 입력 단자도 함께 살펴보세요.</p>
<p style="text-align:center;margin:18px 0"><a href="https://link.coupang.com/a/jr0DAvcHa8" target="_blank" rel="nofollow sponsored noopener"><img src="/img/btn_plain.webp" alt="쿠팡에서 한성컴퓨터 FHD IPS 144Hz 모니터 TFG27F14P2 가격 확인하기" width="320" height="92" style="max-width:100%;height:auto" loading="lazy"></a></p>
<h2>블루라이트 차단 필터의 진실</h2>
<p>화면을 지나치게 누렇게 만드는 블루라이트 차단 앱은 색상 왜곡을 불러와 오히려 그래픽 작업이나 영상 감상 시 눈을 찌푸리게 만듭니다. 가장 중요한 것은 <strong>50분 작업 후 5분간 6m 먼 곳을 바라보는 20-20-20 휴식 규칙</strong>과 적절한 실내 간접 조명(모니터 뒤편 백라이트 바) 설치입니다.</p>
`,
  },
];
