/**
 * ============================================================================
 * 포트폴리오 콘텐츠 데이터 파일 (js/data.js)
 * ============================================================================
 * 노션 포트폴리오("마이라이프") 내용을 기반으로 구성되었습니다.
 * 추후 수정이 필요할 때 이 파일만 편집하면 한국어/영어 화면에 자동 반영됩니다.
 */

window.PORTFOLIO_DATA = {
  profile: {
    brand: "FLO3R04",
    githubUsername: "flo3r04",
    githubUrl: "https://github.com/flo3r04",
    email: "songsu1117@gmail.com",
    phone: "010-8215-7904",
    socials: [
      {
        label: "GitHub",
        handle: "@flo3r04",
        displayUrl: "github.com/flo3r04",
        descKo: "게임 개발 코드 및 프로젝트 저장소",
        descEn: "Game dev repositories & source code",
        url: "https://github.com/flo3r04",
      },
      {
        label: "Baekjoon",
        handle: "cloudy_04",
        displayUrl: "acmicpc.net/user/cloudy_04",
        descKo: "알고리즘 문제 풀이 및 코딩 기록",
        descEn: "Algorithm & coding test archive",
        url: "https://www.acmicpc.net/user/cloudy_04",
      },
      {
        label: "Naver Blog",
        handle: "subin_0417",
        displayUrl: "blog.naver.com/subin_0417",
        descKo: "개발·활동 후기 및 학습 기록 블로그",
        descEn: "Dev notes & activity reflections",
        url: "https://blog.naver.com/subin_0417",
      },
      {
        label: "Notion",
        handle: "마이라이프",
        displayUrl: "notion.com · 마이라이프",
        descKo: "노션 포트폴리오 및 수료증 정리",
        descEn: "Full Notion portfolio & records",
        url: "https://app.notion.com/p/4b67691ee9aa4a9e9085aab47d416a7b",
      },
    ],
  },

  i18n: {
    ko: {
      nav: {
        overview: "Overview",
        about: "About",
        skills: "Skills",
        projects: "Projects",
        experience: "Resume",
        activities: "Activities",
        contact: "Contact",
      },
      sections: {
        about: "About Me",
        skills: "Skills & Tools",
        projects: "Projects",
        experience: "Resume & Study",
        activities: "External Activities",
      },
      modal: {
        role: "역할 및 기여",
        highlights: "핵심 구현 및 개발 내용",
        feedback: "회고 및 개선 과제",
        experiencePoints: "주요 이력 및 성과",
        activityTasks: "주요 활동 내용",
        activityReview: "활동 소감 및 배운 점",
        github: "GitHub 보기",
        slides: "발표 자료 보기",
        demo: "라이브 보기",
        notion: "노션 상세 보기",
      },
      ui: {
        viewDetails: "상세 보기",
        copyEmail: "이메일 복사",
        copyPhone: "전화번호 복사",
        sendEmail: "메일 보내기",
        copied: "이메일(songsu1117@gmail.com)이 복사되었습니다.",
        copiedPhone: "전화번호(010-8215-7904)가 복사되었습니다.",
        allFilter: "All",
        backToTop: "맨 위로 ↑",
        oopTestLink: "OOP 검증 테스트 ↗",
        footerCopy: "© 2026 송수빈 (flo3r04). Game Design & QA Portfolio.",
        projectCountSuffix: "개의 프로젝트",
        experienceCountSuffix: "개의 이력",
        activityCountSuffix: "개의 대외활동",
        searchProjectsPlaceholder: "프로젝트 제목·기술·키워드 검색...",
        searchExperiencePlaceholder: "이력·학력·수상 검색...",
        searchActivitiesPlaceholder: "활동명·기관·내용 검색...",
        sortDefault: "기본순",
        sortLatest: "최신순",
        sortTitle: "이름순",
        resetFilters: "조건 초기화",
        emptyTitle: "조건에 맞는 항목이 없습니다.",
        emptyDesc: "검색어나 카테고리 필터를 초기화하면 전체 목록을 다시 볼 수 있습니다.",
        roleLabel: "ROLE",
        resultLabel: "KEY POINT",
        skillsUnit: "ITEMS",
        levelLabels: {
          5: "Main",
          4: "Proficient",
          3: "Familiar",
          2: "Basic",
          1: "Learning",
        },
      },
      hero: {
        eyebrow: "HUFS · COMPUTER ENGINEERING",
        year: "PORTFOLIO 2026",
        title: "게임 기획 · QA",
        subtitle:
          "게임을 향한 어린 시절의 뜨거운 열정은 저에게 잊지 못할 즐거움과 소중한 추억을 선물했습니다.\n이제는 그 경험을 바탕으로, 제가 만든 세상 속에서 유저들에게 저와 같은 기쁨과 감동을 선사하는 게임 개발자가 되고 싶습니다.",
        monolith: {
          status: "GAME DESIGN · QA",
          name: "송수빈",
          role: "Game Planning & Quality Assurance",
          careerTitle: "경력",
          career: [
            "한국외국어대학교 컴퓨터 공학부 2학년 1학기 재학 (2023 ~ 2026)",
            "컴퓨터 공학부 NC 학회 부학회장 (2023)",
            "병장 만기 전역 (2024.01.15 ~ 2025.07.14)",
            "한국대학생멘토연합 30~31기 (2025.08 ~ 2026.08)",
          ],
          awardTitle: "수상 경력",
          awards: ["제 2회 HUFSummer Hackathon 우수상 (2023)"],
          contactTitle: "연락처",
        },
      },
      about: {
        tag: "GAME DESIGN & QA",
        lead: "유저의 다양한 시점에서 시스템을 구조적으로 분석하고,\n기획을 바탕으로 완성도를 검증하는 게임 기획 · QA입니다.",
        paragraphs: [
          "한국외국어대학교 컴퓨터공학부에 재학하며 테트리스 게임, 모집중 커뮤니티, 아이온2 편의 메이커, 게임 커뮤니티 등을 직접 기획·개발해 개발자의 언어와 제작 파이프라인을 익혔습니다. 이와 함께 다양한 게임 플레이 분석과 테스트 케이스(TC) 작성을 병행하며 게임 QA로서의 실무 역량도 꾸준히 다지고 있습니다.",
          "또한 전공 학회인 NC 학회의 부학회장을 맡아 학회를 운영하며 소통, 기획, 책임감 등 협업에 필요한 핵심 역량을 쌓았습니다. 교내 해커톤(HUFSummer Hackathon)에서는 직접 작성한 기획안으로 우수상을 수상했고, 최근에는 네이버 클라우드 바이브 코딩 공모전에서 직접 팀원을 모집해 팀을 이끌며 프로젝트 전반을 조율하는 리딩 경험까지 넓혔습니다.",
        ],
        keywords: [
          "#게임QA",
          "#기획",
          "#리더십",
          "#끈기",
          "#소통",
          "#책임감",
        ],
        principles: [
          {
            index: "01",
            badge: "GAME DESIGN & PIPELINE",
            title: "개발 파이프라인을 이해하는 기획력",
            desc: "테트리스, 아이온2 편의 메이커 등 다양한 서비스를 직접 기획·개발하며\n개발팀과 같은 언어로 소통하는 실현 가능한 기획 역량을 길렀습니다.",
          },
          {
            index: "02",
            badge: "GAME QA & TEST CASE",
            title: "유저 시점의 구조적 분석과 TC 검증",
            desc: "다양한 게임 플레이 분석과 체계적인 테스트 케이스(TC) 작성을 통해\n유저가 마주할 예외 상황과 밸런스·UX 이슈를 꼼꼼히 검증합니다.",
          },
          {
            index: "03",
            badge: "LEADERSHIP & OWNERSHIP",
            title: "수상과 팀 리딩으로 증명한 실행력",
            desc: "교내 해커톤 기획안 우수상 수상, NC 학회 부학회장 및 공모전 팀 리딩으로\n프로젝트 전반을 조율하는 소통 능력과 끝까지 완수하는 책임감을 다졌습니다.",
          },
        ],
      },
      skills: [
        {
          category: "Programming Languages",
          caption: "게임 로직 및 알고리즘 구현 언어",
          items: [
            { name: "C++", level: 6, note: "SFML 기반 게임 로직 · 객체지향 설계 · 알고리즘" },
            { name: "C#", level: 7, note: "Unity 엔진 스크립팅 및 게임 오브젝트 제어" },
            { name: "Python", level: 6, note: "알고리즘 문제 해결(BOJ) · 기초 스크립팅" },
          ],
        },
        {
          category: "Game Engine & Tools",
          caption: "게임 제작 · 이슈 관리 · 협업 도구",
          items: [
            { name: "Unity", level: 6, note: "게임 프로토타이핑 및 씬·컴포넌트 구성" },
            { name: "Jira", level: 7, note: "QA 이슈 트래킹 · 버그 리포팅 · 일정 관리" },
            { name: "Figma", level: 6, note: "UI 와이어프레임 및 화면 레이아웃 설계" },
            { name: "GitHub", level: 9, note: "소스코드 버전 관리 · GitHub Pages 배포" },
            { name: "Notion", level: 10, note: "기획 문서화 · 프로젝트 일정 및 아카이브 관리" },
          ],
        },
        {
          category: "Documentation & Office",
          caption: "기획서 · 게임 분석 보고서 · 데이터 정리",
          items: [
            { name: "Excel / Google Sheets", level: 10, note: "QA 체크리스트 · 밸런싱 테이블 · 테스트 정리" },
            { name: "PowerPoint (PPT)", level: 10, note: "프로젝트 개발 발표 자료 및 분석 보고서 제작" },
            { name: "Word", level: 10, note: "게임 분석 문서 및 활동 보고서 작성" },
          ],
        },
      ],
      projects: [
        {
          id: "tetris-cpp",
          index: "01",
          category: "Game Dev",
          period: "1개월 · 개인 프로젝트",
          featured: true,
          title: "Tetris Game Develop (C++ / SFML)",
          summary:
            "대학교 1학년 컴퓨터 프로그래밍 및 실습 기간에 C++과 SFML로 직접 기획·구현한 테트리스 게임 프로젝트입니다.\n기본 오픈소스 구조를 참고하되 원하는 게임 요소와 조작감을 직접 설계해 완성했습니다.",
          keyPoint: "Wall Kick 회전 보정 · 고스트 블록 · SFML 렌더 UI · 전체 게임 루프 구현",
          tags: ["C++", "SFML", "OOP", "Game Loop", "Solo Dev"],
          role: "개인 프로젝트 (기획 · UI · 핵심 로직 100% 단독 개발)",
          highlights: [
            "UI 개발: SFML 렌더 윈도우 텍스트 출력, 블록 좌표 생성 및 벽 충돌 시 회전 보정(Wall Kick) 좌표 이동 데이터 구현",
            "조작감 튜닝: 화면 크기, 셀 이동 개수·크기, 초기 낙하 속도, 프레임 간격 및 시간 조절 로직 설계",
            "핵심 로직: 2차원 보드 배열, 게임 루프, 블록/다음 블록/고스트 블록 클래스, 좌우 이동·시계/반시계 회전·즉시 낙하·줄 삭제 및 점수 시스템 구현",
          ],
          feedback: [
            "사운드 충돌: 배경음악·효과음이 기존 캡슐화 코드와 충돌해 음원이 깨지는 문제가 발생해 제외 → 추후 오디오 매니저 분리 설계 필요",
            "팝업 UI 개선: 재시작·나가기 등 SFML 콘솔 위 별도 팝업 UI 완성도를 높이는 리팩토링 과제 도출",
            "버그 회고: 줄 제거 후 스페이스 입력 지연 버그 및 일정 점수 이상 낙하 속도 가속 미적용 이슈를 파악하고 개선 포인트로 기록",
          ],
          githubUrl: "https://github.com/flo3r04/Tetris?tab=readme-ov-file#readme",
          slidesUrl: "https://www.miricanvas.com/v/12p97bh?mode=templateshare",
          demoUrl: "",
        },
        {
          id: "mojibjung",
          index: "02",
          category: "University Project",
          period: "3개월 · 대학교 프로젝트",
          featured: true,
          title: "MOJIBJUNG (모집중)",
          summary:
            "대학교 과제 및 3개월간 진행한 개발 프로젝트로,\n한국외국어대학교 공식 홈페이지 및 포털과 연계해 교내 모집 정보를 효율적으로 탐색할 수 있는 '모집중' 서비스를 기획·구현했습니다.",
          keyPoint: "3개월 장기 프로젝트 · HUFS 포털 연계 모집 정보 UI · 발표 자료 제작",
          tags: ["University Project", "Web Service", "HUFS", "UI/UX"],
          role: "대학교 과제 및 서비스 기획·개발 참여 (발표 자료 제작 포함)",
          highlights: [
            "한국외국어대학교 학생들의 교내 공지·모집 정보 접근성을 개선하기 위한 '모집중' 인터페이스 구성",
            "3개월간 기획부터 프로토타입 구현, 최종 발표 자료(MOJIBJUNG 개발 발표자료) 정리까지 전 과정 수행",
          ],
          feedback: [
            "실제 사용자(교내 학생)가 필요로 하는 정보를 한 화면에서 빠르게 찾을 수 있는 정보 구조(IA)의 중요성을 체감",
          ],
          githubUrl: "https://github.com/flo3r04",
          slidesUrl: "",
          demoUrl: "",
          notionUrl: "https://app.notion.com/p/4b67691ee9aa4a9e9085aab47d416a7b",
        },
        {
          id: "todaypatch",
          index: "03",
          category: "Game Service",
          period: "2026 · 개인 프로젝트",
          featured: true,
          title: "오늘의 패치 (Todaypatch)",
          summary:
            "게임별 공식 소식, AI 패치 분석, 일정 캘린더와 커뮤니티를 한곳에서 제공하는 멀티게임 포털 웹앱입니다.\n아이온2 공식 게시판을 자동 크롤링해 요약·직전 패치 비교·실시간 RAG 챗봇과 게시판까지 통합 구현했습니다.",
          keyPoint: "아이온2 자동 크롤링 & AI 패치 비교 · 실시간 RAG 챗봇 · 커뮤니티/대시보드",
          tags: ["JavaScript", "Node.js", "PostgreSQL", "Gemini AI", "RAG", "Vercel"],
          role: "기획 · UI/UX 설계 · 풀스택 개발 · AI 파이프라인 구축 (100%)",
          highlights: [
            "공식 소식 자동 수집 & AI 분석: GitHub Actions 크롤러와 Gemini API로 아이온2 공지·업데이트·CM 아지트를 요약하고, 직전 패치 대비 변경점과 날짜·보상·예외 조건 추출 구현",
            "실시간 RAG 공지 질문 챗봇: 가중치 기반 검색과 Gemini 생성을 결합해 원문 근거 링크를 제공하고, API 오류 시 클라이언트 키워드 검색으로 자동 폴백(Fallback) 설계",
            "패치 후 할 일 & 일정 캘린더: AI 분석에서 추출한 이벤트·보상 마감일·서버 이전 일정을 체크리스트와 대시보드 캘린더로 연동",
            "멀티게임 커뮤니티 & 운영 기능: 자유·질문·공략·토론 게시판, 대댓글·좋아요·신고 검토(관리자 토큰), scrypt 인증 및 PostgreSQL 계정 동기화 구축",
          ],
          feedback: [
            "AI 요약 품질 편차와 API 일시 오류(429/5xx)에 대비해 최소 분량 검증 재요청, 기존 데이터 보존, 오프라인 폴백 등 예외 상황 중심의 안정성 설계 적용",
            "확장 대상 게임(도깨비의 세계·템빨 등)의 현재 지원 범위와 예시 데이터를 문서·UI에 명확히 구분해 사용자 혼선 방지",
          ],
          githubUrl: "https://github.com/flo3r04/Todaytpatch",
          slidesUrl: "",
          demoUrl: "https://todaytpatch.vercel.app",
        },
        {
          id: "aion2-partymaker",
          index: "04",
          category: "Game Service",
          period: "2026 · 개인 프로젝트",
          featured: true,
          title: "아이온2 편의 메이커 (Convenience Maker)",
          summary:
            "아이온2 플레이에 필요한 편의 기능을 한곳에 모은 웹 플랫폼으로, 본캐·부캐 명단 관리와 무스펠·비탄 던전 파티 편성·PNG 공유 및 이용자 건의 게시판을 제공합니다.\n2힐 시너지·라운드 로빈 균형 배분·유동 대체 편성 엔진과 압축 코드/링크 동기화, 고해상도 편성표 이미지 공유까지 실전 플레이 UX에 맞춰 고도화했습니다.",
          keyPoint: "유동 자동 편성 엔진(2힐 시너지·프리셋) · 9직업 아이콘/투입 가능 필터 · PNG/코드 공유 · Vercel 배포",
          tags: ["HTML5", "CSS3", "Vanilla JS", "LocalStorage", "Canvas PNG", "Vercel"],
          role: "유저 페인포인트 기획 · 자동 편성 알고리즘 설계 · 프론트엔드 개발 및 배포 (100%)",
          highlights: [
            "유동 자동 편성 엔진: 수동 배치 슬롯 자동 고정(자물쇠), 치유성+호법성 2힐 시너지 우선 매칭, 1·2파티 라운드 로빈 균형 배분, 역할 부족 시 자동 대체 및 정석(1·2·2)/1힐/노탱 원클릭 프리셋 구현",
            "캐릭터 명단 & 탐색 UX: 9개 직업 엠블럼 아이콘·고유 색상 통일, 인라인 부캐 추가·수정·삭제, 그룹별 '투입 가능' 인원 필터(중복 계정 자동 제외), 커스텀 드래그 중 휠·가장자리 스크롤 및 Sticky 명단 추적 지원",
            "던전별 일정·공유 & 동기화: 무스펠·비탄 독립 저장, 출발 시간·비고 안내, 압축 저장 코드(AION2...)·URL 공유 링크(#data=...) 기기 복원, 2x 고해상도 편성표 PNG 저장·클립보드 복사(Ctrl+V) 및 4단계 튜토리얼 제공",
          ],
          feedback: [
            "단순 파티 조합 툴에서 시작해 실제 유저 피드백과 건의 게시판을 반영하며, 다중 그룹 드래그 스크롤·투입 가능 계정 필터·2힐 시너지 매칭·PNG 카톡 공유 등 실사용 불편을 단계적으로 해소",
          ],
          githubUrl: "https://github.com/flo3r04/partymaker",
          slidesUrl: "",
          demoUrl: "https://conveniencemaker.vercel.app",
        },
        {
          id: "git-portfolio",
          index: "05",
          category: "Web",
          period: "2026 · 개인 프로젝트",
          featured: false,
          title: "Git_Portfolio — Monochrome Marble Web",
          summary:
            "GitHub Pages를 활용해 제작·공개한 개인 포트폴리오 웹사이트입니다.\n대리석 질감과 흑백 대비 카드 UI로 노션 이력·프로젝트·대외활동을 한눈에 확인할 수 있게 구성했습니다.",
          keyPoint: "Private Repo 기반 GitHub Pages 배포 · 라이트/다크 대리석 테마 · 한영 전환",
          tags: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
          role: "기획 · UI 디자인 · 프론트엔드 구현 및 배포 (100%)",
          highlights: [
            "화이트 카라라 / 블랙 네로 대리석 듀얼 테마와 고대비 Bento 카드 UI 구현",
            "js/data.js 분리 설계로 한국어/영어 즉시 전환 및 간편한 콘텐츠 업데이트 지원",
            "프로젝트·대외활동 필터링 및 상세 모달로 높은 정보 가시성 확보",
          ],
          feedback: [],
          githubUrl: "https://github.com/flo3r04/Git_Portfolio",
          slidesUrl: "",
          demoUrl: "https://flo3r04.github.io/Git_Portfolio/",
        },
      ],
      experience: [
        {
          type: "EDUCATION",
          period: "2023 — 2026",
          title: "한국외국어대학교 컴퓨터공학부",
          org: "2학년 1학기 재학",
          desc: "컴퓨터공학 전공 기초와 프로그래밍 실습을 이수하며 게임 개발에 필요한 소프트웨어 역량을 다지고 있습니다.",
          points: [
            "C++ / C# / Python 기반 프로그래밍 및 실습",
            "테트리스 게임 개발 및 학내 프로젝트 '모집중' 수행",
          ],
        },
        {
          type: "LEADERSHIP",
          period: "2023",
          title: "컴퓨터공학부 NC 학회 부학회장",
          org: "교내 전공 학회",
          desc: "전공 학회 부학회장으로서 학회원들과 소통하며 학회 운영과 스터디·프로젝트 활동을 이끌었습니다.",
          points: [
            "학회 운영 지원 및 학회원 간 협업·소통 조율",
            "전공 학습 문화 조성 및 프로젝트 교류",
          ],
        },
        {
          type: "QA STUDY",
          period: "2025.09 — 2026.01",
          title: "게임 QA & 분석 진로 스터디",
          org: "진로 역량 스터디",
          desc: "게임 분석 보고서 작성과 QA 실무 기초 학습,\n팀원 간 상호 피드백을 통해 게임 품질을 보는 눈을 길렀습니다.",
          points: [
            "게임 분석 보고서 작성 및 구조적 피드백 훈련",
            "QA 관점의 버그 파악 및 개선안 도출 학습",
          ],
        },
        {
          type: "MENTORING",
          period: "2025.08 — 2026.08",
          title: "한국대학생멘토연합 30~31기",
          org: "대학생 멘토링 연합 활동",
          desc: "연속 기수(30~31기)로 참여하며 청소년·후배들과 소통하고 협업 및 책임감을 길렀습니다.",
          points: [
            "30기 수료 및 31기 지속 활동",
            "커뮤니케이션 및 팀 단위 행사 기획 경험",
          ],
        },
        {
          type: "MILITARY",
          period: "2024.01.15 — 2025.07.14",
          title: "병장 만기 전역",
          org: "병역 의무 이행 완료",
          desc: "성실하게 군 복무를 마치고 복학 후 게임 개발·QA 스터디 및 대외활동에 집중하고 있습니다.",
          points: [
            "조직 내 협업과 책임감 있는 임무 수행",
            "전역 직후 베타 테스트·쇼케이스 등 활발한 현장 활동 재개",
          ],
        },
        {
          type: "AWARD",
          period: "2023",
          title: "제 2회 HUFSummer Hackathon 우수상",
          org: "한국외국어대학교 교내 해커톤 수상",
          desc: "교내 해커톤에 참여해 직접 작성한 기획안으로 아이디어를 구체화하고,\n협업으로 결과물을 완성해 우수상을 수상했습니다.",
          points: [
            "빠른 프로토타이핑 및 기획·개발 팀 협업 경험",
            "문제 정의부터 최종 발표까지 완성도 있는 결과 도출",
          ],
        },
      ],
      activities: [
        {
          id: "indie-showcase",
          category: "Supporters",
          period: "2025.11.10 ~ 2025.12.17",
          title: "코리아 인디게임 쇼케이스 서포터즈",
          org: "Korea Indie Game Showcase",
          summary: "인디게임 쇼케이스 홍보 콘텐츠 작성 및 현장 게임 시연·피드백 제공",
          tasks: [
            "코리아 인디게임 쇼케이스 관련 홍보글 작성",
            "쇼케이스 현장 참여 후 인디게임 시연 및 개발자 피드백 제공",
          ],
          review:
            "대형 게임사와는 다른 인디게임만의 개발 구조, 파이프라인, 출시 과정을 생생하게 배웠으며 인디게임 개발자의 시점과 발전 가능성을 깊이 이해할 수 있는 계기가 되었습니다.",
          notionUrl:
            "https://app.notion.com/p/25-11-10-25-12-17-31963a1166a68050bb9fe31e90f6f876?pvs=25",
        },
        {
          id: "exogames-squidwar",
          category: "Beta Test / QA",
          period: "2025.08.07 ~ 2025.08.22",
          title: "엑소게임즈 베타 테스터 (Squid War)",
          org: "ExoGames · 수료증 보유",
          summary: "신규 출시 예정 액션 게임 'Squid War' 플레이 테스트 및 개선 피드백",
          tasks: [
            "신규 출시 예정 게임 'Squid War' 직접 플레이 테스트",
            "전투·스테이지 밸런스 및 불편 요소 피드백 리포트 전달 (수료증 제 20250822-011호)",
          ],
          review:
            "캐릭터를 조작해 적을 처치하고 스테이지를 클리어하는 게임을 테스트하며,\n전달한 피드백을 개발자분들이 빠르게 반영해주시는 과정을 통해 게임 개선에 직접 참여한 보람을 느꼈습니다.",
          notionUrl:
            "https://app.notion.com/p/25-08-07-25-08-22-25c63a1166a680749d7bd4c1746fe441?pvs=25",
        },
        {
          id: "kuma-30",
          category: "Mentoring",
          period: "2025.08 ~ 2026.01",
          title: "한국대학생멘토연합 30기",
          org: "한국대학생멘토연합",
          summary: "대학생 멘토링 활동 및 연합 커뮤니티 참여 (31기 연임 활동 중)",
          tasks: [
            "한국대학생멘토연합 30기 멘토링 및 연합 프로그램 참여",
            "수료 후 31기까지 지속 활동 이어감",
          ],
          review:
            "다양한 전공의 대학생들과 협업하고 멘토링 경험을 쌓으며 소통 능력과 책임감을 키웠습니다.",
          notionUrl:
            "https://app.notion.com/p/30-25-08-26-01-31b63a1166a680d8a8ffed0b2a0a6d92?pvs=25",
        },
        {
          id: "etoos-sns",
          category: "Supporters",
          period: "2025.08 ~ 2026.01",
          title: "이투스 SNS 서포터즈 2기",
          org: "ETOOS",
          summary: "SNS 홍보 콘텐츠 기획·제작 및 온라인 서포터즈 활동 수료",
          tasks: [
            "이투스 브랜드 및 캠페인 관련 SNS 콘텐츠 제작",
            "온라인 채널 홍보 및 서포터즈 미션 수행",
          ],
          review:
            "타깃 독자에게 메시지를 효과적으로 전달하는 SNS 콘텐츠 기획 및 커뮤니케이션 역량을 길렀습니다.",
          notionUrl:
            "https://app.notion.com/p/SNS-2-25-08-26-01-31b63a1166a6803395d9cb86a55f597a?pvs=25",
        },
        {
          id: "zcrew-zeat",
          category: "Supporters",
          period: "2023.10.16 ~ 2023.11.17",
          title: "Z-Crew 서포터즈 2기 (ZEAT)",
          org: "ZEAT",
          summary: "게임 콘텐츠 공유 플랫폼 ZEAT 앱 체험, 콘텐츠 기획 및 피드백 제공",
          tasks: [
            "ZEAT 앱 내 다양한 게임 콘텐츠 이용 및 커뮤니티 참여",
            "앱 사용성 및 콘텐츠 개선 피드백 제공",
          ],
          review:
            "게임 콘텐츠를 제작·공유하는 플랫폼에서 다양한 유저들과 소통하고 콘텐츠를 기획해보며 게임 업계 진로에 유의미한 인사이트를 얻었습니다.",
          notionUrl:
            "https://app.notion.com/p/Z-Crew-2-23-10-16-23-11-17-c21085b78f0f4b40830548e7cb80a2e6?pvs=25",
        },
        {
          id: "exogames-brain99",
          category: "Beta Test / QA",
          period: "2023.09.19 ~ 2023.10.10",
          title: "엑소게임즈 베타 테스터 (Brain99)",
          org: "ExoGames",
          summary: "두뇌 미니게임 'Brain99' 첫 베타 테스트 참여 및 개발자 소통",
          tasks: [
            "신규 출시 예정 게임 'Brain99' 플레이 테스트 수행",
            "랭킹·미니게임 플레이 경험 기반 피드백 전달",
          ],
          review:
            "처음 참여한 게임 베타 테스트였으며,\n개발자분들의 고민과 개발 과정 속 문제점을 공유받으며 플레이어와 개발자 양쪽의 시각에서 게임을 바라보는 법을 배웠습니다.",
          notionUrl:
            "https://app.notion.com/p/23-09-19-23-10-10-2df49d8b48f246d1b0cd1bdc17ed62be?pvs=25",
        },
        {
          id: "gnovation-testers",
          category: "Beta Test / QA",
          period: "2023.06.12 ~ 2023.09.16",
          title: "G-Novation 테스터즈",
          org: "G-Novation",
          summary: "청소년 진로·직업 매칭 웹 기반 보드게임 콘텐츠 테스팅",
          tasks: [
            "웹 기반 진로 탐색 보드게임 콘텐츠 플레이 테스팅",
            "게임 규칙 이해도 및 콘텐츠 완성도 피드백 제공",
          ],
          review:
            "청소년의 진로 고민과 직업 추천을 카드 보드게임 형식으로 풀어낸 기획을 테스트하며,\n현실의 문제를 게임 메커니즘에 접목하는 가능성에 깊은 인상을 받았습니다.",
          notionUrl:
            "https://app.notion.com/p/G-Novation-23-06-12-23-09-16-c095e4324e8a4c51ad8e05b4949e9432?pvs=25",
        },
        {
          id: "hexaworld-2",
          category: "Supporters",
          period: "2023.06.02 ~ 2023.08.31",
          title: "헥사월드 서포터즈 2기",
          org: "HexaWorld",
          summary: "Web 3D · 블록체인 기반 NFT 메타버스 플랫폼 서포터즈 및 프로젝트",
          tasks: [
            "헥사월드 마케팅용 SNS 콘텐츠 제작",
            "공동 메타버스 구축 활동 및 NFT 민팅 프로젝트 진행",
          ],
          review:
            "Web 3D와 블록체인·NFT 메타버스 기술을 직접 체험하며 타 대학 학생들과 의견을 교류하고 최신 인터랙티브 웹 트렌드를 폭넓게 학습했습니다.",
          notionUrl:
            "https://app.notion.com/p/2-23-06-02-23-08-31-ee147b03bfb94ba6ba157e582970f9a8?pvs=25",
        },
        {
          id: "pliders-1",
          category: "Supporters",
          period: "2023.05.03 ~ 2023.05.24",
          title: "플리더스(폴리더스) 서포터즈 1기",
          org: "Pliders · PlayX4 현장 인터뷰",
          summary: "출시 전 게임 테스트 앱 플리더스 참여 및 PlayX4 인디게임 개발자 인터뷰",
          tasks: [
            "플리더스 앱 내 출시 전 게임 플레이 및 사용 후기 인터뷰 진행",
            "PlayX4 전시회 부스 담당 인디게임 개발자 현장 인터뷰 진행",
            "온드미디어 콘텐츠 직접 제작 및 업로드",
          ],
          review:
            "PlayX4 현장에서 인디게임 개발자분들을 직접 인터뷰하며 게임 기획과 개발 과정을 생생하게 들을 수 있었고,\n콘텐츠 제작 실력까지 함께 키운 값진 경험이었습니다.",
          notionUrl:
            "https://app.notion.com/p/1-23-05-03-23-05-24-1be67fff4cf44d7d9eb87a47dbe19cb8?pvs=25",
        },
      ],
      contact: {
        title: "즐거운 게임을 향한 이야기,\n언제든 편하게 연락해 주세요.",
        desc: "게임 기획·QA 협업 및 포트폴리오 관련 문의를 환영합니다.\n이메일이나 아래 채널로 언제든 소통할 수 있습니다.",
      },
    },

    en: {
      nav: {
        overview: "Overview",
        about: "About",
        skills: "Skills",
        projects: "Projects",
        experience: "Resume",
        activities: "Activities",
        contact: "Contact",
      },
      sections: {
        about: "About Me",
        skills: "Skills & Tools",
        projects: "Projects",
        experience: "Resume & Study",
        activities: "External Activities",
      },
      modal: {
        role: "Role & Contribution",
        highlights: "Key Implementation",
        feedback: "Retrospective & Lessons",
        experiencePoints: "Key Takeaways & Achievements",
        activityTasks: "Key Activities",
        activityReview: "Reflection & Takeaways",
        github: "View on GitHub",
        slides: "Presentation Slides",
        demo: "Live Site",
        notion: "View on Notion",
      },
      ui: {
        viewDetails: "View Details",
        copyEmail: "Copy Email",
        copyPhone: "Copy Phone",
        sendEmail: "Send Mail",
        copied: "Email (songsu1117@gmail.com) copied to clipboard.",
        copiedPhone: "Phone (010-8215-7904) copied to clipboard.",
        allFilter: "All",
        backToTop: "Back to Top ↑",
        oopTestLink: "OOP Verification Tests ↗",
        footerCopy: "© 2026 송수빈 (flo3r04). Game Design & QA Portfolio.",
        projectCountSuffix: " Projects",
        experienceCountSuffix: " Items",
        activityCountSuffix: " Activities",
        searchProjectsPlaceholder: "Search projects, tags, roles...",
        searchExperiencePlaceholder: "Search resume, education, awards...",
        searchActivitiesPlaceholder: "Search activities, orgs, reviews...",
        sortDefault: "Default Order",
        sortLatest: "Latest First",
        sortTitle: "Title A–Z",
        resetFilters: "Reset Filters",
        emptyTitle: "No matching items found.",
        emptyDesc: "Reset your search keyword or category filter to view the full list again.",
        roleLabel: "ROLE",
        resultLabel: "KEY POINT",
        skillsUnit: "ITEMS",
        levelLabels: {
          5: "Main",
          4: "Proficient",
          3: "Familiar",
          2: "Basic",
          1: "Learning",
        },
      },
      hero: {
        eyebrow: "HUFS · COMPUTER ENGINEERING",
        year: "PORTFOLIO 2026",
        title: "Game Design · QA",
        subtitle:
          "My childhood passion for games gave me unforgettable joy and cherished memories.\nBuilding on those experiences, I aspire to become a game developer who delivers that same excitement and emotion to players inside worlds of my own creation.",
        monolith: {
          status: "GAME DESIGN · QA",
          name: "Subin Song",
          role: "Game Planning & Quality Assurance",
          careerTitle: "Career & Background",
          career: [
            "HUFS Computer Engineering, Sophomore (2023 ~ 2026)",
            "Vice President, NC Academic Society (2023)",
            "Honorable Discharge, Sergeant (2024.01.15 ~ 2025.07.14)",
            "Korea Univ. Mentors Union 30th–31st (2025.08 ~ 2026.08)",
          ],
          awardTitle: "Awards",
          awards: ["2nd HUFSummer Hackathon Excellence Award (2023)"],
          contactTitle: "Contact",
        },
      },
      about: {
        tag: "GAME DESIGN & QA",
        lead: "Analyzing systems from diverse player perspectives,\nverifying quality through Game Design & QA.",
        paragraphs: [
          "While majoring in Computer Engineering at HUFS, I planned and built projects including a Tetris game, MOJIBJUNG community, Aion 2 Convenience Maker, and game communities—learning developers' language and production pipelines. Alongside development, I continuously strengthen my Game QA skills through playtesting analysis and Test Case (TC) authoring.",
          "As Vice President of the departmental NC Academic Society, I built strong communication, planning, and ownership skills while leading student operations. My proposal earned the Excellence Award at the campus HUFSummer Hackathon, and recently I recruited and led a team for the Naver Cloud Vibe Coding Competition to broaden my project leadership experience.",
        ],
        keywords: [
          "#GameQA",
          "#GameDesign",
          "#Leadership",
          "#Persistence",
          "#Communication",
          "#Ownership",
        ],
        principles: [
          {
            index: "01",
            badge: "GAME DESIGN & PIPELINE",
            title: "Pipeline-Literate Game Design",
            desc: "Hands-on planning and development across Tetris and web communities\nenable feasible specs and clear collaboration with engineers.",
          },
          {
            index: "02",
            badge: "GAME QA & TEST CASE",
            title: "Player-First Analysis & TC Verification",
            desc: "Combining game teardown analysis with structured Test Case (TC) design\nto uncover edge cases, balance friction, and UX issues thoroughly.",
          },
          {
            index: "03",
            badge: "LEADERSHIP & OWNERSHIP",
            title: "Proven Execution & Team Leadership",
            desc: "Backed by a Hackathon Excellence Award, NC Society leadership, and\nleading a Naver Cloud competition team with accountability.",
          },
        ],
      },
      skills: [
        {
          category: "Programming Languages",
          caption: "Game Logic & Problem Solving",
          items: [
            { name: "C++", level: 6, note: "SFML game logic · OOP architecture · Algorithms" },
            { name: "C#", level: 7, note: "Unity scripting & gameplay component control" },
            { name: "Python", level: 6, note: "Algorithm problem solving (BOJ) & scripting" },
          ],
        },
        {
          category: "Game Engine & Tools",
          caption: "Production · Issue Tracking · Collaboration",
          items: [
            { name: "Unity", level: 6, note: "Game prototyping, scenes & component workflow" },
            { name: "Jira", level: 7, note: "QA issue tracking, bug reports & task flow" },
            { name: "Figma", level: 6, note: "UI wireframing & interface layout design" },
            { name: "GitHub", level: 9, note: "Version control & GitHub Pages deployment" },
            { name: "Notion", level: 10, note: "Design docs, project roadmap & knowledge archive" },
          ],
        },
        {
          category: "Documentation & Office",
          caption: "Design Docs · Game Analysis · QA Sheets",
          items: [
            { name: "Excel / Google Sheets", level: 10, note: "QA checklists, balancing tables & test logs" },
            { name: "PowerPoint (PPT)", level: 10, note: "Project presentations & game analysis decks" },
            { name: "Word", level: 10, note: "Structured analysis & activity reports" },
          ],
        },
      ],
      projects: [
        {
          id: "tetris-cpp",
          index: "01",
          category: "Game Dev",
          period: "1 Month · Solo Project",
          featured: true,
          title: "Tetris Game Develop (C++ / SFML)",
          summary:
            "A solo C++ & SFML Tetris game built during freshman Computer Programming coursework, expanding open-source foundations with custom gameplay mechanics and responsive controls.",
          keyPoint: "Wall-Kick Rotation · Ghost Piece · SFML UI · Full Game Loop",
          tags: ["C++", "SFML", "OOP", "Game Loop", "Solo Dev"],
          role: "Solo Developer (Planning · UI · Core Mechanics 100%)",
          highlights: [
            "UI & Feel: SFML window text rendering, block coordinate generation, wall-kick rotation offsets, and frame/fall-speed tuning",
            "Core Architecture: 2D board grid, game loop, block/next/ghost classes, rotation, hard drop, line-clear detection, and scoring",
          ],
          feedback: [
            "Audio conflict with encapsulated modules highlighted the need for a decoupled audio manager",
            "Identified opportunities to build cleaner SFML overlay popups (restart/exit) and refine post-clear input & speed scaling",
          ],
          githubUrl: "https://github.com/flo3r04/Tetris?tab=readme-ov-file#readme",
          slidesUrl: "https://www.miricanvas.com/v/12p97bh?mode=templateshare",
          demoUrl: "",
        },
        {
          id: "mojibjung",
          index: "02",
          category: "University Project",
          period: "3 Months · Campus Project",
          featured: true,
          title: "MOJIBJUNG (모집중)",
          summary:
            "A 3-month university development project designing 'MOJIBJUNG', a web platform connected with the HUFS portal to help students discover campus recruitments and notices efficiently.",
          keyPoint: "3-Month Build · HUFS Portal Recruitment UI · Full Presentation Deck",
          tags: ["University Project", "Web Service", "HUFS", "UI/UX"],
          role: "Project Planning, Development & Presentation Deck",
          highlights: [
            "Designed student-friendly campus recruitment discovery flows linked with HUFS portal content",
            "Delivered end-to-end documentation and project presentation deck over a 3-month cycle",
          ],
          feedback: [
            "Gained practical appreciation for clear information architecture tailored to real student workflows",
          ],
          githubUrl: "https://github.com/flo3r04",
          slidesUrl: "",
          demoUrl: "",
          notionUrl: "https://app.notion.com/p/4b67691ee9aa4a9e9085aab47d416a7b",
        },
        {
          id: "todaypatch",
          index: "03",
          category: "Game Service",
          period: "2026 · Solo Project",
          featured: true,
          title: "Todaypatch (오늘의 패치)",
          summary:
            "A responsive multi-game portal unifying official game news, AI patch note analysis, event calendars, and community boards.\nAutomates Aion 2 official board crawling with AI summaries, patch-to-patch diff comparison, a live RAG chatbot, and full-stack community features.",
          keyPoint: "Aion 2 Auto-Crawler & AI Patch Diff · Live RAG Chatbot · PostgreSQL Community",
          tags: ["JavaScript", "Node.js", "PostgreSQL", "Gemini AI", "RAG", "Vercel"],
          role: "Product Design · UI/UX · Full-Stack & AI Pipeline (100%)",
          highlights: [
            "Automated Crawling & AI Analysis: Scheduled GitHub Actions crawler + Gemini API summarizing Aion 2 notices, updates, and CM stories with patch-to-patch change comparison and date/reward extraction",
            "Live RAG Q&A Chatbot: Weighted retrieval paired with Gemini generation linking directly to source passages, with automatic client-side keyword fallback on API errors",
            "Post-Patch Checklist & Calendar: Auto-generates actionable tasks and event/deadline calendars from crawled AI analysis",
            "Multi-Game Community & Moderation: Category boards, nested comments, likes, admin report moderation, scrypt auth, and PostgreSQL preference sync",
          ],
          feedback: [
            "Designed resilient edge-case handling including output length retries, fallback search, and data preservation on transient 429/5xx API errors",
            "Clearly separated live-crawled data vs. prototype preview titles in docs and UI to avoid user confusion",
          ],
          githubUrl: "https://github.com/flo3r04/Todaytpatch",
          slidesUrl: "",
          demoUrl: "https://todaytpatch.vercel.app",
        },
        {
          id: "aion2-partymaker",
          index: "04",
          category: "Game Service",
          period: "2026 · Solo Project",
          featured: true,
          title: "Aion 2 Convenience Maker (아이온2 편의 메이커)",
          summary:
            "An all-in-one web utility hub for Aion 2 players featuring main/alt roster management, Muspel & Bitan dungeon party planning, high-res PNG roster sharing, and a user suggestion board.\nUpgraded with a flexible auto-roster engine (dual-healer synergy, round-robin balance, role fallbacks), compressed sync codes/links, and custom wheel-scroll drag-and-drop.",
          keyPoint: "Flexible Auto-Roster Engine · 9-Class Icons & Eligible Filter · PNG/Code Sync · Vercel",
          tags: ["HTML5", "CSS3", "Vanilla JS", "LocalStorage", "Canvas PNG", "Vercel"],
          role: "Product UX · Auto-Composition Engine · Frontend & Vercel Deployment (100%)",
          highlights: [
            "Flexible Auto-Composition Engine: Auto-locked manual slots, Cleric+Chanter dual-healer synergy matching, round-robin party balancing, role fallback filling, auto slot sorting, and one-click presets (1·2·2 / 1-Healer / No-Tank)",
            "Advanced Roster & Drag UX: 9 class emblem icons with unified color themes, inline alt CRUD, per-group 'Eligible' filter hiding conflicting accounts, custom pointer drag with wheel/edge auto-scroll, and sticky roster tracking",
            "Sync, Sharing & Onboarding: Separate Muspel/Bitan departure time & notes, compressed save codes (AION2...) & URL share links (#data=...), 2x PNG roster download/clipboard copy, and a 4-step popup tutorial",
          ],
          feedback: [
            "Evolved from a single-file party utility into a player-driven convenience hub by iteratively solving multi-group scrolling, account-conflict visibility, healer synergy, and instant messenger PNG sharing",
          ],
          githubUrl: "https://github.com/flo3r04/partymaker",
          slidesUrl: "",
          demoUrl: "https://conveniencemaker.vercel.app",
        },
        {
          id: "git-portfolio",
          index: "05",
          category: "Web",
          period: "2026 · Solo Project",
          featured: false,
          title: "Git_Portfolio — Monochrome Marble Web",
          summary:
            "A static personal portfolio hosted on GitHub Pages, presenting my game dev projects, skills, and 9 field activities in a crisp black-and-white marble card UI.",
          keyPoint: "Private-Repo GitHub Pages · Light/Dark Marble Theme · KR/EN",
          tags: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
          role: "Planning · UI Design · Frontend Engineering (100%)",
          highlights: [
            "Dual White Carrara / Black Nero marble theme with high-visibility Bento cards",
            "Data-driven KR/EN toggle and shared modal viewer for projects and external activities",
          ],
          feedback: [],
          githubUrl: "https://github.com/flo3r04/Git_Portfolio",
          slidesUrl: "",
          demoUrl: "https://flo3r04.github.io/Git_Portfolio/",
        },
      ],
      experience: [
        {
          type: "EDUCATION",
          period: "2023 — 2026",
          title: "HUFS — Computer Engineering",
          org: "Sophomore (2nd Year, 1st Semester)",
          desc: "Building software engineering and computer science foundations toward a career in game development.",
          points: [
            "Coursework in C++, C#, Python & software fundamentals",
            "Built Tetris (C++/SFML) & MOJIBJUNG campus project",
          ],
        },
        {
          type: "LEADERSHIP",
          period: "2023",
          title: "Vice President, NC Academic Society",
          org: "Dept. of Computer Engineering",
          desc: "Co-led departmental student society operations, peer study coordination, and project exchanges.",
          points: [
            "Coordinated society events and student collaboration",
            "Fostered hands-on coding & study culture",
          ],
        },
        {
          type: "QA STUDY",
          period: "2025.09 — 2026.01",
          title: "Game QA & Analysis Study",
          org: "Career Study Group",
          desc: "Studied game QA practices and authored structured game analysis reports with weekly peer reviews.",
          points: [
            "Wrote game analysis reports & improvement proposals",
            "Learned QA testing workflows & bug documentation",
          ],
        },
        {
          type: "MENTORING",
          period: "2025.08 — 2026.08",
          title: "Korea Univ. Mentors Union (30th–31st)",
          org: "Student Mentoring Organization",
          desc: "Served across consecutive cohorts (30th & 31st), strengthening communication and team leadership.",
          points: [
            "Completed 30th cohort & continuing in 31st cohort",
            "Collaborative program planning & mentoring",
          ],
        },
        {
          type: "MILITARY",
          period: "2024.01.15 — 2025.07.14",
          title: "Honorable Discharge (Sergeant)",
          org: "ROK Military Service Completed",
          desc: "Completed mandatory military service honorably before returning to focus intensively on game dev & QA.",
          points: [
            "Teamwork, discipline, and dependable execution",
            "Resumed active playtesting & indie game showcases immediately after discharge",
          ],
        },
        {
          type: "AWARD",
          period: "2023",
          title: "2nd HUFSummer Hackathon — Excellence Award",
          org: "HUFS Campus Hackathon",
          desc: "Earned the Excellence Award with my own project proposal,\ndelivering a polished outcome through fast-paced team collaboration.",
          points: [
            "Rapid prototyping & cross-functional team collaboration",
            "Delivered end-to-end concept, build, and pitch",
          ],
        },
      ],
      activities: [
        {
          id: "indie-showcase",
          category: "Supporters",
          period: "2025.11.10 ~ 2025.12.17",
          title: "Korea Indie Game Showcase Supporters",
          org: "Korea Indie Game Showcase",
          summary: "Promotional writing, on-site indie game playtesting & developer feedback",
          tasks: [
            "Authored promotional articles for Korea Indie Game Showcase",
            "Played showcased indie titles on-site and delivered structured feedback",
          ],
          review:
            "Learned firsthand how indie game pipelines, development structures, and publishing workflows differ from AAA studios while gaining respect for indie creators.",
          notionUrl:
            "https://app.notion.com/p/25-11-10-25-12-17-31963a1166a68050bb9fe31e90f6f876?pvs=25",
        },
        {
          id: "exogames-squidwar",
          category: "Beta Test / QA",
          period: "2025.08.07 ~ 2025.08.22",
          title: "ExoGames Beta Tester (Squid War)",
          org: "ExoGames · Certified",
          summary: "Pre-release playtesting and live bug/balance feedback for 'Squid War'",
          tasks: [
            "Conducted pre-release playtesting for action game 'Squid War'",
            "Reported gameplay issues & improvement ideas directly to developers",
          ],
          review:
            "Watching developers rapidly iterate on my feedback made me feel directly involved in shaping the game's polish and deepened my developer-player perspective.",
          notionUrl:
            "https://app.notion.com/p/25-08-07-25-08-22-25c63a1166a680749d7bd4c1746fe441?pvs=25",
        },
        {
          id: "kuma-30",
          category: "Mentoring",
          period: "2025.08 ~ 2026.01",
          title: "Korea Univ. Mentors Union (30th)",
          org: "KUMA",
          summary: "University mentoring program & inter-campus community engagement",
          tasks: [
            "Participated in mentoring sessions and 30th cohort programs",
            "Continued into 31st cohort activities",
          ],
          review:
            "Built strong communication habits and collaborative ownership while working with students from diverse disciplines.",
          notionUrl:
            "https://app.notion.com/p/30-25-08-26-01-31b63a1166a680d8a8ffed0b2a0a6d92?pvs=25",
        },
        {
          id: "etoos-sns",
          category: "Supporters",
          period: "2025.08 ~ 2026.01",
          title: "ETOOS SNS Supporters (2nd)",
          org: "ETOOS",
          summary: "Digital content creation and SNS brand supporter campaign",
          tasks: [
            "Planned and produced SNS promotional content",
            "Completed online supporter campaigns and engagement missions",
          ],
          review:
            "Sharpened audience-focused storytelling and digital communication skills.",
          notionUrl:
            "https://app.notion.com/p/SNS-2-25-08-26-01-31b63a1166a6803395d9cb86a55f597a?pvs=25",
        },
        {
          id: "zcrew-zeat",
          category: "Supporters",
          period: "2023.10.16 ~ 2023.11.17",
          title: "Z-Crew Supporters 2nd (ZEAT)",
          org: "ZEAT",
          summary: "Game content platform usage, community content planning & UX feedback",
          tasks: [
            "Explored game content features inside the ZEAT app",
            "Delivered user experience & feature feedback to the platform team",
          ],
          review:
            "Collaborating on game-centric community content gave me meaningful exposure to player ecosystems and content planning.",
          notionUrl:
            "https://app.notion.com/p/Z-Crew-2-23-10-16-23-11-17-c21085b78f0f4b40830548e7cb80a2e6?pvs=25",
        },
        {
          id: "exogames-brain99",
          category: "Beta Test / QA",
          period: "2023.09.19 ~ 2023.10.10",
          title: "ExoGames Beta Tester (Brain99)",
          org: "ExoGames",
          summary: "First game beta testing experience on puzzle minigame 'Brain99'",
          tasks: [
            "Playtested upcoming puzzle minigame 'Brain99'",
            "Shared structured usability and difficulty feedback with developers",
          ],
          review:
            "Hearing developers explain their real production challenges broadened how I evaluate game design trade-offs.",
          notionUrl:
            "https://app.notion.com/p/23-09-19-23-10-10-2df49d8b48f246d1b0cd1bdc17ed62be?pvs=25",
        },
        {
          id: "gnovation-testers",
          category: "Beta Test / QA",
          period: "2023.06.12 ~ 2023.09.16",
          title: "G-Novation Content Testers",
          org: "G-Novation",
          summary: "Playtesting a web-based career-matching educational board game",
          tasks: [
            "Tested web-based career board game mechanics and user flow",
            "Provided clarity and engagement feedback on card matching rules",
          ],
          review:
            "Inspired by how real-world youth career questions can be thoughtfully translated into engaging game rules.",
          notionUrl:
            "https://app.notion.com/p/G-Novation-23-06-12-23-09-16-c095e4324e8a4c51ad8e05b4949e9432?pvs=25",
        },
        {
          id: "hexaworld-2",
          category: "Supporters",
          period: "2023.06.02 ~ 2023.08.31",
          title: "HexaWorld Supporters (2nd)",
          org: "HexaWorld",
          summary: "Web 3D & blockchain metaverse community building and NFT project",
          tasks: [
            "Created SNS marketing content for HexaWorld",
            "Participated in collaborative Web 3D metaverse & NFT minting activities",
          ],
          review:
            "Explored Web 3D and emerging interactive platforms while exchanging perspectives with students across universities.",
          notionUrl:
            "https://app.notion.com/p/2-23-06-02-23-08-31-ee147b03bfb94ba6ba157e582970f9a8?pvs=25",
        },
        {
          id: "pliders-1",
          category: "Supporters",
          period: "2023.05.03 ~ 2023.05.24",
          title: "Pliders Supporters (1st)",
          org: "Pliders · PlayX4 Interviews",
          summary: "Pre-launch game testing app participation & PlayX4 developer interviews",
          tasks: [
            "Tested pre-release games via Pliders app & conducted user interviews",
            "Interviewed indie game developers at PlayX4 exhibition booths",
            "Produced and published original owned-media content",
          ],
          review:
            "Interviewing indie developers directly at PlayX4 gave me authentic insight into game planning and production pipelines.",
          notionUrl:
            "https://app.notion.com/p/1-23-05-03-23-05-24-1be67fff4cf44d7d9eb87a47dbe19cb8?pvs=25",
        },
      ],
      contact: {
        title: "Always Open to Talking\nAbout Games & Building Together.",
        desc: "Whether it's a game dev project, QA study, or a friendly conversation,\nfeel free to reach out through email or any channel below.",
      },
    },
  },
};
