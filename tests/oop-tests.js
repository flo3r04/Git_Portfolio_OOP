(function (global) {
  "use strict";

  const {
    PortfolioItem,
    ProjectItem,
    ActivityItem,
    ExperienceItem,
    SkillItem,
    SkillCategoryGroup,
    FilterableCatalog,
    AppPreferences,
  } = global.PortfolioOOP;

  function createMemoryStorage(initial = {}) {
    const map = new Map(Object.entries(initial));
    return {
      getItem: (k) => (map.has(k) ? map.get(k) : null),
      setItem: (k, v) => map.set(k, String(v)),
    };
  }

  function assert(condition, message) {
    if (!condition) {
      throw new Error(message || "단언(Assertion) 실패");
    }
  }

  function assertThrows(fn, message) {
    let threw = false;
    let errorMessage = "";
    try {
      fn();
    } catch (err) {
      threw = true;
      errorMessage = err.message;
    }
    if (!threw) {
      throw new Error(message || "예외가 발생해야 하지만 정상 종료되었습니다.");
    }
    return errorMessage;
  }

  function buildSampleProjects() {
    return [
      new ProjectItem({
        id: "tetris",
        index: "01",
        title: "Tetris Game (C++ & SFML)",
        category: "Game",
        period: "2024",
        summary: "7-Bag 알고리즘과 콤보 보너스를 구현한 C++ 테트리스",
        role: "1인 개발",
        tags: ["C++", "SFML", "Game Logic"],
        highlights: ["7-Bag 랜덤화 구현"],
        githubUrl: "https://github.com/flo3r04/Tetris",
      }),
      new ProjectItem({
        id: "todaypatch",
        index: "02",
        title: "Todaypatch",
        category: "Web",
        period: "2026",
        summary: "게임 패치노트 수집 및 알림 웹 서비스",
        role: "기획 및 개발",
        tags: ["Web", "LiveOps", "Vercel"],
        highlights: ["게임별 패치노트 통합 조회"],
        demoUrl: "https://todaytpatch.vercel.app",
      }),
      new ProjectItem({
        id: "conveniencemaker",
        index: "03",
        title: "아이온2 편의 메이커",
        category: "Web",
        period: "2026",
        summary: "아이온2 파티·길드 및 편의 도구 웹 서비스",
        role: "기획·프론트엔드·QA",
        tags: ["Web", "AION2", "LiveOps"],
        highlights: ["실시간 파티 모집 및 편의 기능 제공"],
        demoUrl: "https://conveniencemaker.vercel.app",
      }),
    ];
  }

  function runAllOOPTests() {
    const cases = [
      // 1. 정상 동작
      {
        group: "정상 동작",
        name: "카테고리 필터링 (FilterableCatalog)",
        input: "3개 프로젝트 등록 후 setCategory('Game') 요청",
        expected: "Game 카테고리 1건(tetris)만 반환",
        run() {
          const catalog = new FilterableCatalog(buildSampleProjects());
          catalog.setCategory("Game");
          const list = catalog.getFilteredItems();
          assert(list.length === 1 && list[0].id === "tetris", "필터링 결과 불일치");
          return `${list.length}건 반환 (${list.map((i) => i.id).join(", ")})`;
        },
      },
      {
        group: "정상 동작",
        name: "키워드 검색 (PortfolioItem.matchesKeyword)",
        input: "setQuery('sfml') 대소문자 무관 검색",
        expected: "제목·태그에서 'SFML' 포함 항목 1건 매칭",
        run() {
          const catalog = new FilterableCatalog(buildSampleProjects());
          catalog.setQuery("sfml");
          const list = catalog.getFilteredItems();
          assert(list.length === 1 && list[0].id === "tetris", "검색 결과 불일치");
          return `${list.length}건 매칭 (${list[0].title})`;
        },
      },
      {
        group: "정상 동작",
        name: "정렬 동작 (최신순 / 이름순)",
        input: "setSort('latest') 후 setSort('title') 요청",
        expected: "최신순은 2026년 항목 우선, 이름순은 가나다/알파벳 오름차순",
        run() {
          const catalog = new FilterableCatalog(buildSampleProjects());
          catalog.setSort("latest");
          const latestFirst = catalog.getFilteredItems()[0];
          assert(latestFirst.period === "2026", "최신순 정렬 실패");

          catalog.setSort("title");
          const titleSorted = catalog.getFilteredItems().map((i) => i.title);
          assert(
            titleSorted[0] === "아이온2 편의 메이커",
            `이름순 정렬 기대값 불일치: ${titleSorted.join(", ")}`
          );
          return `최신순 1위: ${latestFirst.period} / 이름순 1위: ${titleSorted[0]}`;
        },
      },
      {
        group: "정상 동작",
        name: "언어·테마 전환 및 저장소 동기화 (AppPreferences)",
        input: "초기(ko/light)에서 toggleLanguage(), toggleTheme() 호출",
        expected: "상태가 en/dark로 전환되고 storage에 동일 값 저장",
        run() {
          const storage = createMemoryStorage();
          const prefs = new AppPreferences(storage);
          assert(prefs.lang === "ko" && prefs.theme === "light", "초기값 오류");
          prefs.toggleLanguage();
          prefs.toggleTheme();
          assert(prefs.lang === "en" && prefs.theme === "dark", "토글 실패");
          assert(
            storage.getItem("portfolio_lang") === "en" &&
              storage.getItem("portfolio_theme") === "dark",
            "스토리지 동기화 실패"
          );
          return `lang=${prefs.lang}, theme=${prefs.theme} (저장소 일치)`;
        },
      },
      {
        group: "정상 동작",
        name: "스킬 숙련도 백분율·라벨 계산 (SkillItem)",
        input: "new SkillItem({ name: 'C++', level: 7 })",
        expected: "getPercent() === 70, getScoreLabel() === '7 / 10'",
        run() {
          const skill = new SkillItem({ name: "C++", level: 7, note: "SFML" });
          assert(skill.getPercent() === 70, "백분율 계산 오류");
          assert(skill.getScoreLabel() === "7 / 10", "라벨 형식 오류");
          return `${skill.getPercent()}% / "${skill.getScoreLabel()}"`;
        },
      },

      // 2. 경계·예외 상황
      {
        group: "경계·예외",
        name: "필수 값 누락(빈 제목) 생성 거부",
        input: "ProjectItem({ id: 'p1', title: '   ', category: 'Web', role: '개발' })",
        expected: "예외(Error) 발생으로 잘못된 객체 생성 차단",
        run() {
          const msg = assertThrows(() => {
            new ProjectItem({
              id: "p1",
              title: "   ",
              category: "Web",
              role: "개발",
            });
          });
          return `차단됨: "${msg}"`;
        },
      },
      {
        group: "경계·예외",
        name: "중복 ID 및 비-도메인 객체 등록 거부",
        input: "이미 등록된 id('tetris') 재등록 및 일반 객체({}) 등록 시도",
        expected: "두 요청 모두 예외 발생, 목록 크기(3) 유지",
        run() {
          const catalog = new FilterableCatalog(buildSampleProjects());
          const dupMsg = assertThrows(() => catalog.add(buildSampleProjects()[0]));
          const typeMsg = assertThrows(() => catalog.add({ id: "fake", title: "x" }));
          assert(catalog.size === 3, "카탈로그 크기가 변경됨");
          return `중복 차단("${dupMsg}") / 타입 차단("${typeMsg}")`;
        },
      },
      {
        group: "경계·예외",
        name: "스킬 숙련도 범위 이탈(-1, 11, 소수 5.5) 거부",
        input: "level=-1, level=11, level=5.5로 SkillItem 생성",
        expected: "모두 0~10 정수 불변식 위반으로 예외 발생",
        run() {
          const m1 = assertThrows(() => new SkillItem({ name: "QA", level: -1 }));
          const m2 = assertThrows(() => new SkillItem({ name: "QA", level: 11 }));
          const m3 = assertThrows(() => new SkillItem({ name: "QA", level: 5.5 }));
          assert(m1 && m2 && m3, "예외 메시지 누락");
          return "3건 모두 불변식 위반 예외로 차단됨";
        },
      },
      {
        group: "경계·예외",
        name: "활동 기간 규칙 위반(종료일 < 시작일) 거부",
        input: "ActivityItem({ period: '2025.12.01 ~ 2025.08.01' })",
        expected: "시작일 ≤ 종료일 규칙 위반 예외 발생",
        run() {
          const msg = assertThrows(() => {
            new ActivityItem({
              id: "bad-act",
              title: "역전된 활동",
              category: "봉사",
              period: "2025.12.01 ~ 2025.08.01",
              org: "테스트 기관",
              summary: "기간 역전 테스트",
            });
          });
          return `차단됨: "${msg}"`;
        },
      },
      {
        group: "경계·예외",
        name: "비허용 URL 스킴(javascript:) 거부",
        input: "ProjectItem({ demoUrl: 'javascript:alert(1)' })",
        expected: "https://, http://, ./ 외 URL 거부",
        run() {
          const msg = assertThrows(() => {
            new ProjectItem({
              id: "xss-test",
              title: "보안 테스트",
              category: "Web",
              role: "개발",
              demoUrl: "javascript:alert(1)",
            });
          });
          return `차단됨: "${msg}"`;
        },
      },
      {
        group: "경계·예외",
        name: "검색 결과 0건 경계 처리",
        input: "setQuery('존재하지않는키워드XYZ') 실행",
        expected: "예외 없이 빈 배열([]) 반환 및 hasActiveFilter() === true",
        run() {
          const catalog = new FilterableCatalog(buildSampleProjects());
          catalog.setQuery("존재하지않는키워드XYZ");
          const result = catalog.getFilteredItems();
          assert(Array.isArray(result) && result.length === 0, "빈 배열이 아님");
          assert(catalog.hasActiveFilter() === true, "필터 활성 상태 오류");
          return `결과 ${result.length}건 반환, 원본 목록(${catalog.size}건) 보존`;
        },
      },

      // 3. 상태 유지 및 독립성
      {
        group: "상태 유지",
        name: "잘못된 요청 거부 후 직전 유효 상태 유지 및 방어적 복사",
        input: "category='Web', lang='en' 상태에서 잘못된 값('Unknown', 'jp') 요청 + getAllItems().pop() 시도",
        expected: "예외 후에도 category='Web', lang='en', 원본 size=3 그대로 유지",
        run() {
          const catalog = new FilterableCatalog(buildSampleProjects());
          catalog.setCategory("Web");
          assertThrows(() => catalog.setCategory("UnknownCategory"));
          assertThrows(() => catalog.setSort("random"));
          assert(catalog.category === "Web" && catalog.sortBy === "default", "직전 상태 손상");

          const copy = catalog.getAllItems();
          copy.pop();
          assert(catalog.size === 3, "방어적 복사 실패로 원본 배열 손상");

          const prefs = new AppPreferences(createMemoryStorage());
          prefs.setLanguage("en");
          assertThrows(() => prefs.setLanguage("jp"));
          assertThrows(() => prefs.setTheme("neon"));
          assert(prefs.lang === "en" && prefs.theme === "light", "환경설정 직전 상태 손상");

          return `category=${catalog.category}, lang=${prefs.lang}, 원본 size=${catalog.size} 유지`;
        },
      },
      {
        group: "상태 유지",
        name: "필터 초기화(reset) 복원 및 섹션별 상태 독립성",
        input: "projectCatalog 필터/검색 적용 시 activityCatalog 영향 여부 확인 후 projectCatalog.reset()",
        expected: "activityCatalog은 'All' 유지, reset() 후 projectCatalog 전체 3건 복원",
        run() {
          const projectCatalog = new FilterableCatalog(buildSampleProjects());
          const activityCatalog = new FilterableCatalog([
            new ActivityItem({
              id: "act-1",
              title: "AI 교육 멘토링",
              category: "교육 봉사",
              period: "2025.08.04 ~ 2025.08.22",
              org: "HUFS",
              summary: "멘토링 활동",
            }),
          ]);

          projectCatalog.setCategory("Game").setQuery("Tetris").setSort("latest");
          assert(projectCatalog.getFilteredItems().length === 1, "필터 적용 오류");
          assert(
            activityCatalog.category === "All" &&
              activityCatalog.query === "" &&
              activityCatalog.sortBy === "default",
            "다른 섹션 상태에 영향 발생"
          );

          projectCatalog.reset();
          assert(
            projectCatalog.getFilteredItems().length === 3 &&
              !projectCatalog.hasActiveFilter(),
            "reset() 전체 복원 실패"
          );
          return `독립성 유지 확인 + reset() 후 ${projectCatalog.getFilteredItems().length}건 전체 복원`;
        },
      },

      // 4. 확장·변경 (OCP) 및 실제 데이터 정합성
      {
        group: "확장·변경",
        name: "새 프로젝트 추가 시 필터 카운트·검색 자동 반영",
        input: "신규 카테고리('QA') 프로젝트 1건 catalog.add()로 추가",
        expected: "getCategories()에 'QA' 자동 추가, 전체 4건·검색 즉시 반영",
        run() {
          const catalog = new FilterableCatalog(buildSampleProjects());
          catalog.add(
            new ProjectItem({
              id: "qa-suite",
              index: "04",
              title: "자동화 회귀 테스트 도구",
              category: "QA",
              period: "2026",
              summary: "체크리스트 기반 QA 회귀 검증",
              role: "QA 리드",
              tags: ["QA", "Automation"],
            })
          );
          const cats = catalog.getCategories();
          assert(cats.includes("QA") && catalog.size === 4, "카테고리/크기 자동 반영 실패");
          catalog.setCategory("QA");
          assert(catalog.getFilteredItems()[0].id === "qa-suite", "신규 카테고리 필터 실패");
          return `카테고리 [${cats.join(", ")}] 자동 확장, 총 ${catalog.size}건`;
        },
      },
      {
        group: "확장·변경",
        name: "다형성 모달 규약(OCP) 및 실제 포트폴리오 데이터(KO/EN) 전체 검증",
        input: "ProjectItem, ActivityItem, ExperienceItem, 커스텀 AwardItem의 toModalView() 호출 + 실제 PORTFOLIO_DATA(ko/en) 전수 객체화",
        expected: "모달 컨트롤러 분기 없이 모든 타입이 공통 뷰 스키마 반환 + 실제 KO/EN 데이터 오류 0건",
        run() {
          const labels = global.PORTFOLIO_DATA.i18n.ko.modal;

          class AwardItem extends PortfolioItem {
            toModalView() {
              return {
                meta: `AWARD · ${this.period}`,
                title: this.title,
                summary: this.summary,
                tags: ["Award"],
                sections: [{ heading: "수상 내역", type: "paragraph", content: this.summary }],
                actions: [],
              };
            }
          }

          const polymorphicItems = [
            buildSampleProjects()[0],
            new ActivityItem({
              id: "a1",
              title: "부스 운영",
              category: "운영",
              period: "2025.09.26",
              org: "HUFS",
              summary: "AI 부스 운영",
              tasks: ["안내 진행"],
            }),
            new ExperienceItem({
              type: "수상",
              period: "2025.11",
              title: "장려상",
              org: "SW중심대학",
              desc: "공모전 장려상 수상",
              points: ["우수 기획 평가"],
            }),
            new AwardItem({
              id: "custom-award",
              title: "커스텀 확장 항목",
              category: "Award",
              period: "2026",
              summary: "DetailModalController 수정 없이 호환되는 신규 서브클래스",
            }),
          ];

          polymorphicItems.forEach((item) => {
            const view = item.toModalView(labels);
            assert(
              typeof view.title === "string" &&
                Array.isArray(view.sections) &&
                Array.isArray(view.actions),
              `toModalView 스키마 불일치: ${item.id}`
            );
          });

          // 실제 서비스 데이터(ko/en) 전수 객체화 검증
          let totalModels = 0;
          ["ko", "en"].forEach((lang) => {
            const d = global.PORTFOLIO_DATA.i18n[lang];
            const pCat = new FilterableCatalog(d.projects.map((p) => new ProjectItem(p)));
            const eCat = new FilterableCatalog(
              d.experience.map((e, idx) => new ExperienceItem(e, idx))
            );
            const aCat = new FilterableCatalog(d.activities.map((a) => new ActivityItem(a)));
            const skillGroups = d.skills.map((g) => new SkillCategoryGroup(g));
            totalModels +=
              pCat.size +
              eCat.size +
              aCat.size +
              skillGroups.reduce((acc, g) => acc + g.items.length, 0);
          });

          return `4종 다형성 뷰 규약 통과 + 실제 KO/EN 도메인 객체 ${totalModels}개 검증 완료`;
        },
      },
    ];

    return cases.map((testCase, idx) => {
      try {
        const actual = testCase.run();
        return {
          index: idx + 1,
          group: testCase.group,
          name: testCase.name,
          input: testCase.input,
          expected: testCase.expected,
          actual,
          passed: true,
        };
      } catch (err) {
        return {
          index: idx + 1,
          group: testCase.group,
          name: testCase.name,
          input: testCase.input,
          expected: testCase.expected,
          actual: `실패: ${err.message}`,
          passed: false,
        };
      }
    });
  }

  global.PortfolioOOP.runAllOOPTests = runAllOOPTests;
})(window);
