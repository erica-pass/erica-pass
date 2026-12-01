<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#2939a6">
  <title>ERICA PASS · 한양대 ERICA 단과대학 제휴 가이드</title>

  <style>
    :root {
      --ink: #18223c;
      --muted: #58667c;
      --blue: #2939a6;
      --lime: #d9ff9b;
      --paper: #f7f8fc;
      --line: #dce1ec;
      font-family: "Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif;
      color: var(--ink);
      background: var(--paper);
    }

    * { box-sizing: border-box; }
    body { margin: 0; word-break: keep-all; overflow-wrap: anywhere; }
    h1, h2, h3, p { margin: 0; }
    a { color: inherit; }
    button, input { font: inherit; }
    button, summary { cursor: pointer; }
    [hidden] { display: none !important; }
    :focus-visible { outline: 3px solid #6476ed; outline-offset: 4px; }

    .wrap { width: min(1100px, calc(100% - 40px)); margin-inline: auto; }
    .topbar { background: white; border-bottom: 1px solid var(--line); }
    .topbar-inner, .section-head, .footer-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
    }
    .topbar-inner { min-height: 66px; }
    .brand {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      color: var(--blue);
      font-size: 21px;
      font-weight: 900;
      letter-spacing: -.055em;
      text-decoration: none;
    }
    .brand::before {
      content: "";
      width: 25px;
      height: 19px;
      border-radius: 5px;
      background: linear-gradient(135deg, var(--blue) 48%, var(--lime) 49%);
      transform: rotate(-12deg);
    }
    .campus { color: var(--muted); font-size: 14px; }
    main { padding-block: 26px 54px; }

    .hero {
      position: relative;
      overflow: hidden;
      display: grid;
      grid-template-columns: 1.4fr 1fr;
      align-items: center;
      min-height: 275px;
      padding: clamp(26px, 5vw, 52px);
      border-radius: 24px;
      color: white;
      background: linear-gradient(115deg, #202c86, #394bc0 70%, #5164cd);
    }
    .hero-copy { position: relative; z-index: 1; }
    .eyebrow { margin-bottom: 10px; font-size: 14px; font-weight: 700; }
    .hero h1 {
      font-size: clamp(38px, 5.4vw, 62px);
      line-height: 1.12;
      letter-spacing: -.065em;
    }
    .hero h1 em { color: var(--lime); font-style: normal; }
    .hero-copy > p:last-child { margin-top: 16px; line-height: 1.7; }
    .ticket {
      justify-self: center;
      width: min(100%, 250px);
      padding: 22px 26px;
      border-radius: 17px;
      background: var(--lime);
      color: #202758;
      box-shadow: 12px 13px 0 #19256970;
      transform: rotate(-9deg);
    }
    .ticket strong { display: block; font: 900 43px/.92 Arial, sans-serif; }
    .ticket small {
      display: block;
      margin-top: 14px;
      padding-top: 10px;
      border-top: 2px dashed #20275870;
      font: 700 11px Arial, sans-serif;
      letter-spacing: .13em;
    }

    .section-head { margin: 28px 0 15px; flex-wrap: wrap; }
    .section-title { display: flex; align-items: baseline; gap: 10px; }
    .section-title h2 { font-size: 23px; letter-spacing: -.045em; }
    .count, .small { color: var(--muted); font-size: 13px; }
    .search {
      width: min(100%, 240px);
      padding: 11px 15px;
      border: 1px solid var(--line);
      border-radius: 11px;
      color: var(--ink);
      background: white;
    }
    .grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
    .college-card, .shop {
      border: 1px solid var(--line);
      border-radius: 15px;
      background: white;
    }
    .college-card {
      display: flex;
      align-items: center;
      gap: 13px;
      min-height: 83px;
      padding: 15px;
      text-decoration: none;
      transition: border-color .15s, transform .15s;
    }
    .college-card:hover { transform: translateY(-2px); border-color: #9ba8e6; }
    .emblem {
      flex: none;
      display: grid;
      place-items: center;
      width: 43px;
      height: 43px;
      border-radius: 12px;
      background: var(--tint);
      color: #263450;
      font-size: 23px;
      font-weight: 800;
    }
    .college-info strong, .college-info small { display: block; }
    .college-info strong { font-size: 16px; letter-spacing: -.04em; }
    .college-info small { margin-top: 5px; color: var(--muted); font-size: 12px; }
    .arrow { margin-left: auto; color: var(--blue); }

    .back { display: inline-block; margin-bottom: 15px; color: var(--blue); }
    .college-banner { padding: 24px; border-radius: 17px; background: #e9edff; }
    .college-banner h1 { font-size: clamp(26px, 4.5vw, 40px); letter-spacing: -.055em; }
    .college-banner p { margin-top: 8px; font-size: 14px; line-height: 1.65; }
    .sources {
      margin: 14px 0;
      padding: 11px 16px;
      border: 1px solid var(--line);
      border-radius: 12px;
      background: white;
    }
    .sources ul { margin-bottom: 3px; padding-left: 20px; }
    .sources li { margin: 7px 0; font-size: 14px; }
    .sources a, .shop a { color: var(--blue); text-underline-offset: 3px; }
    .filters { display: flex; flex-wrap: wrap; gap: 7px; margin: 17px 0 22px; }
    .filter, .reset {
      padding: 8px 15px;
      border: 1px solid var(--line);
      border-radius: 999px;
      color: var(--ink);
      background: white;
    }
    .filter[aria-pressed="true"] {
      border-color: var(--blue);
      color: white;
      background: var(--blue);
    }
    .shop-grid { align-items: start; }
    .shop { padding: 19px; }
    .shop h3 { margin: 9px 0 5px; font-size: 21px; letter-spacing: -.045em; }
    .badge {
      display: inline-block;
      padding: 4px 8px;
      border-radius: 6px;
      background: #edf0ff;
      color: #354294;
      font-size: 12px;
      font-weight: 700;
    }
    .benefit { line-height: 1.65; font-size: 15px; }
    .shop details {
      margin-top: 13px;
      padding-top: 10px;
      border-top: 1px solid var(--line);
      font-size: 13px;
      line-height: 1.65;
    }
    .shop details p { margin-top: 7px; color: var(--muted); }
    .links { display: flex; flex-wrap: wrap; gap: 6px 14px; }
    .empty {
      padding: 25px;
      border: 1px dashed var(--line);
      border-radius: 14px;
      text-align: center;
      color: var(--muted);
    }
    .reset { margin-top: 10px; }
    footer { border-top: 1px solid var(--line); }
    .footer-inner { min-height: 62px; color: var(--muted); font-size: 13px; }

    @media (max-width: 850px) {
      .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 600px) {
      .wrap { width: min(100% - 28px, 1100px); }
      .topbar-inner { min-height: 56px; }
      .hero { grid-template-columns: 1fr; min-height: 225px; }
      .ticket { display: none; }
      .grid { grid-template-columns: 1fr; }
      .search { width: 100%; }
      .college-card { min-height: 68px; }
      .section-head { align-items: stretch; }
      .footer-inner { flex-wrap: wrap; justify-content: flex-start; padding-block: 14px; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { transition: none !important; }
    }
  </style>
</head>

<body>
  <header class="topbar">
    <div class="wrap topbar-inner">
      <a class="brand" href="#home">ERICA PASS</a>
      <span class="campus">한양대학교 ERICA</span>
    </div>
  </header>

  <main class="wrap">
    <noscript>단과대학과 업체를 보려면 브라우저에서 자바스크립트를 켜 주세요.</noscript>

    <section id="home-page">
      <div class="hero">
        <div class="hero-copy">
          <p class="eyebrow">캠퍼스 제휴 가이드</p>
          <h1>우리 단과대,<br><em>어디서 할인받지?</em></h1>
          <p>단과대학을 선택하고 학교 앞 식당, 카페, 놀거리 혜택을 찾아보세요.</p>
        </div>
        <div class="ticket" aria-hidden="true">
          <strong>ERICA<br>PASS</strong>
          <small>CAMPUS BENEFITS</small>
        </div>
      </div>

      <div class="section-head">
        <div class="section-title">
          <h2 id="directory-title" tabindex="-1">단과대학 선택</h2>
          <span class="count" id="college-count" role="status"></span>
        </div>
        <input class="search" id="college-search" type="search"
               placeholder="단과대학 이름 검색" aria-label="단과대학 이름 검색">
      </div>
      <div class="grid" id="colleges"></div>
      <div class="empty" id="no-colleges" hidden>
        <p>검색 결과가 없어요. 대학 이름의 일부로 다시 찾아보세요.</p>
        <button class="reset" id="clear-colleges" type="button">전체 대학 보기</button>
      </div>
    </section>

    <section id="college-page" hidden>
      <a class="back" href="#directory">← 다른 단과대학 선택</a>
      <div class="college-banner">
        <h1 id="college-title" tabindex="-1"></h1>
        <p id="college-note"></p>
      </div>

      <details class="sources" id="sources">
        <summary id="source-title">학생회 제휴 공지</summary>
        <ul id="source-list"></ul>
      </details>

      <div class="filters" id="filters" role="group" aria-label="업종 선택"></div>

      <div class="section-head">
        <div class="section-title">
          <h2 id="result-title">전체 업체</h2>
          <span class="count" id="shop-count" role="status"></span>
        </div>
        <input class="search" id="shop-search" type="search"
               placeholder="업체명 검색" aria-label="업체명 검색">
      </div>

      <div class="grid shop-grid" id="shops"></div>
      <div class="empty" id="no-shops" hidden>
        <p id="empty-message"></p>
        <button class="reset" id="clear-shops" type="button">전체 업체 보기</button>
      </div>
    </section>
  </main>

  <footer>
    <div class="wrap footer-inner">
      <b>ERICA PASS</b>
      <span>한양대학교 ERICA · 오픈소스SW 팀 프로젝트</span>
    </div>
  </footer>

  <!--
    # 줄은 단과대학, @ 줄은 해당 대학의 인스타그램 공지입니다.
    업체 한 줄의 형식은 카드번호|업종|업체명|혜택|추가조건 입니다.
    카드번호는 인스타그램 게시물의 첫 장부터 1로 셉니다.
    업종 표기는 아래 JavaScript의 categoryNames에서 수정합니다.
  -->
  <script id="partnership-data" type="text/plain">
#advanced
@DWAg3DXic2y|외식|2026-03-17
2|한|기찬고기|4명 이상이면 냉국수·찌개·버섯 중 1개
2|한|이서식당|2명부터 음료 1캔, 4명부터 음료 2캔 또는 주류 1병
2|한|교반|주류·안주 3만원 이상 주문 시 육회 한 접시|4인 이상 테이블은 음료 2개
2|중|보배반점|4인 이상 테이블에 마라만두 4개
2|중|도야짬뽕|2인 이상 방문 시 음료 1캔
3|양|페퍼로니버튼|피자 주문 시 캔 음료 1개|학생증 지참. 피자 크기 제한 없음
3|외|참새방앗간|3명 이상이면 음료 또는 사리 1인분
3|한|육앤샤|4인분 이상 주문 시 육회비빔밥 또는 소주 3,000원|두 혜택 모두 오후 6시 이후 방문 시 적용
3|한|유가네닭갈비|음료 1캔|2인 이상 방문하거나 단품 고기 메뉴 주문
3|양|이삭토스트|토스트와 음료를 함께 사면 1,000원 할인
4|양|양식당|2명 이상이면 빅갈릭바게트 또는 음료 1캔
4|양|앤의식탁|2인 이상 방문 시 음료 1캔
4|양|언니네 화덕핏짜|3인 이상 테이블에 음료 1개|현금·계좌이체 시 메뉴당 1,000원 할인
4|외|버텍스|추가 메뉴 1회 무료. 4인 이상 주문 시 음료 1캔|닭고기·새우·야채 볶음밥 추가 제외. 포장도 적용
4|한|예산닭갈비감자탕|테이블마다 음료 1캔
5|한|신선샤브&칼국수|야채·버섯·칼국수·물만두·볶음밥·탄산음료 중 1개|학생증 지참. 네이버 영수증 혜택 중복 가능
5|외|미쳐버린파닭|테이블당 1,000원 상당 서비스|7만원 이상 주문 시 떡볶이 1인분
5|일|정직유부|1인분 구매 시 팩 음료
5|외|더치킨|사계천왕 또는 치뽀끼 주문 시 감자튀김
5|일|핵밥|4인 이상 테이블에 가라아게 5개 또는 인당 음료 1캔|네이버 리뷰 작성 필요. 중복 불가
6|한|원조감자탕 일미집|2명당 음료 1캔. 감자탕 주문 시 사리
6|한|일미닭갈비파전|닭갈비 3인분 주문 시 볶음밥 1인분|테이블 전원이 첨단융합대학 학생일 때 적용
6|한|동아리식당|3명 이상이면 된장찌개 또는 순두부찌개 1인분
6|중|탕화쿵푸|2인 이상이면 탄산·중국 음료 또는 주류 1병 2,000원 할인|마라탕 12,000원 이상 주문 시 꼬치 1개. 중복 불가
6|한|동양솥밥|4인 이상 방문 시 계절 사이드 메뉴|학생증 지참 및 카카오톡 채널 추가
7|중|홍성마라미방|3인 이상 테이블 음료 1개 또는 현금 1만원 이상 결제 시 5% 할인
@DWAhBK0Cal0|카페·주류|2026-03-17
2|카|헤브론카페|음료 500원 할인. ‘만원의 행복’ 메뉴 1,000원 할인
2|디|신디도넛|음료와 도넛 합계 1만원부터 5%, 5만원부터 7% 할인|현금 또는 계좌이체
2|카|코이노커피|방문 인원 1명당 500원 할인|매장·포장 가능
2|카|시저커피|음료 한 잔당 500원 할인
2|카|묵커피바|15,000원 이상 결제 시 10% 할인. 주문제작 케이크 2,000원 할인|주말 제외
3|카|썬더커피|음료 4잔 주문 시 벤티 아메리카노 1잔|포장 시 적용. 개별 결제 가능
3|카|오멜트|음료는 매장 500원·포장 1,000원 할인|음료와 디저트를 함께 사면 매장 1,000원·포장 1,500원 할인
3|카|UP플레이스|포장 음료 또는 매장 아메리카노 500원 할인|매장 아메리카노 크기 제한 없음
3|카|이스턴문|12~17시 인당 500원 할인. 17시 이후 주류 4개 이상 주문 시 감자칩|스토리 태그 후 공유 또는 영수증 리뷰
3|카|카페 디캔바스|아메리카노 500원 할인
4|술|로드락비어|18시 이전 방문 시 음료 2캔 또는 생맥주 1잔
4|술|만취|3인 이상에 1인 1병이면 라면 또는 우동. 4인 이상 테이블은 파인애플 샤베트 1개
4|술|역전할머니맥주|3인 이상이면 테이블당 음료 1캔
4|술|달달포차|계좌이체 시 소주·맥주 병당 500원 할인|다른 이벤트와 중복 불가
4|술|써클|현금·계좌이체로 5만원 이상 결제 시 5% 할인|4인 이상 음료 1개. 메인 메뉴 3개 이상 주문 시 소주 1병
5|술|더술|2~3인 음료 1캔, 4인 이상 서비스 메뉴|현금·계좌이체 시 10% 할인
5|술|에이플러스|찌개류 라면사리 무제한. 10인 이하 테이블에 쭈쭈바|스토리 업로드 시 기본안주 라면. 심야 01~05시 적용
@DWAhCtxCQFv|생활·놀거리|2026-03-17
2|생|한양사|현금 5,000원 이상 결제 시 10% 할인
2|놀|슈퍼스타 코인노래연습장|3,000원 이상 결제 시 생수 1병|9곡 결제 시 2곡, 30분 이상 결제 시 10분 추가
2|놀|샛별 코인노래연습장|3,000원 이상 결제 시 생수 1병
@DW-e137iV6g|레드버튼 추가 제휴|2026-04-10
2|놀|레드버튼|식음료 결제액 10% 할인|첨단융합대 재학생 4명 이상이면 인당 1시간 쿠폰 1장

#engineering
@DVYePuXkVl1|식당 1편|2026-03-02
2|한|계림원 누룽지통닭|3명 이상 방문하면 음료 1개
2|한|교반육회비빔밥|식사 4명부터 음료 2개, 포차 3만원부터 육회 1개
2|한|기찬고기|4명부터 냉국수·버섯·된장찌개 중 1개
3|한|김밥큐|3명부터 음료 1개
3|한|대학통닭|홀 3명부터 작은 음료 1개, 4만원 이상 주문 시 감자튀김
3|중|대홍훠궈샤브샤브|2명 이상 무한리필 주문 시 음료 1개
4|한|더치킨|사계천왕 또는 치뽀끼 주문 시 감자튀김
4|중|도야짬뽕|방문 인원수만큼 군만두
4|한|동아리식당|3명 이상이면 된장찌개 또는 순두부찌개|1인 1메뉴 주문
5|한|동양솥밥|4명부터 랜덤 사이드 1개|방학에는 4명 중 1명만 공대생이어도 적용
5|한|돼지우리|현금·계좌이체 5% 할인, 냉면과 소주 각각 500원 할인|중복 가능
5|중|마라미방|1만원 이상 현금 결제 시 500원 할인 또는 3명 이상 방문 시 음료 1개|중복 불가
6|한|마티아스김밥|현금·계좌이체 500원 할인, 겨울에는 카드 결제 시 붕어빵 1개
6|한|미쳐버린 파닭|테이블당 1천원 상당 서비스. 7만원 이상 주문 시 떡볶이 1인분
6|한|밀숲|3명 이상 주문 시 만두 1천원 할인 또는 음료 1개
7|외|버텍스|추가 메뉴 1회 무료 또는 4인 이상 주문 시 음료 1캔|닭고기·새우·야채·볶음밥 추가 제외. 포장 가능, 중복 불가
7|중|보배반점|3명 이상 방문 시 테이블당 음료 1캔
7|한|소담골 오리마을|2명 이상 방문 시 테이블당 음료 1캔
8|양|소확행피자|전화 포장 주문 시 피자 한 판당 500mL 음료 1개
8|한|순뼈감|2명부터 음료 1개 또는 전골 주문 시 사리 1개
8|한|신선샤브앤칼국수|테이블당 사리·볶음밥·탄산음료 중 1가지|인원 제한 없음. 사리는 야채·버섯·칼국수·물만두 중 선택. 네이버 리뷰 중복 가능
9|한|신전떡볶이|테이블당 15,000원 이상 주문 시 기본 튀김 1개 또는 쿨피스
9|한|쌈&쌈|4명부터 음료 1개
9|양|앤의 식탁|2명당 음료 1캔
10|양|양식당|3명부터 에이드 또는 갈릭바게트
10|양|언니네화덕핏짜|3명 이상 테이블 음료 1캔 또는 현금·계좌이체 시 메인 메뉴당 1천원 할인|중복 불가
10|일|에비수|3명부터 음료 1캔
11|한|예산 닭갈비감자탕|테이블당 음료 1개
11|한|오늘도 부찌|3명 이상이면 음료·당면·포두부 사리 중 1개
11|외|오타코|2명당 음료 1개
@DVYeVNfkVWv|식당 2편|2026-03-02
2|양|올리바샌드위치|8천원 이상 구매 시 탄산음료 1캔
2|한|원조감자탕 일미집|2명 이상 각자 백반 주문 시 펩시제로 355mL 1캔. 감자탕 중 사이즈 이상이면 볶음밥 또는 사리|중복 불가
2|한|유가네닭갈비|단품 고기 메뉴 주문 시 음료 1캔
3|한|육앤샤|메뉴 4개 이상 주문 시 육회비빔밥 1개. 오후 6시 이후 소주 3천원
3|양|이삭토스트|토스트와 음료를 같이 사면 음료 1천원 할인
3|한|이서식당|2명당 음료 1캔, 4명당 음료 2캔 또는 주류 1병
4|외|인더비엣|4명부터 음료 1캔|네이버 리뷰 중복 가능
4|한|일미닭갈비파전|3인분 이상 주문 시 추가 볶음밥 1인분 또는 사리 무료|주문할 때 미리 요청
4|외|자이카 인도요리|테이블당 음료 1개 또는 5명 이상이면 믹스샐러드 1개|중복 불가
5|일|정직유부초밥|1인분 이상이면 음료 1개, 6만원 이상이면 우볶이 또는 유부초밥|반반 제외, 한 가지 맛 선택
5|한|젤리팩토리|2~5명 방문 시 음료 1개, 6명부터 2개
5|한|조박사부대찌개|2명부터 음료 1캔
6|외|참새방앗간|3명 이상 주문 시 사리 1개 또는 음료 1캔
6|일|코운즈|2명당 탄산음료 1개
6|한|큰맘할매순대국|현금·계좌이체 500원 할인
7|한|탐나는 바지락 손칼국수|현금·계좌이체 500원 할인
7|중|탕화쿵푸마라탕|12,000원 이상 주문 시 꼬치 1개
7|양|텐버거|15,000원 이상 주문 시 치즈스틱 2개·어니언링 3개·오징어링 2개 중 하나|11:00~13:30 제외. 자체 이벤트와 중복 불가
8|한|토마토도시락|매장에서 세트 메뉴 식사 시 500원 할인
8|양|토핑스온패티스|2명부터 감자튀김
8|양|파익스피크소다|4명부터 이달의 음료 1개
9|양|페퍼로니버튼|피자 한 판당 음료 1개
9|한|한양솥밥|2명부터 음료 1캔
9|일|핵밥|1인 1메뉴 주문 시 음료 1개씩
10|한|행컵|현금·계좌이체 500원 할인
10|한|홍당무|3명부터 음료 1캔
@DVYeYXPEXAB|카페|2026-03-02
2|카|떼드떼|음료 주문 시 2명 500원, 3명 1,000원, 4명 1,500원 할인|3명부터 사이즈업 등 대체 혜택 가능. 일행 중 공대생 1명으로 적용, 쿠폰 중복 불가
2|카|모모커피|메뉴 5개 이상 동시 주문 시 S 아메리카노 1잔|12:00~14:00 제외. S 아메리카노와 뚱카롱은 주문 수량 제외
2|카|묵커피바|15,000원 이상 주문 시 10% 할인|포장은 포장 할인 후 금액 기준
3|카|삐노누아|포장 음료 10%, 디저트 5% 할인|쿠폰 적립 불가
3|디|사리|전 메뉴 10% 할인
3|카|시저커피|전 메뉴 500원 할인|다른 이벤트 중복 불가
4|디|신디도넛|음료와 도넛을 함께 주문하면 1만원부터 5%, 5만원부터 7% 할인
4|카|썬더커피|음료 4잔 이상 주문 시 아이스 아메리카노 벤티 1잔|개별 결제 가능
4|카|아로하|커피 10%, 그 외 메뉴 5% 할인
5|카|어반플레이스|포장 전 음료 500원 할인, 매장은 아메리카노 500원 할인
5|카|오멜트|음료는 매장 500원·포장 1,000원 할인. 음료와 디저트는 매장 1,000원·포장 1,500원 할인
5|카|오쏘커피|포장 시 500원 할인
6|카|오얏리커피|인원수와 관계없이 음료 500원 할인
6|카|오토르테|4명 이상 단체석 이용 시 음료 잔당 300원 할인|최대 3시간. 최소 2시간 전 카카오톡 오픈채팅으로 알림
6|카|워터킹 커피 로스터스|병음료를 제외한 음료 500원 할인|12:00~14:00 제외. 할인 중복·포인트 적립 불가
7|카|이스턴문|12~17시 인당 음료 500원 할인, 17시 이후 주류 4잔 이상 주문 시 감자칩|중복 불가
7|카|카페미옐루|전 음료 500원 할인
7|카|코이노커피|학생증 제시 시 인당 500원 할인
8|카|코지홀리데이|4명 이상 포장 주문 시 1천원 추가 할인. 음료·베이커리 현금·계좌 결제 시 음료 10% 할인
8|카|투썸플레이스|15,000원 이상 주문 시 10% 할인
8|카|헤브론|만원의 행복 세트 1천원 할인 또는 음료 500원 할인
9|디|후식집|현금·계좌이체 5% 할인
@DVYedTDEZTm|술집|2026-03-02
2|술|달달포차|계좌이체 10% 할인 또는 주류 한 병당 500원 할인
2|술|더술|생일자 포함 4명 이상이면 서비스 안주 뽑기|생일 전날·당일·다음 날. 더술을 태그한 인스타 스토리 게시 및 별도 안주 주문
2|술|동그라미(써클)|4명부터 음료 1개, 현금·계좌이체 5% 할인
3|술|락|오후 9시까지 소주 무제한 4,000원
3|술|로드락비어|세트 주문 시 음료 또는 주류 1병. 20명 이상 방문 시 테이블당 주류 1병|세트 종류는 원문 확인. 중복 불가
3|술|만취|4명 이상 파인애플 샤베트, 주류 병당 500원 할인, 현금·계좌 결제 5% 할인, 시험기간 3명 이상 주류 반값 중 한 가지
4|술|밤새|4명 이하는 사리·음료·주먹밥 중 1개, 5명부터 감자튀김|테이블당 1회
4|술|에이플러스|찌개류 라면사리 무한리필, 10명 이하 인당 쭈쭈바 1개, 8시 이전 소주 1병|스토리 태그 필요, 중복 가능
4|술|역전할머니맥주|테이블당 음료 1개
5|술|이스턴문|12~17시 인당 음료 500원 할인, 17시 이후 주류 4잔 이상 주문 시 감자칩|중복 불가
@DVYefWoEaUT|기타 제휴|2026-03-02
2|생|브리쓰 복싱 앤 크로스핏|3개월 이상 신규 가입 시 2만원 추가 할인 및 사물함·티셔츠 이용권|최초 가입 시 학생증 제시
2|놀|샛별 코인노래연습장|3천원 이상 결제 시 물 1병
2|놀|슈퍼스타 코인노래연습장|3천원 이상 결제 시 물 1병. 9곡 이상 결제 시 2곡, 30분 이상 결제 시 10분 추가|물과 추가 이용 혜택 중복 가능
3|생|스튜디오 나우 필라테스|등록비 5% 할인|재등록 두 번까지 총 3회 적용
3|놀|큐 당구장|1만원 이상 이용 시 5% 할인
3|놀|트윈스 당구클럽|기본 시간 초과분 10분당 100원 할인
4|놀|포세이돈 PC카페|1만원 이상 충전 시 S, 2만원 이상 충전 시 L 음료
4|생|한양사 인쇄복사제본|5천원 이상 현금·계좌이체 시 10% 할인

#computing
@DWLGeKgj284|쪽문 근처 식당|2026-03-21
2|한|91콩삼|4인 테이블당 우동사리 또는 당면사리
2|한|일미닭갈비|3~4인 테이블당 볶음밥 1인분
2|한|젤리팩토리|4명 방문 시 콜라 1캔, 6명 이상이면 2캔
2|한|동아리식당|3명부터 된장찌개 또는 순두부찌개
2|한|원조감자탕일미집|2명 이상 각자 백반을 주문하면 펩시제로 355mL 1캔. 감자탕 중 사이즈 이상은 볶음밥 또는 사리
2|중|마라미방|3~4인 테이블 아이스티 1개. 1만원 이상 현금 결제 시 500원 할인
2|중|대홍훠궈샤브샤브|2명 이상 무한리필 주문 시 원하는 음료 1개
2|중|북경반점|테이블당 음료 1캔
3|일|핵밥|학생회 제휴 목록에 등록된 업체입니다. 세부 혜택은 매장 확인이 필요합니다.
3|일|정직유부|1인 1메뉴 주문 시 음료 또는 디핑소스, 3만원부터 작은 컵라면, 6만원부터 우볶이 또는 유부초밥|유부초밥은 한 가지 맛 선택, 반반 제외
3|양|토핑스온패티스|2명부터 감자튀김
@DWLGlz5j2bk|안단테 광장 근처 식당|2026-03-21
2|한|교반육회비빔밥|식사 4명당 음료 2개, 포차 3만원 이상 주문 시 육회 1개|중복 불가
2|한|밀숲|3명 이상이면 음료 1개 또는 만두 1천원 할인
2|한|이서식당|2명부터 음료 1개, 4인 테이블은 음료 2개 또는 주류 1병|중복 불가
2|한|유가네닭갈비|고기 단품 메뉴 주문 시 테이블당 음료 1개
2|한|돼지우리|현금·계좌이체 5% 할인, 냉면 500원 할인|중복 가능
2|한|육앤샤|18시 이후 소주 3천원. 샤브 4인분 이상 주문 시 육회비빔밥 또는 샤브 1인분
2|한|조박사부대찌개|2명 이상 방문 시 음료 1개
2|한|계림원|세트마다 주먹밥 또는 계란찜, 통닭 메뉴마다 음료 1개|중복 가능
2|한|쌈앤쌈|현금·계좌이체 10% 할인, 4명부터 음료 2개|중복 가능
2|한|소담골오리마을|3명 이상이면 음료 1개
2|한|풍차이야기|현금·계좌이체 10% 할인, 4명부터 음료 2개|중복 가능
2|한|탐나는바지락손칼국수|현금·계좌이체 10% 할인
2|한|홍당무|3명부터 음료 1개
2|중|도야짬뽕|인원당 만두 1개
2|중|탕화쿵푸마라탕|2명 이상이면 음료 1개 또는 주류 1개 2천원 할인. 12,000원 이상 결제 시 꼬치 1개|중복 불가
2|일|에비수|2인 테이블당 음료 1개
2|일|코운즈|2인 테이블당 음료 1개
3|양|페퍼로니버튼|피자 한 판당 음료 1개 또는 플레인프라이|피자 크기 제한 없음
3|양|텐버거|15,000원 이상 주문 시 치즈스틱 2개·어니언링 3개·오징어링 2개 중 하나|11:00~13:00 제외. 매장 이벤트 중복 불가
3|양|앤의식탁|2인 테이블당 음료 1개
3|외|버텍스|추가 메뉴 1회 무료|닭고기·새우·야채·볶음밥 제외
3|양|언니네화덕핏짜|3명 이상 테이블 음료 1개. 현금·계좌이체 시 메뉴당 1,000원 할인
3|양|파익스피크소다|4인 테이블에 오늘의 음료 1잔|타코나 햄버거 1인 1메뉴 주문
3|외|오타코|2인 테이블당 2천원 음료
3|양|이삭토스트|세트 주문 시 1천원 할인
3|외|참새방앗간|3인분 이상 주문 시 사리 한 종류 추가
3|한|행컵|10만원 이상 단체 주문 시 개당 1천원 할인 및 배달. 1만원 이상 현금·계좌이체 시 토핑 또는 음료 1개|매장 이벤트 중복 가능
@DWLGsLsjxyr|술집|2026-03-21
2|술|락|소주 무제한 요금 1천원 할인|일행 전원이 소융대생일 때 참이슬·처음처럼·진로·새로에 적용
2|술|역전할머니맥주|3명부터 탄산음료 1개
2|술|만취|4인 테이블당 샤베트 1회, 2인 테이블당 음료 1개
2|술|이스턴문|12~17시 인당 500원 할인, 17시 이후 주류 4개 이상 주문 시 감자칩
2|술|동그라미(써클)|4명 이상 테이블 음료 1캔. 5만원 이상 현금·계좌이체 시 5% 할인|중복 가능
2|술|로드락비어|4명부터 음료 1개 또는 생맥주 500mL. 4만원 이상 주문 시 감자 메뉴 1개|중복 불가
2|술|에이플러스|4명부터 매장 태그 스토리 게시 시 소주 1병. 8명 이하 주류 병당 500원 할인. 김치찌개 작은 사이즈는 라면사리 1개, 큰 사이즈는 무한리필|소융대생 1명 이상 포함, 오전 2시까지. 제휴끼리 중복 가능, 매장 자체 행사 제외
2|술|더치킨|위풍당닭·사계천왕·치뽀끼 중 하나 주문 시 감자튀김
2|술|더술|2~3인 테이블 음료 1개, 4명부터 서비스 메뉴. 현금·계좌이체 10% 할인|결제 할인과 인원 혜택 중복 가능
2|술|허구헌날위스키클럽|인당 주류 결제액 15,000원 이상이면 나초
2|술|달달포차|계좌이체 시 소주·맥주 병당 500원 할인
2|술|미쳐버린파닭|테이블당 1천원 상당 서비스. 7만원 이상 주문 시 떡볶이 1인분
@DWLGxXoDxuM|카페·디저트|2026-03-21
2|카|떼드떼|2명 500원, 3명 1천원, 4명 이상 1,500원 할인|3명부터 사이즈업 등 대체 혜택 가능. 여름에 음료+컵빙수 500원, 음료 2잔+2인 빙수 1,500원 할인. 중복 불가
2|카|코이노커피|1인 1음료 주문 시 잔당 500원 할인
2|카|시저커피|음료 주문 시 인당 500원 할인
2|카|묵커피바|15,000원 이상 주문 시 10% 할인. 주문제작 홀케이크 2천원 할인|주말 제외, 중복 가능
2|카|레이지그라운드|학생회 제휴 목록에 등록된 업체입니다. 세부 혜택은 매장 확인이 필요합니다.
2|카|아로하|커피 10%, 그 외 음료 5% 할인|중복 불가
2|카|썬더커피|음료 4잔 주문 시 벤티 아메리카노 1잔|개별 결제 가능
2|카|오얏리커피|메뉴당 500원 할인
2|디|신디도넛|음료와 도넛을 함께 1만원 이상 사면 5%, 5만원 이상 사면 7% 할인|현금·계좌이체
3|카|UP플레이스(어반)|매장 아메리카노 500원 할인, 포장 전 음료 500원 할인
3|카|삐노누아|포장 전 음료 10% 할인. 매장에서 1인 1음료와 디저트 주문 시 디저트 300원 할인|포장 시 쿠폰 적립 불가
3|카|오쏘커피|포장 또는 매장 이용 시 음료 잔당 500원 할인|매장 할인은 일요일 제외
3|카|트라이뽀티|현금·계좌이체 결제 시 8천원 이상 500원 할인, 4잔 이상 1천원 할인
3|카|코지홀리데이|4명 이상 포장 주문 시 1천원 할인 또는 음료·베이커리 현금·계좌 결제 시 10% 할인|중복 불가
3|카|워터킹커피로스터스|특가 메뉴를 제외한 커피·음료 500원 할인|평일 12~14시 제외. 인당 1잔, 포인트 및 중복 할인 불가
3|카|모모커피|음료 5잔 이상 구매 시 S 아메리카노 1잔 또는 아이스크림 토핑|S 아메리카노·마카롱은 수량 제외
@DWLG4Hdj5Eg|놀거리·운동|2026-03-21
2|놀|슈퍼스타코인노래연습장|3천원 이상 결제 시 물 1병. 9곡 결제 시 2곡, 30분 결제 시 10분 추가
2|놀|샛별코인노래연습장|3천원 이상 결제 시 물 1병
2|놀|큐당구장|인당 이용요금 1만원 이상이면 5% 할인|시간대 제한 없음
2|생|브리드복싱 GYM|처음 3개월 이상 가입하면 이벤트 가격에서 2만원 할인, 사물함·티셔츠 이용권 제공|가입할 때 소융대 학생 인증

#pharmacy
@Dcu210Rnxqm|2학기 추가 제휴|2026-08-31|2026년 2학기 추가 제휴
2|카|아로하|커피 10%, 그 외 메뉴 5% 할인
3|양|몬스터 도우|2명 이상이면 음료 1캔 또는 피자 2판 주문 시 테이블당 사이드 1개|중복 불가
@DVaLpzSDz37|식당|2026-03-02
2|한|돼지우리|현금·계좌이체 5% 할인, 냉면류 500원 할인|중복 가능
3|한|이서식당|2명 이상 식사 시 음료 1병, 4명 이상이면 주류 1병 또는 음료 2병|중복 불가
4|한|91콩삼|4인 테이블당 우동사리 또는 당면사리
5|양|언니네 화덕핏짜|3명 이상이면 테이블당 음료 1개, 현금·계좌이체 시 메인 메뉴당 1천원 할인|중복 가능
6|외|인더비엣|4명부터 음료 1개
7|양|이삭토스트|토스트와 음료 세트 구매 시 1천원 할인
8|양|앤의식탁|2명부터 음료 1개
9|한|일미닭갈비파전|인원수에 관계없이 3인분 이상 주문 시 볶음밥 1인분
10|중|마라미방|3명 이상 식사 시 음료 1개, 6만원 이상 물만두, 7만원 이상 꿔바로우(소) 또는 라조기|중복 불가. 7만원 혜택 메뉴는 주방 상황에 따라 결정
11|한|육앤샤|오후 6시 이후 샤브샤브 4인분 이상 주문 시 테이블당 육회비빔밥 또는 샤브샤브 1인분
12|한|신선샤브&칼국수|3명부터 음료 1캔
13|일|코운즈|3명부터 음료 1캔
14|한|계림원|3명부터 음료 1캔
15|한|소담골|3명부터 음료 1캔
@DVaMCHID-dy|술집·여가·스터디카페|2026-03-02
2|술|에이플러스|찌개 주문 시 라면사리 무한리필. 17~20시 약대 재학생 포함 시 모든 주종 병당 500원 할인. 단체 행사 예약 시 아이스크림|단체 행사 혜택은 개강·종강 총회 제외. 월요일 무료 대관은 3일 전 예약 및 뒷정리 조건
3|술|더술|현금·계좌이체 10% 할인. 2~3명은 음료, 4명부터 서비스 메뉴|결제 혜택과 인원 혜택 중복 가능
4|술|미쳐버린 파닭|테이블당 1천원 상당 서비스. 7만원 이상 주문 시 떡볶이 1인분|중복 가능
5|술|더치킨|사계천왕 또는 치뽀끼 주문 시 감자튀김
6|술|교반|4인 식사 시 음료 2개, 포차에서 3만원 이상 주문 시 육회 한 접시
7|술|달달포차|계좌이체 시 소주·맥주 병당 500원 할인
8|술|만취|4명 이상 방문 시 샤베트
10|놀|포세이돈PC|1만원 이상 충전 시 S 음료 1잔
11|놀|슈퍼스타 코인노래방|3천원 이상 결제 시 물 1병. 9곡 결제 시 2곡 또는 30분 결제 시 10분 추가
12|생|어반스터디카페|기간권·정액권 10% 할인, 기간권은 사물함 1개월 무료
@DVaMWGkj2NJ|카페|2026-03-02
2|카|모모커피|음료 5잔 이상 구매 시 S 아메리카노 1잔 또는 아이스크림 토핑|S 아메리카노와 마카롱은 수량 제외, 중복 불가
3|카|이스턴문|12~17시 스토리에 매장 태그 시 음료 500원 할인. 18시 이후 주류 4잔과 스토리 공유 시 감자칩 또는 웨지|각 1회
4|카|오얏리커피|전 메뉴 500원 할인
5|디|신디도넛|도넛과 음료를 함께 1만원 이상 현금·계좌이체로 구매 시 5% 할인
6|카|코이노커피|학생증을 제시한 인원에 대해 전 메뉴 500원 할인
7|카|UP플레이스|포장 전 음료 500원 할인. 매장 아메리카노는 크기에 관계없이 500원 할인
8|카|묵커피바|15,000원 이상 결제 시 10% 할인 또는 주문제작 홀케이크 2천원 할인|주말 제외
9|카|코지홀리데이|4잔 이상 포장하면 1천원 추가 할인, 현금·계좌이체로 음료 결제 시 10% 할인|중복 가능. 포장 주문 쿠폰 도장 2개 인정

#global
@DWlOQeAE21l|술집|2026-04-01
2|술|만취|2명 방문 시 해장라면, 4명 이상 방문 시 샤베트
3|술|더술|2~3명은 음료, 4명 이상은 서비스 메뉴. 현금·계좌이체 10% 할인|방문 사진이나 주문 메뉴를 게시물·스토리에 올리면 인원 혜택 중복 가능. 결제 할인 중복 가능
4|술|교반|4명 이상 식사 시 음료 2캔. 주류 이용 테이블 3만원 이상이면 육회 한 접시
5|술|써클|4명 이상이면 음료 1캔, 테이블당 메인 메뉴 2개 이상이면 감자튀김
6|술|로드락비어|4명 이상이면 음료 1캔
@DWlTw_Uk-iY|식사 1편|2026-04-01
2|한|91콩삼|4인 테이블에 우동사리 또는 당면사리
3|한|계림원|3만원 이상 주문 시 주류 또는 음료 1개. 계좌이체 10% 할인
4|한|기찬고기|4명 이상이면 된장찌개·버섯·냉국수 중 1개
5|한|더치킨|사계천왕 또는 치뽀끼 주문 시 감자튀김
6|중|도야짬뽕|인원당 만두
7|한|동아리식당|3명 이상이면 11~14시에는 캔음료 1개, 그 외 시간에는 순두부 또는 된장찌개
8|한|돼지우리|냉면 500원 할인, 현금·계좌이체 5% 할인
9|중|마라미방|3명부터 음료 1캔 또는 1만원 이상 결제 시 500원 할인|중복 불가
10|한|미쳐버린 파닭|테이블당 1천원 상당 상품. 7만원 이상 주문 시 1~2인분 떡볶이
11|한|밀숲|3명 이상 방문 시 음료 1캔, 만두 주문 시 1천원 할인
12|외|버텍스|추가 메뉴 1회 무료. 4명 이상 주문 시 음료 1캔|닭고기·새우·야채볶음밥 추가 제외. 포장 적용
13|한|샤브칼국수|테이블당 음료 1캔 또는 사리
14|한|신전떡볶이|테이블 주문액 15,000원 기준 기본 튀김 4종 중 1개 또는 쿨피스 1개
15|양|앤의 식탁|2명부터 음료 1캔
16|양|양식당|2명부터 갈릭바게트 또는 음료 1캔
17|양|언니네 화덕핏짜|3명 이상 주문 시 탄산음료 1캔. 현금·계좌이체 시 메인 메뉴당 1천원 할인
18|일|에비수|3명부터 음료 1캔
19|외|오타코|2명당 2천원 음료 1개
20|양|올리바 샌드위치|테이블 구매액 8천원당 탄산음료 1잔
@DWlUEBYk6Yj|식사 2편|2026-04-01
2|한|유가네|고기류 단품 2인분 이상 주문 시 음료 1캔
3|한|육앤샤|샤브샤브 4인 이상 주문 시 육회비빔밥 또는 샤브샤브 1인분 추가. 소주 3천원|주문 전에 제휴 이용 요청
4|양|이삭토스트 안산한양대점|토스트와 음료 세트 주문 시 1천원 할인
5|한|이서식당|2명부터 음료 1캔, 4명부터 음료 2캔 또는 주류 1병
6|외|자이카|테이블당 라씨 1개 또는 5명 이상 샐러드|주문 건당 한 번, 중복 불가
7|일|정직유부|1인 1메뉴 주문 시 피크닉 또는 디핑소스. 3만원 이상 작은 컵라면, 6만원 이상 우볶이 또는 유부초밥|유부초밥은 반반 제외, 한 가지 맛 선택
8|한|조박사부대찌개|테이블당 음료 1캔
9|외|참새방앗간|3명 이상 방문 시 사리 또는 음료
10|일|코운즈|2명 이상이면 음료 1개
11|한|탐나는바지락손칼국수|계좌이체 10% 할인
12|양|텐버거|15,000원 이상 주문 시 치즈스틱 2개·어니언링 3개·오징어링 2개 중 하나|11:00~13:30 제외. 다른 이벤트 중복 불가
13|양|토핑스온패티스|2명 이상 방문 시 감자튀김
14|한|행컵|1만원 이상 계좌이체 시 토핑 또는 음료. 10만원 이상 단체 배달 주문 시 컵당 1천원 할인
15|양|R샐러드카페|샐러드와 음료 주문 시 5% 할인|포장 시 먼저 전화
@DWlUIh2E2oV|카페|2026-04-01
2|카|모모커피|음료 5잔 이상 동시 주문 시 S 아메리카노 한 잔 또는 아이스크림
3|카|묵커피바|주문제작 케이크 2천원 할인. 15,000원 이상 구매 시 10% 할인
4|디|신디도넛|음료와 도넛을 함께 구매하면 1만원부터 5%, 5만원부터 6% 할인|현금 또는 계좌이체만 적용
5|카|어반 플레이스|포장 음료 500원 할인, 매장 아메리카노 500원 할인
6|카|워터킹|커피·음료 잔당 500원 할인|평일 12~14시 제외. RTD 음료·프리커피·특가 메뉴 제외(생딸기우유 가능). 인당 1잔, 포인트·중복 할인 불가
7|카|이스턴문|12:00~17:30 음료 500원 할인. 음료 4잔 이상 주문 시 작은 감자칩 또는 웨지
8|카|코지 홀리데이|4명 이상 포장 주문 시 1천원 할인. 현금·계좌 결제 시 음료 10% 할인
@DWlUOwokzmZ|활동|2026-04-01
2|카|레이지그라운드|학생증 제시 후 카운터에서 식사류 주문 시 500원 할인
3|생|브리드 복싱 짐|처음 3개월 이상 등록하면 2만원 할인 및 사물함·티셔츠 무료
4|놀|홈즈앤루팡|무인 매장에 문자로 학생증 인증 시 30분 연장

#culture
@DV5O3yPkhtg|커컬대 제휴 업체|2026-03-14
2|한|기찬고기|4명 이상이면 테이블당 된장찌개·냉국수·버섯 중 2가지
3|한|더치킨|사계천왕 또는 치뽀끼 주문 시 감자튀김
4|중|도야짬뽕|인원당 만두 1개
5|한|밀숲|3명 이상이면 테이블당 음료 1캔
6|한|조박사 부대찌개|테이블당 음료 1캔
7|한|홍당무|3명부터 음료 1개
8|중|홍성 마라미방|3명부터 음료 1캔
9|양|언니네 화덕핏짜|3명 이상이면 테이블당 음료 1캔. 현금·계좌이체 시 메인 메뉴당 1천원 할인
10|한|원조청학칡냉면|4명 이상 방문해 만두 주문 시 만두 추가. 25,000원 이상이면 음료 1캔, 5만원 이상이면 만두 추가 및 사리 또는 음료 중 하나
11|양|앤의 식탁|2명부터 음료 1개
12|한|유가네닭갈비|단품 메뉴 주문 시 음료 1캔|볶음밥 제외
13|양|이삭토스트|토스트와 음료 세트 구매 시 1천원 할인
14|양|텐버거|15,000원 이상 주문 시 치즈스틱 2개·어니언링 3개·오징어링 2개 중 하나
15|양|페퍼로니버튼 에리카점|피자 주문 시 콜라 또는 사이다 1캔
16|카|떼드떼|2명 500원, 3명 1천원, 4명 1,500원 할인|3명은 아메리카노 사이즈업, 4명은 2잔 사이즈업 또는 쿠키 1개 선택 가능
17|카|시저커피|음료 주문 시 500원 할인
18|카|오얏리커피|모든 제조 음료 500원 할인
19|술|더술|2~3명은 음료 1캔, 4명부터 서비스 메뉴 1개. 현금·계좌이체 시 10% 할인|결제 할인과 인원 혜택 중복 가능. 방문 사진·메뉴를 게시물이나 스토리에 올리면 인원 혜택도 중복 가능
20|놀|슈퍼스타 코인노래연습장|3천원당 생수 1병. 9곡 결제 시 2곡 또는 30분 결제 시 10분 추가

#business
@Dd2n2KmEx3V|3차 추가 제휴|2026-09-28|2026.09.29 ~ 2026.12.21
2|카|UP플레이스|매장에서 아메리카노 결제 시 500원 할인
2|한|육회바른연어|3만원 이상 주문 시 소주 병당 1,900원. 3명 이상이 주류 주문 시 날치알 주먹밥·인당 새우튀김 1개·감자튀김 중 선택|중복 불가. 소주 혜택은 직원 호출 후 문의
2|양|쓰리파스타|2명 이상이면 음료 1개. 현금 결제 시 인당 일부 할인|중복 가능. 공지에 현금 할인액 미기재
@DVvU8bMk_lx|밥집|2026-03-11
2|양|양식당|2명부터 갈릭바게트 또는 캔음료
2|양|앤의식탁|2명당 음료 1캔
2|외|인더비엣|4명 이상 방문 시 음료 또는 튀김 4종 중 1개|고구마롤·새우롤·꽃게롤·웨딩샤오마이 중 선택
2|양|페퍼로니버튼|테이블에서 피자 한 판 주문 시 음료 1캔
3|한|탐나는바지락손칼국수|계좌이체 10% 할인
3|한|동양솥밥|4인 테이블당 사이드 메뉴 1개
3|외|자이카|테이블당 라씨·콜라·에이드 중 하나. 5명 이상 방문 시 샐러드
3|일|코운즈|2명 이상이면 테이블당 음료 1캔
4|한|유가네닭갈비|2명 이상 단품 메뉴 주문 시 테이블당 음료 1캔
4|중|마라미방|3명부터 음료 1개 또는 1만원 이상 현금 결제 시 500원 할인. 2명 이상 주문 시 쿠폰 추가 적립|음료와 현금 할인 중복 불가
4|한|밀숲|3명 이상 방문 시 음료 1캔. 만두 1천원 할인
4|일|정직유부|1인 1메뉴 주문 시 음료 또는 디핑소스. 6만원 이상 주문 시 우볶이 또는 유부초밥|유부초밥은 반반 제외, 한 가지 맛 선택
5|한|계림원|테이블당 3만원 이상 주문 시 주류 또는 음료 1캔
5|한|91콩삼|4명당 우동사리 또는 당면사리 1개
5|한|일미|3인분 이상 주문하면 볶음밥 1인분
5|외|버텍스|추가 메뉴 1회 무료. 4명 이상 방문 시 음료 1캔|닭고기·새우·야채·볶음밥 추가 제외. 포장 동일 적용
6|양|텐버거|15,000원 이상 주문 시 치즈스틱 2개·어니언링 3개·오징어링 2개 중 하나|11:00~13:30 제외. 다른 이벤트 중복 불가
6|외|참새방앗간|3명 이상 방문 시 음료 또는 사리 추가
6|한|젤리팩토리|테이블당 음료 1개
6|한|토마토도시락|매장에서 세트 메뉴 주문 시 500원 할인
7|양|토핑스온패티스|2명부터 감자튀김
7|한|더치킨|사계천왕 또는 치뽁 주문 시 감자튀김
7|양|언니네 화덕핏자|3명부터 탄산음료 1캔. 현금 결제 시 메인 메뉴당 1천원 할인
7|한|이서식당|2명 방문 시 음료 1캔, 4명 방문 시 음료 2캔 또는 주류 1병
8|한|미쳐버린 파닭|테이블당 1천원 상당 서비스. 7만원 이상 주문 시 떡볶이 1인분
8|한|육앤샤|샤브샤브 4인분 이상 주문 시 샤브샤브 또는 육회비빔밥. 18시 이후 소주 병당 3천원|직원에게 별도 문의
8|한|돼지우리|현금 결제 시 5% 할인과 냉면 500원 할인|중복 가능
8|한|행컵|10만원 이상 단체 주문 시 개당 1천원 할인 및 배달. 1만원 이상 현금·계좌이체 시 토핑 또는 음료
9|한|두루정|2명당 음료 1캔
9|일|핵밥|4명 이상 방문 시 가라아게. 리뷰 1개당 음료 1캔
@DVvVDgUEzrp|카페|2026-03-11
2|카|오얏리커피|현금·계좌이체 결제 시 500원 할인
2|카|묵커피바|15,000원 이상 결제 시 10% 할인. 주문제작 홀케이크 2천원 할인|주말 제외
2|카|이스턴문|12~17시 인당 500원 할인. 17시 이후 주류 4개 이상 주문 시 감자칩. 스토리 태그·공유 또는 영수증 리뷰 시 서비스
2|카|떼드떼|음료 주문 시 2명 500원, 3명 1천원, 4명 1,500원 할인|3~4명은 사이즈업 등 대체 혜택 가능. 경상대생 1명으로 일행 전체 적용, 쿠폰 중복 불가. 복사 10장 상시
3|디|신디도넛|음료·도넛 1만원 이상 주문 시 5%, 5만원 이상 주문 시 7% 할인
3|카|시저커피|매장 음료 500원 할인, 샷티 포장 1천원 할인, 매장에서 디저트와 음료 주문 시 1천원 할인|음료 주문 후 1천원 추가하면 아메리카노 리필 가능(포장 가능)
3|카|오쏘커피|포장 음료 500원 할인. 3명 이상 매장 이용 시 1천원 할인|매장 할인은 일요일 제외
3|카|썬더커피|음료 4잔 주문 시 아메리카노 1잔
@DVvVPSgk4ce|술집|2026-03-11
2|술|써클|인원 무관 테이블당 음료 1개. 계좌이체 5% 할인
2|술|더술|2~3명은 음료, 4명부터 사장님 서비스. 현금·계좌이체 10% 할인
2|술|달달포차|소주·맥주 병당 500원 할인. 현금·계좌이체 10% 할인
2|술|에이플러스|시험 기간 주류 반값. 10명 이하 테이블은 인당 미니 아이스크림 1개. 인스타 태그·스토리 게시 시 음료 또는 홈런볼|생일 패키지·기념일 혜택은 학생회 원문 확인
@DVvVSgfE0Eo|기타 제휴|2026-03-11
2|카|레이지그라운드|식사류와 사이드 합계 1만원 이상 주문 시 1천원 할인
2|생|벗히얼 크로스핏|친구와 동시 등록 시 1개월 인당 1만원, 3개월 인당 2만원 할인

#design
@DV8L8c5kd8F|식당|2026-03-16
2|한|교반|4명 이상 식사 시 음료 2캔, 주류·안주 3만원 이상 주문 시 육회
3|중|마라미방|3명 이상이면 테이블당 음료 1개
4|양|페퍼로니버튼|피자 한 판당 음료 1캔
@DV8L_ewEZpq|주점|2026-03-16
2|술|더술|2~3명은 음료 1캔, 4명 이상은 서비스 메뉴. 현금·계좌이체 10% 할인|방문 사진이나 메뉴를 인스타에 올리면 인원 혜택 중복 가능. 결제 할인 중복 가능, 단체 방문 서비스 제외
3|술|만취|2명 이상 방문 시 음료 1캔, 4명 이상 메인 메뉴 주문 시 셔벗
@DV8ME6xkRmu|에이플러스 프리미엄 제휴|2026-03-16
2|술|에이플러스|20시 이전 소주 1병, 찌개류 라면사리 무한리필, 현금·계좌이체 5% 할인|매장과 디자인대학을 스토리에 태그하면 과자 1봉지. 10명 이하 추가 스토리 미니 아이스크림, 1~3일 전 생일 예약 패키지, 25,000원당 스탬프 1개. 교환 조건은 원문 확인

#arts
@DWh49Orj_w6|예체대생 제휴 업체|2026-03-30
2|카|어반 플레이스|전 메뉴 500원 할인
3|카|코지홀리데이|음료 500원 할인 또는 음료 현금·계좌이체 시 10% 할인
4|한|조박사 부대찌개|2명부터 탄산음료 1캔, 4명부터 2캔
5|놀|슈퍼스타 코인노래방|3천원 이상 결제 시 물 1개. 9곡 결제 시 2곡 또는 30분 결제 시 10분 추가
6|술|만취|4명 이상 방문 시 오지 치즈 후라이 또는 스팸후라이. 10만원 이상 결제 시 5% 할인 선택 가능
@DWh5A3Qj74h|에이플러스|2026-03-30
3|술|에이플러스|20시 이전 방문 시 소주 1병, 찌개 라면사리 무한리필, 아이스크림 제공|일행 중 예체대생 1명 이상이면 적용. 매장을 태그한 인스타 스토리 게시 시 중복 가능, 미게시 시 1가지만 적용. 생일 서비스는 4명 이상·인당 2만원 이상 주문 시 카운터 문의

#lions
@DXJGH8pkkwg|1학기 추가 제휴|2026-04-14
2|놀|레드버튼 안산고잔점|식음료 결제액 10% 할인
3|양|이삭토스트|토스트와 음료를 함께 구매하면 1천원 할인
4|일|코운즈|3명 이상 방문 시 음료 1캔
5|카|떼드떼|2명 500원, 3명 1천원, 4명 1,500원 할인|3명은 아메리카노 사이즈업, 4명은 2잔 사이즈업 또는 쿠키 선택 가능
@DVfqLWYkmMX|1학기 식당|2026-03-04
2|한|기찬고기|고기 4인분 이상 주문 시 찌개·버섯·냉국수 중 1개
3|한|젤리팩토리|4명부터 콜라 1병, 6명부터 2병
4|일|핵밥|1인 1메뉴 주문 시 음료 1개
5|양|양식당|2명부터 음료 또는 바게트, 4명부터 음료 2캔
6|양|앤의 식탁|2명 이상 주문 시 음료 1개
7|한|원조감자탕 일미집|2명 이상 주문 시 음료 1개. 감자탕 중 사이즈 이상 주문 시 볶음밥 또는 사리
8|한|토마토 도시락|세트 메뉴 주문 시 500원 할인
9|한|91콩삼|4명 이상이면 우동사리 또는 당면사리
10|한|일미닭갈비파전|일미닭갈비 3인분 이상 주문 시 볶음밥 1인분
11|중|탕화쿵푸마라탕|2명 이상 주문 시 음료 1개 또는 주류 2천원 할인
12|중|도야짬뽕|2명 이상 방문 시 만두
13|한|동아리식당|4명 이상이면 된장찌개 또는 순두부찌개|1인 1메뉴 주문
14|중|홍성마라미방|3명 이상 주문 시 테이블당 음료 1개. 1만원 이상 현금·계좌이체 시 500원 할인
15|한|육앤샤|4명 이상이면 육회비빔밥 또는 샤브샤브 1인분|1인 1메뉴 주문
@DVfqTGakoPU|1학기 술집|2026-03-04
2|술|더치킨|사계천왕 또는 치뽀끼 주문 시 감자튀김
3|술|미쳐버린 파닭|테이블당 1천원 상당 서비스. 7만원 이상 주문 시 떡볶이 1인분
4|술|더술|4명 미만이면 음료 1병, 4명 이상이면 서비스 메뉴. 생일 파티 시 안주 뽑기|서비스 메뉴는 매장 사정에 따라 변경. 생일 혜택은 메인 안주 주문 필수. 더술 1·2호점 인스타 업로드 시 중복 가능
5|술|달달포차|현금·계좌이체 10% 할인, 2명부터 캔 음료 1개
6|술|로드락비어|치킨과 탕 메뉴를 함께 주문하면 주류 1병
7|술|역전할머니맥주|3명부터 음료 1개
8|술|만취|2명 이상 주문 시 음료 1개, 4명 이상 주문 시 샤베트 1개
9|술|에이쁠|찌개 주문 시 라면사리 1개. 현금·계좌 결제 시 미니 쭈쭈바. 인스타 태그 후 스토리를 올리면 500원 할인
@DVfqYRWkiUz|1학기 카페|2026-03-04
2|카|모모커피|음료 5잔 이상 구매 시 S 아메리카노 1잔 또는 아이스크림 토핑|S 아메리카노·디저트는 수량 제외
3|카|오얏리커피|전 음료 500원 할인
4|카|어반 플레이스|포장 전 음료 500원 할인, 매장은 M·L 아메리카노 500원 할인
@DVfqd03Ejmf|1학기 기타 제휴|2026-03-04
2|놀|포세이돈 PC|1만원 이상 충전 시 S 음료 1개
3|놀|슈퍼스타 코인노래방|3천원 이상 결제 시 물 1병. 9곡 결제 시 2곡, 30분 충전 시 10분 추가|물과 추가 이용 혜택 중복 가능
4|생|한양사|5천원 이상 현금 결제 시 10% 할인
  </script>

  <script>
    "use strict";

    const collegeList = [
      { id: "advanced", name: "첨단융합대학", icon: "⚛", tint: "#efe8ff", aliases: ["첨융대", "첨단대"], period: "2026.03.03 ~ 2026.12.31" },
      { id: "engineering", name: "공학대학", icon: "⚙", tint: "#e3ebff", aliases: ["공대"], period: "2026학년도", rule: "공학대학 학생증을 제시하세요. 모바일 학생증도 가능합니다. 원칙적으로 일행 전원이 공대생이어야 하며 일부 매장은 개별 조건을 적용합니다." },
      { id: "computing", name: "소프트웨어융합대학", icon: "‹/›", tint: "#dcf4ec", aliases: ["소융대"], period: "2026년 제휴 안내", rule: "소프트웨어융합대학 학생증을 지참하세요." },
      { id: "pharmacy", name: "약학대학", icon: "✚", tint: "#ffe6ec", aliases: ["약대"], period: "2026년 제휴 안내", rule: "혜택을 받는 전원이 약학대학 소속이어야 하며 학생증을 제시해야 합니다." },
      { id: "global", name: "글로벌문화통상대학", icon: "◎", tint: "#dff4f1", aliases: ["글문통", "글문통대"], period: "2026.03.04 ~ 2026.12.21", rule: "방문 인원 전원이 ERICA 글로벌문화통상대학 재학생이어야 합니다. 학생증을 지참하세요." },
      { id: "culture", name: "커뮤니케이션&컬처대학", icon: "◉", tint: "#ffecd9", aliases: ["커컬대", "커뮤니케이션컬처대학"], period: "2026학년도 2학기 종강까지", rule: "혜택을 받는 전원이 커뮤니케이션&컬처대학 학생이어야 하며 학생증을 제시해야 합니다." },
      { id: "business", name: "경상대학", icon: "↗", tint: "#e3ebff", aliases: ["경상대"], period: "2026.03.11 ~ 2026.12.21", rule: "ERICA 경상대학 재학생이 학생증으로 소속을 인증해야 합니다." },
      { id: "design", name: "디자인대학", icon: "✎", tint: "#efe8ff", aliases: ["디대"], period: "2026년 제휴 안내" },
      { id: "arts", name: "예체능대학", icon: "♫", tint: "#ffe6ec", aliases: ["예체대"], period: "2026.12.19까지" },
      { id: "lions", name: "LIONS칼리지", icon: "✦", tint: "#dcf4ec", aliases: ["라이언스칼리지"], period: "2026년 1학기 공지" }
    ];

    const categoryNames = {
      양: "양식", 중: "중식", 일: "일식", 한: "한식", 카: "카페",
      디: "디저트", 놀: "놀거리", 술: "술집", 생: "생활·건강", 외: "기타 외식"
    };

    const noticeRules = {
      DWh49Orj_w6: "일행 전원이 예체능대학 학생증 또는 헤이영으로 인증해야 합니다. 다른 혜택과 중복할 수 없습니다.",
      DWh5A3Qj74h: "학생증 또는 헤이영으로 소속을 인증하세요. 에이플러스의 스토리 태그·중복 조건은 해당 카드에 따릅니다."
    };

    const computingTable =
      "https://www.notion.so/2026-2feafc7e0f1880818885e3a0fbd85aab";

    const colleges = new Map(collegeList.map(college => [
      college.id, { ...college, notices: [], offers: [] }
    ]));

    const byId = id => document.getElementById(id);

    function searchKey(value) {
      return value.normalize("NFC").toLowerCase().replace(/[\s&·]+/g, "");
    }

    function makeElement(tag, className, text) {
      const element = document.createElement(tag);
      if (className) element.className = className;
      if (text !== undefined) element.textContent = text;
      return element;
    }

    function externalLink(label, href) {
      const link = makeElement("a", "", label);
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      return link;
    }

    function postUrl(code, slide = 1) {
      const url = new URL("https://www.instagram.com/p/" + encodeURIComponent(code) + "/");
      if (slide > 1) url.searchParams.set("img_index", slide);
      return url.href;
    }

    function loadPartnerships() {
      let college;
      let notice;

      for (const rawLine of byId("partnership-data").textContent.split("\n")) {
        const line = rawLine.trim();
        if (!line) continue;

        if (line.startsWith("#")) {
          college = colleges.get(line.slice(1));
          notice = null;
          continue;
        }

        if (line.startsWith("@")) {
          const [code, title, published, period] = line.slice(1).split("|");
          notice = {
            code,
            title,
            published,
            period: period || college.period,
            rule: noticeRules[code] || college.rule || ""
          };
          college.notices.push(notice);
          continue;
        }

        const [slide, categoryCode, name, benefit, terms = ""] = line.split("|");
        college.offers.push({
          name,
          benefit,
          terms,
          category: categoryNames[categoryCode],
          slide: Number(slide),
          notice
        });
      }
    }

    function uniqueShopCount(offers) {
      return new Set(offers.map(offer => searchKey(offer.name))).size;
    }

    function renderColleges() {
      const query = searchKey(byId("college-search").value);
      const matches = [...colleges.values()].filter(college =>
        [college.name, ...college.aliases].some(name => searchKey(name).includes(query))
      );

      const grid = byId("colleges");
      grid.replaceChildren();
      byId("college-count").textContent = matches.length + "개 대학";
      byId("no-colleges").hidden = matches.length > 0;

      for (const college of matches) {
        const card = makeElement("a", "college-card");
        card.href = "#college/" + college.id;

        const icon = makeElement("span", "emblem", college.icon);
        icon.style.setProperty("--tint", college.tint);
        icon.setAttribute("aria-hidden", "true");

        const info = makeElement("span", "college-info");
        info.append(
          makeElement("strong", "", college.name),
          makeElement("small", "",
            `업체 ${uniqueShopCount(college.offers)}곳 · 학생회 공지 ${college.notices.length}건`)
        );

        const arrow = makeElement("span", "arrow", "→");
        arrow.setAttribute("aria-hidden", "true");
        card.append(icon, info, arrow);
        grid.append(card);
      }
    }

    let activeCollege = null;
    let activeCategory = "전체";

    function renderSources() {
      const list = byId("source-list");
      list.replaceChildren();
      byId("source-title").textContent = `학생회 제휴 공지 ${activeCollege.notices.length}건`;

      for (const notice of activeCollege.notices) {
        const item = makeElement("li");
        item.append(
          externalLink(notice.title + " ↗", postUrl(notice.code)),
          makeElement("span", "small", ` · 게시 ${notice.published} · ${notice.period}`)
        );
        list.append(item);
      }

      if (activeCollege.id === "computing") {
        const item = makeElement("li");
        item.append(externalLink("소프트웨어융합대학 학생회 업체별 혜택표 ↗", computingTable));
        list.append(item);
      }
    }

    function createShopCard(offers) {
      const first = offers[0];
      const card = makeElement("article", "shop");
      const categories = [...new Set(offers.map(offer => offer.category))];

      card.append(
        makeElement("span", "badge", categories.join(" · ")),
        makeElement("h3", "", first.name),
        makeElement("p", "benefit", first.benefit)
      );

      const details = makeElement("details");
      details.append(makeElement("summary", "", "이용 조건 및 원문"));

      const conditions = [first.terms, first.notice.rule].filter(Boolean);
      if (conditions.length) details.append(makeElement("p", "", conditions.join(" ")));
      details.append(makeElement("p", "", "공지 기간 · " + first.notice.period));

      const links = makeElement("p", "links");
      for (const offer of offers) {
        const label = offers.length > 1 ? offer.category + " 공지 ↗" : "학생회 공지 ↗";
        links.append(externalLink(label, postUrl(offer.notice.code, offer.slide)));
      }
      if (activeCollege.id === "computing") {
        links.append(externalLink("학생회 혜택표 ↗", computingTable));
      }

      details.append(links);
      card.append(details);
      return card;
    }

    function renderShops() {
      const query = searchKey(byId("shop-search").value);
      const matches = activeCollege.offers.filter(offer =>
        (activeCategory === "전체" || offer.category === activeCategory) &&
        searchKey(offer.name).includes(query)
      );

      // 같은 업체가 카페와 술집 공지에 같은 혜택으로 실리면 카드 하나에 원문을 모두 표시합니다.
      const groups = new Map();
      for (const offer of matches) {
        const key = JSON.stringify([
          searchKey(offer.name), offer.benefit, offer.terms,
          offer.notice.period, offer.notice.rule
        ]);
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(offer);
      }

      byId("result-title").textContent = activeCategory + " 업체";
      byId("shop-count").textContent = uniqueShopCount(matches) + "곳";
      byId("shops").replaceChildren(...[...groups.values()].map(createShopCard));
      byId("no-shops").hidden = matches.length > 0;
      byId("empty-message").textContent = query
        ? "검색어와 일치하는 업체가 없어요."
        : "이 대학의 공지에는 해당 업종으로 등록된 업체가 없어요.";
    }

    function selectCategory(category) {
      activeCategory = category;
      for (const button of byId("filters").children) {
        button.setAttribute("aria-pressed", String(button.dataset.category === category));
      }
      renderShops();
    }

    function createFilters() {
      for (const category of ["전체", ...Object.values(categoryNames)]) {
        const button = makeElement("button", "filter", category);
        button.type = "button";
        button.dataset.category = category;
        button.setAttribute("aria-controls", "shops");
        button.addEventListener("click", () => selectCategory(category));
        byId("filters").append(button);
      }
    }

    function showPage(initial = false) {
      const route = location.hash.match(/^#college\/([a-z]+)$/);
      activeCollege = route ? colleges.get(route[1]) : null;

      byId("home-page").hidden = Boolean(activeCollege);
      byId("college-page").hidden = !activeCollege;

      if (!activeCollege) {
        document.title = "ERICA PASS · 단과대학 제휴 가이드";
        if (location.hash === "#directory") {
          byId("directory-title").focus({ preventScroll: true });
          byId("directory-title").scrollIntoView({ block: "start" });
        } else if (!initial) {
          window.scrollTo(0, 0);
        }
        return;
      }

      document.title = activeCollege.name + " · ERICA PASS";
      byId("college-title").textContent = activeCollege.name;
      byId("college-note").textContent = activeCollege.id === "lions"
        ? "학생회 공지 5건은 모두 2026년 1학기 자료입니다. 2학기 적용 여부는 매장에 확인하세요."
        : "업종을 고르거나 업체명을 검색한 뒤 이용 조건을 확인하세요.";

      byId("shop-search").value = "";
      byId("sources").open = false;
      renderSources();
      selectCategory("전체");
      if (!initial) byId("college-title").focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }

    byId("college-search").addEventListener("input", renderColleges);
    byId("shop-search").addEventListener("input", renderShops);

    byId("clear-colleges").addEventListener("click", () => {
      byId("college-search").value = "";
      renderColleges();
      byId("college-search").focus();
    });

    byId("clear-shops").addEventListener("click", () => {
      byId("shop-search").value = "";
      selectCategory("전체");
      byId("filters").firstElementChild.focus();
    });

    window.addEventListener("hashchange", () => showPage());
    loadPartnerships();
    createFilters();
    renderColleges();
    showPage(true);
  </script>
</body>
</html>