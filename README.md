# 개인 포트폴리오 객체지향 개선 과제 (Git_Portfolio_OOP)

- **작성자**: 한국외국어대학교 컴퓨터공학부 202303677 송수빈 (`flo3r04`)
- **과목**: 객체지향프로그래밍 (이준현 교수님)
- **개선 방식**: 페이지 동작 개선 방식 (JavaScript 객체지향 설계 · GitHub Pages 게시)

---

## 1. 실행 방법 및 개선 전·후 비교

### 실행 방법
- **GitHub Pages 접속**: https://flo3r04.github.io/Git_Portfolio_OOP/
- **브라우저 자동 검증 페이지**: https://flo3r04.github.io/Git_Portfolio_OOP/tests/test-runner.html (메인 페이지 맨 아래 푸터의 `OOP 검증 테스트 ↗`에서도 이동 가능)

### 개선 전·후 비교 자료
- **개선 전 1차 원본 커밋**: [`32c0593`](https://github.com/flo3r04/Git_Portfolio_OOP/commit/32c0593)
- **개선 전·후 전체 코드 비교**: [Compare `32c0593...main`](https://github.com/flo3r04/Git_Portfolio_OOP/compare/32c0593...main)

| 비교 항목 | 개선 전 (`32c0593`, `js/main.js`) | 개선 후 (`main`, OOP 모듈 분리) |
| --- | --- | --- |
| 파일 구성 | 550줄짜리 `js/main.js` 하나에 모든 기능 혼합 | `js/models/`(5), `js/state/`(2), `js/views/`(2), `js/PortfolioApp.js`로 역할 분리 |
| 데이터 검사 | `js/data.js` 값을 검사 없이 그대로 화면에 출력 | 객체 생성 시 빈 제목, 기간 역전, 잘못된 URL, 스킬 점수(0~10) 오류 차단 |
| 필터·탐색 상태 | 전역 `state` 객체 하나에 모든 섹션 상태가 섞여 있음 | 섹션마다 별도 `FilterableCatalog` 객체 3개 + 설정용 `AppPreferences` 분리 |
| 상세 모달 | `openProjectModal` / `openActivityModal` 중복 작성 | `toModalView()` 공통 메서드로 `DetailModalController` 하나에 통합 |
| 사용자 기능 | 카테고리 탭 필터만 지원 | 섹션별 검색 · 정렬(기본/최신/이름순) · 초기화 버튼 · 이력(Resume) 상세 모달 추가 |

```text
Git_Portfolio_OOP/
├── index.html                        # 포트폴리오 메인 화면 (검색·정렬·초기화 UI 포함)
├── css/style.css                     # 라이트/다크 마블 테마 및 반응형 스타일
├── js/
│   ├── data.js                       # 한/영 콘텐츠 원시 데이터
│   ├── models/                       # PortfolioItem, ProjectItem, ActivityItem, ExperienceItem, SkillItem
│   ├── state/                        # FilterableCatalog, AppPreferences
│   ├── views/                        # DetailModalController, PortfolioRenderer
│   └── PortfolioApp.js               # 전체 객체 연결 및 이벤트 처리
└── tests/
    ├── oop-tests.js                  # 15개 자동 검증 테스트 코드
    └── test-runner.html              # 브라우저에서 실행 결과를 표로 보여주는 페이지
```

---

## 2. 어떤 기능을 왜 개선했는가?

1차 과제로 만든 포트폴리오는 겉보기 동작은 갖추고 있었지만, 이후 프로젝트 내용을 수정하고 검색·정렬이나 이력 상세 보기 기능을 추가하려고 `js/main.js`를 열어 보았을 때 네 가지 불편함이 분명하게 드러났습니다.

1. **한 파일에 상태와 화면 코드가 모두 섞여 있었습니다.**
   `state` 객체 하나에 프로젝트 필터, 이력 필터, 대외활동 필터, 언어, 테마가 다 들어 있고 여러 함수가 직접 바꾸는 구조였습니다. 기능을 하나 고치면 다른 섹션까지 건드리지 않았는지 매번 확인해야 했습니다.
2. **비슷한 모달 코드가 반복되고 확장이 불편했습니다.**
   프로젝트 모달(`openProjectModal`)과 대외활동 모달(`openActivityModal`)이 거의 같은 DOM 조작 코드를 중복 작성하고 있었습니다. 이력 카드에도 상세 모달을 붙이고 싶었지만, 기존 방식으로는 `openExperienceModal` 함수를 또 복사해서 만들어야 했습니다.
3. **데이터에 잘못된 값이 들어가도 막아 주는 곳이 없었습니다.**
   `js/data.js`에 제목을 비워 두거나, 활동 종료일을 시작일보다 앞선 날짜로 적거나, 스킬 숙련도를 `11`이나 `-1`처럼 범위를 벗어나게 적어도 오류 없이 그대로 화면이 보여졌습니다.
4. **세 섹션에 검색·정렬·초기화를 붙이려면 코드가 세 배로 늘어났습니다.**
   Projects, Resume, Activities 모두 목록을 필터링하는 점은 똑같은데, 절차형 함수로 각 섹션을 따로 짜 두어서 검색창·정렬·초기화 버튼과 검색 결과 0건 안내를 일관되게 추가하기 어려웠습니다.

그래서 화면 디자인과 기존 기능은 그대로 유지하면서도, 아래의 중요한 포인트를 가지고 객체지향 구조로 리펙토링 했습니다. 
1. **① 콘텐츠 항목의 데이터와 규칙 관리**
2. **② 섹션별 독립 탐색(필터·검색·정렬·초기화)**
3. **③ 카드 종류가 늘어나도 수정이 적은 상세 모달** 

---

## 3. 주요 객체는 각각 무엇을 담당하고 어떻게 협력하는가?

역할이 겹치지 않도록 **데이터/규칙(Model) · 상태 관리(State) · 화면 출력(View) · 전체 연결(App)** 이렇게 4개의 구조로 변경했습니다.

| 객체(클래스) | 관리하는 정보 (비공개 `#`) | 담당하는 역할과 지키는 규칙 |
| --- | --- | --- |
| `PortfolioItem` | `#id`, `#title`, `#category`, `#period`, `#summary` | 모든 카드 항목의 부모 클래스. 필수 값 공백 금지, `시작일 ≤ 종료일` 검사, 키워드 일치 확인(`matchesKeyword`), 정렬 기준(`getSortKey`), 모달용 데이터 규약(`toModalView`) 제공 |
| `ProjectItem` | `#role`, `#tags`, `#highlights`, URL 4종 | `PortfolioItem` 상속. 역할 필수 검사, URL은 `https://`·`http://`·`./`만 허용(`javascript:` 차단), 프로젝트용 모달 정보 반환 |
| `ActivityItem` | `#org`, `#tasks`, `#review`, `#dateRange` | `PortfolioItem` 상속. 활동 기관 필수 및 활동 기간 역전 차단, 대외활동용 모달 정보 반환 |
| `ExperienceItem` | `#org`, `#points`, `#dateRange` | `PortfolioItem` 상속. 소속/기간 검사 후 `toModalView()`를 구현해 기존에 없던 이력 카드 상세 모달 지원 |
| `SkillItem` / `SkillCategoryGroup` | `#name`, `#level`, `#note` / `#category`, `#items` | 숙련도가 `0~10` 사이의 정수인지 검사하고, 그래프용 백분율(`getPercent`)과 점수 문자열(`"7 / 10"`)을 직접 계산 |
| `FilterableCatalog` | `#items`, `#idIndex`, `#category`, `#query`, `#sortBy` | 한 섹션의 목록과 탐색 조건 관리. 중복 ID와 잘못된 타입 등록 차단, 잘못된 카테고리/정렬 요청 거부 후 직전 상태 유지, `reset()`으로 원본 전체 복원 |
| `AppPreferences` | `#lang`, `#theme`, `#storage` | 언어(`ko`/`en`)와 테마(`light`/`dark`) 관리. 허용되지 않은 값은 거부하고 이전 설정 유지, `localStorage` 저장 |
| `DetailModalController` | `#modalEl`, `#activeContext` | 카드 종류를 `if`문으로 구분하지 않고 `item.toModalView(labels)`만 호출해 모달 열기/닫기(ESC, 배경 클릭 포함) |
| `PortfolioRenderer` | *(상태를 갖지 않음)* | HTML 이스케이프 처리(`escapeHtml`)와 카드·필터 탭·컨트롤·검색 결과 0건 안내 카드 렌더링만 담당 |
| `PortfolioApp` | `#catalogs`(3개), `#preferences`, `#renderer`, `#modal` | 시작 시 `js/data.js`로 도메인 객체를 만들고, 사용자 이벤트를 각 객체에 전달해 화면을 갱신 |

### 기능 실행 시 객체 협력 흐름

예를 들어 사용자가 **Projects 섹션에서 `"sfml"`을 검색하고, 나온 카드를 클릭해 상세 모달을 여는 과정**은 아래와 같습니다.

1. 사용자가 검색창에 `"sfml"`을 입력하면 `PortfolioApp`이 Projects 전용 `FilterableCatalog`에 `setQuery("sfml")`을 요청.
2. `FilterableCatalog`는 보관 중인 원본 목록을 건드리지 않고, 각 `ProjectItem`에게 `matchesKeyword("sfml")`을 물어 조건에 맞는 새 배열을 반환.
3. `PortfolioApp`은 이 결과를 `PortfolioRenderer`에 넘겨 카드 목록과 개수(0건이면 초기화 안내 카드)를 보여줌.
4. 사용자가 카드를 클릭하면 `PortfolioApp`이 `catalog.findById(id)`로 해당 `ProjectItem` 객체를 찾아 `DetailModalController.open(item, labels)`에 전달.
5. `DetailModalController`는 넘겨받은 객체의 `item.toModalView(labels)`를 호출해 제목·태그·섹션·링크 버튼을 채우고 모달 오픈.

```mermaid
flowchart LR
    U["사용자 조작 (필터/검색/정렬/카드 클릭)"] --> App["PortfolioApp"]
    App -->|"1. 조건 변경 / 목록 조회"| Cat["FilterableCatalog (섹션별 3개)"]
    Cat -->|"2. matchesKeyword / getSortKey"| Item["PortfolioItem 하위 객체"]
    App -->|"3. 결과 목록 전달"| Ren["PortfolioRenderer"]
    App -->|"4. findById -> open(item)"| Mod["DetailModalController"]
    Mod -->|"5. toModalView(labels)"| Item
```

---

## 4. 어떤 객체지향 개념을 어디에 적용했는가?

단순히 클래스를 많이 나누기보다, 앞서 겪은 문제를 해결하는 데 필요한 개념만 적용했습니다.

- **캡슐화와 비공개 필드**: `PortfolioItem`, `SkillItem`, `FilterableCatalog`, `AppPreferences`의 핵심 필드를 모두 `#`으로 감추고 메서드를 통해서만 값을 읽거나 바꾸도록 진행. 외부에서 `catalog.category = "이상한값"`처럼 상태를 변경할 수 없고, 검증 로직을 거쳐 규칙이 지켜짐.
- **상속**: 프로젝트, 이력, 대외활동은 세부 항목은 달라도 `id`, 제목, 카테고리, 기간, 검색 매칭, 날짜 파싱이라는 공통점이 존재. 공통 부분은 `PortfolioItem`에 두고 `ProjectItem`, `ActivityItem`, `ExperienceItem`이 상속받아 각자 다른 검색 대상(`getSearchableText`)과 규칙만 추가.
- **다형성**: `DetailModalController`는 넘겨받은 객체가 프로젝트인지 이력인지 대외활동인지 검사하지 않고 공통 메서드인 `toModalView(labels)`만 호출. 실제 모달 구성은 각 하위 클래스가 자기 형식에 맞게 반환.
- **객체 조합과 복사본 반환**: `PortfolioApp`이 목록 관리(`FilterableCatalog`), 환경 설정(`AppPreferences`), 모달(`DetailModalController`), 렌더링(`PortfolioRenderer`) 객체를 조합해 사용. 또한 `FilterableCatalog`는 `getAllItems()`와 `getFilteredItems()`에서 항상 새 배열(`[...this.#items]`)을 돌려줘, 필터링이나 정렬을 해도 원본 목록 순서와 개수가 바뀌지 않음.

---

## 5. 다른 방법과 비교한 이점·비용·한계 (핵심 설계 결정 2가지)

### 결정 1. 모달에서 `if/else` 타입 대신 다형성 `toModalView()`를 선택한 이유
- **비교한 대안**: `DetailModalController.open(item)` 안에서 `if (item.type === "project") ... else if (item.type === "activity") ...`처럼 타입별로 직접 HTML을 조립하는 방식.
- **이점**: 새 종류의 카드를 추가할 때 모달 컨트롤러 코드를 건드리지 않아도 됨. 실제로 1차에는 상세 보기가 없던 이력 카드도 `ExperienceItem`에 `toModalView()`만 작성하니 기존 모달과 바로 연결됨.
- **비용과 한계**: 모델 클래스(`ProjectItem`, `ActivityItem`, `ExperienceItem`)가 모달에 표시할 형태(`meta`, `sections`, `actions`)와 다국어 라벨(`labels`)을 어느 정도 알고 있어야 함. 지금 규모에서는 단순하고 이해하기 쉽지만, 나중에 모달 레이아웃이 달라지거나 항목 종류가 훨씬 많아지면 모델과 모달 사이에 변환 전용 클래스를 한 번 더 넣는 것이 낫다고 판답합니다.

### 결정 2. 전역 `state` 객체 대신 섹션별 `FilterableCatalog` 인스턴스 3개를 구성한 이유
- **비교한 대안**: 1차 코드처럼 하나의 전역 `state = { projectFilter, expFilter, actFilter, ... }` 객체와 섹션별 필터 함수를 계속 늘려 나가는 방식.
- **이점**: Projects, Resume, Activities 세 섹션이 같은 클래스(`FilterableCatalog`)를 재사용하므로 검색·정렬·초기화 로직을 한 번만 작성하고 버그도 한 곳에서 고칠 수 있다. 무엇보다 섹션마다 인스턴스가 분리되어 있어, 프로젝트를 검색해도 대외활동이나 이력 목록에 전혀 영향을 주지 않습니다. DOM 없이 `FilterableCatalog`만 따로 생성해 테스트하기 쉽다.
- **비용과 한계**: 한/영 언어 전환 시 `js/data.js`의 다른 언어 데이터로 카탈로그를 다시 만들어야 하기 때문에, 사용자가 보고 있던 필터·검색 조건이 날아가지 않도록 `getFilterState()`와 `restoreFilterState()`로 조건을 옮겨 담는 코드가 추가로 필요했습니다.

---

## 6. 실제로 어떤 동작을 확인했는가?

브라우저에서 바로 실행할 수 있는 테스트 코드([`tests/oop-tests.js`](./tests/oop-tests.js))와 결과 확인 페이지([`tests/test-runner.html`](./tests/test-runner.html))를 작성해 **15개 사례 전수 통과(15 / 15 PASS)**를 확인했고, 실제 `index.html`에서도 프로젝트 5건·이력 6건·대외활동 9건·스킬 11건이 오류 없이 표시되는 것을 크롬으로 확인했습니다.

| 구분 | 확인 사례 | 입력 / 요청 조건 | 예상 결과 | 실제 확인 결과 | 판정 |
| --- | --- | --- | --- | --- | --- |
| 정상 동작 | 카테고리 필터링 | 프로젝트 3건 등록 후 `setCategory("Game")` | Game 항목 1건(`tetris`) 반환 | 1건 반환 (`tetris`) | PASS |
| 정상 동작 | 키워드 검색 | `setQuery("sfml")` (소문자 입력) | 제목·태그에서 `SFML` 포함 1건 매칭 | 1건 매칭 (`Tetris Game (C++ & SFML)`) | PASS |
| 정상 동작 | 최신순 / 이름순 정렬 | `setSort("latest")` 후 `setSort("title")` | 최신순은 2026 우선, 이름순은 가나다순 | 최신순 1위 `2026` / 이름순 1위 `아이온2 편의 메이커` | PASS |
| 정상 동작 | 언어·테마 전환 및 저장 | `toggleLanguage()`, `toggleTheme()` | `en`/`dark` 전환 및 저장소 일치 | `lang=en, theme=dark` 저장 확인 | PASS |
| 정상 동작 | 스킬 숙련도 계산 | `new SkillItem({ name: "C++", level: 7 })` | `getPercent() === 70`, `"7 / 10"` | `70%` / `"7 / 10"` 반환 | PASS |
| 경계·예외 | 필수 값(제목) 누락 거부 | `ProjectItem({ title: "   ", ... })` | 예외 발생으로 생성 차단 | 차단됨 (`항목 제목은(는) 비어 있을 수 없습니다.`) | PASS |
| 경계·예외 | 중복 ID 및 일반 객체 거부 | 기존 ID(`tetris`) 재등록 및 `{}` 등록 | 예외 발생, 목록 크기(3) 유지 | 중복·타입 모두 차단, 크기 3 유지 | PASS |
| 경계·예외 | 스킬 점수 범위 이탈 거부 | `level = -1`, `11`, `5.5` 입력 | `0~10` 정수 규칙 위반 예외 | 3건 모두 예외로 차단 | PASS |
| 경계·예외 | 활동 기간 역전 거부 | `period: "2025.12.01 ~ 2025.08.01"` | `시작일 ≤ 종료일` 위반 예외 | 차단됨 (`종료일이 시작일보다 빠를 수 없습니다`) | PASS |
| 경계·예외 | 비허용 URL 스킴 거부 | `demoUrl: "javascript:alert(1)"` | 허용 URL 외 차단 | 차단됨 (`라이브 데모 URL 형식이 올바르지 않습니다`) | PASS |
| 경계·예외 | 검색 결과 0건 처리 | `setQuery("존재하지않는키워드XYZ")` | 오류 없이 빈 배열 `[]`, 원본 보존 | 0건 반환, 원본 3건 유지 (화면에 초기화 카드 표시) | PASS |
| 상태 유지 | 잘못된 요청 후 기존 상태 유지 | `"Unknown"` 카테고리·`"jp"` 언어 요청 + 반환 배열 `pop()` | 예외 후 직전 상태(`Web`, `en`)와 원본 3건 유지 | `category=Web`, `lang=en`, 원본 3건 유지 | PASS |
| 상태 유지 | `reset()` 복원 및 섹션 독립성 | `projectCatalog` 조작 후 `activityCatalog` 확인 및 `reset()` | `activityCatalog`은 `All` 유지, `reset()` 후 3건 복원 | 섹션 독립성 및 3건 전체 복원 확인 | PASS |
| 확장·변경 | 새 프로젝트·카테고리 추가 | `"QA"` 카테고리 프로젝트 1건 `add()` | 카테고리 목록·필터 카운트 자동 반영 | `[All, Game, Web, QA]` 자동 확장, 총 4건 | PASS |
| 확장·변경 | 새 타입 모달 확장 & 실데이터 검증 | 임시 `AwardItem` 등 4종 `toModalView()` + 실제 KO/EN 데이터 전체 객체화 | 모달 수정 없이 호환, 실데이터 오류 0건 | 4종 규약 통과 + 실제 KO/EN 객체 62개 검증 완료 | PASS |

### 리팩터링 전후 유지된 기존 동작 확인
- 한/영(KR ↔ EN) 언어 전환 및 `localStorage` 저장 (모달이 열린 채로 언어를 바꿔도 모달 내용이 새 언어로 즉시 갱신됨)
- 라이트 / 다크 마블 테마 전환 및 유지
- 이메일·전화번호 원클릭 복사 및 토스트 알림, 모바일 메뉴 열기/닫기, 스크롤에 따른 상단 메뉴 활성화, 키보드(`Enter`/`Space`/`Escape`) 조작

---

## 7. 기존 구현 기능과 리팩터링 연결 정리

과제에서 제시된 개선 예시 항목들은 상당 부분 1차 포트폴리오 제작 단계에서 이미 구현해 둔 상태였기 때문에, 이번 과제에서는 새 화면을 처음부터 만들기보다 **기존에 구현해 둔 기능들을 객체지향 구조로 정리하고 부족했던 탐색·검증 기능을 확장하는 방향**으로 리팩터링을 진행했습니다. 각 항목별로 1차에서 구현한 내용과 이번 2차에서 개선한 점은 다음과 같습니다.

| 개선 영역 | 1차 포트폴리오에서 이미 구현한 내용 (`32c0593`) | 2차 OOP 리팩터링에서 개선·확장한 내용 (`main`) |
| --- | --- | --- |
| **프로젝트·활동·수상 이력 콘텐츠 관리** | `js/data.js`에 프로젝트·이력(학력/수상)·대외활동·스킬 데이터를 한곳에 모아 관리 | `PortfolioItem` 하위 클래스(`ProjectItem`, `ActivityItem`, `ExperienceItem`)와 `SkillItem`으로 객체화해 필수 값·기간·URL·점수(0~10) 규칙 검증 추가 |
| **여러 섹션·카드의 공통 표시 방식** | Projects·Resume·Activities가 공통 카드 레이아웃, 필터 바, 상세 모달 UI 구조를 공유 | 프로젝트/대외활동으로 나뉘어 있던 모달 함수를 `toModalView()` 다형성 규약으로 통합하고, 이력(Resume) 카드에도 모달 표시 확장 |
| **검색·카테고리 필터·정렬** | 세 섹션별 카테고리 탭 필터와 필터별 항목 수 표시 구현 | 섹션별 독립 `FilterableCatalog` 3개로 재구성하면서 실시간 키워드 검색, 정렬(기본/최신/이름순), 조건 초기화(`reset`), 0건 안내 카드 추가 |
| **테마 및 표시 언어 선택** | 한/영(KR ↔ EN) 다국어 전환, 라이트/다크 마블 테마 전환, `localStorage` 저장 구현 | `AppPreferences` 객체로 허용 값(`ko`/`en`, `light`/`dark`) 외 요청 차단 및 직전 상태 유지, 언어 전환 시 열려 있는 모달·필터 상태 보존 |
| **데이터 기반 페이지 생성 과정** | `index.html`의 뼈대에 `js/data.js`를 읽어 전체 섹션 DOM을 동적으로 생성 | 데이터 검증(Model)·상태 관리(State)·DOM 출력(`PortfolioRenderer`)·이벤트 연결(`PortfolioApp`)을 분리하고, 일부 데이터 오류가 있어도 나머지 유효 항목이 안전하게 표시되도록 보완 |

---

## 8. 참고 자료 및 출처

- **1차 포트폴리오 원본 코드**: 본 저장소 기준 커밋 [`32c0593`](https://github.com/flo3r04/Git_Portfolio_OOP/commit/32c0593) (직접 작성)
- **웹 폰트**: [SUIT Variable](https://github.com/sun-typeface/SUIT) (SIL OFL), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (SIL OFL)
- **JavaScript 문법 및 웹 API 참고**:
  - [모던 JavaScript 튜토리얼 — 클래스(Classes)](https://ko.javascript.info/classes): JavaScript 클래스 문법, 상속, 비공개 프로퍼티(`#`), 정적 메서드 한국어 정리
  - [MDN Web Docs — Object-oriented programming](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects/Object-oriented_programming): JavaScript에서의 클래스, 캡슐화, 상속, 다형성 기본 개념
  - [MDN Web Docs — Classes](https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Classes), [Private properties (`#`)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_properties), [`Window.localStorage`](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage), [`IntersectionObserver`](https://developer.mozilla.org/ko/docs/Web/API/Intersection_Observer_API)
- **객체지향 설계 및 리팩터링 참고 문헌**:
  - 조영호, 《오브젝트: 코드로 이해하는 객체지향 설계》 (위키북스, 2019): 객체의 상태보다 역할·책임·협력을 먼저 정하는 설계 관점 참고
  - [Martin Fowler — *Refactoring: Improving the Design of Existing Code (2nd Edition)*](https://martinfowler.com/books/refactoring.html): JavaScript 예제를 기반으로 기존 동작을 유지하며 객체지향 구조로 개선하는 기법과 테스트의 중요성 정리
  - [Refactoring.Guru — 조건문을 다형성으로 바꾸기 (Replace Conditional with Polymorphism)](https://refactoring.guru/ko/replace-conditional-with-polymorphism): 타입별 분기문 대신 하위 클래스의 `toModalView()` 메서드로 통합할 때 참고
  - [Refactoring.Guru — 컬렉션 캡슐화하기 (Encapsulate Collection)](https://refactoring.guru/ko/encapsulate-collection): `FilterableCatalog`에서 내부 목록(`#items`)을 숨기고 복사본 반환·전용 등록 메서드(`add`)로 보호하는 구조 참고
  - [Refactoring.Guru — 클래스 추출하기 (Extract Class)](https://refactoring.guru/ko/extract-class): 단일 `js/main.js`에 몰려 있던 역할을 모델·상태·모달·렌더러 클래스로 분리할 때 참고
- **웹 접근성 및 보안 구현 참고**:
  - [W3C WAI-ARIA APG — Dialog (Modal) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialogmodal/): `DetailModalController`의 `role="dialog"`, `aria-modal`, `Escape` 닫기 및 키보드 포커스 처리 참고
  - [OWASP — Cross-Site Scripting (XSS) Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html): `PortfolioRenderer.escapeHtml()` HTML 이스케이프 및 `ProjectItem`의 `javascript:` URL 스킴 차단 구현 참고
- **기능 구현 참고 오픈소스 프로젝트** *(외부 라이브러리를 직접 불러오지 않고 순수 JavaScript로 직접 구현할 때 구조·동작 참고용)*:
  - [tastejs/todomvc (Vanilla ES6)](https://github.com/tastejs/todomvc): 프레임워크 없이 순수 JavaScript 클래스로 모델·뷰·컨트롤러 책임 분리 및 `localStorage` 상태 관리를 구성하는 대표 오픈소스 예제
  - [javve/list.js](https://github.com/javve/list.js): 의존성 없는 JavaScript로 목록 검색·정렬·필터를 객체 단위로 처리하는 오픈소스 (`FilterableCatalog` 설계 참고)
  - [ghosh/micromodal](https://github.com/ghosh/micromodal): 순수 JavaScript로 ARIA 속성·`Escape` 닫기·포커스 이동을 갖춘 접근성 모달을 구현한 오픈소스 (`DetailModalController` 구현 참고)
  - [qunitjs/qunit](https://github.com/qunitjs/qunit): 별도 빌드 도구 없이 HTML 페이지에서 브라우저 단위 테스트를 실행하고 결과를 표시하는 오픈소스 (`tests/test-runner.html` 검증 페이지 구성 참고)
- **README 구조 및 작성 가이드**:
  - [GitHub Docs — README 정보 (About READMEs)](https://docs.github.com/ko/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes): README의 목적, 기본 구성 항목, 저장소 표시 방식
  - [GitHub Docs — 기본 쓰기 및 서식 구문](https://docs.github.com/ko/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax): 제목, 표, 코드 블록, 목록, 링크 등 GitHub Markdown 상세 기능
  - [GitHub Docs — 다이어그램 만들기 (Mermaid)](https://docs.github.com/ko/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams): README 본문에 Mermaid 흐름도·구조도를 삽입하는 방법
  - [Make a README](https://www.makeareadme.com/): 프로젝트 README 기본 구조와 섹션별 작성 템플릿 가이드
