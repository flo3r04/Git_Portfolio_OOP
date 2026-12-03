# 객체지향 포트폴리오 개선 프로젝트 (Git_Portfolio_OOP)

- **작성자**: 송수빈 (`flo3r04`) · 한국외국어대학교 컴퓨터공학부 (202303677)
- **과목**: 객체지향프로그래밍 (이준현 교수님)
- **개선 방식**: 페이지 동작 개선 방식 (JavaScript 객체지향 설계 · GitHub Pages 게시)
- **디자인 테마**: White Carrara (Light) & Pastel Charcoal Marble (Dark)

---

## 1. 실행 방법 및 개선 전·후 비교

### 실행 방법
1. **GitHub Pages 웹 실행**: [https://flo3r04.github.io/Git_Portfolio_OOP/](https://flo3r04.github.io/Git_Portfolio_OOP/)
2. **자동 검증 테스트 실행 (브라우저)**: [https://flo3r04.github.io/Git_Portfolio_OOP/tests/test-runner.html](https://flo3r04.github.io/Git_Portfolio_OOP/tests/test-runner.html) (포트폴리오 하단 푸터의 `OOP 검증 테스트 ↗` 링크에서도 바로 이동 가능)
3. **로컬 실행**: 저장소를 내려받은 뒤 `index.html` 또는 `tests/test-runner.html`을 브라우저로 직접 열면 별도 빌드·서버 없이 실행됩니다(`file://` 환경 CORS 오류 방지를 위해 클래식 스크립트 네임스페이스 `window.PortfolioOOP` 구성).

### 개선 전·후 비교
- **개선 전 원본 기준 커밋 (1차 포트폴리오)**: [`32c0593`](https://github.com/flo3r04/Git_Portfolio_OOP/commit/32c0593) — 단일 절차지향 파일 `js/main.js` (약 550줄)
- **개선 전·후 전체 Diff 비교**: [Compare `32c0593...main`](https://github.com/flo3r04/Git_Portfolio_OOP/compare/32c0593...main)

| 구분 | 개선 전 (`32c0593`, `js/main.js`) | 개선 후 (`main`, OOP 모듈 10개 + 자동 검증) |
| --- | --- | --- |
| 코드 구조 | 단일 IIFE 안에 상태·필터·모달·DOM 렌더링 혼재 | `models/`(5파일·6클래스) · `state/`(2) · `views/`(2) · `PortfolioApp`(1) 역할 분리 |
| 데이터 검증 | 원시 객체(`PORTFOLIO_DATA`)를 검증 없이 바로 렌더링 | 생성자에서 필수 값, 기간(`시작 ≤ 종료`), URL 스킴, 숙련도(`0~10` 정수) 강제 |
| 상태 관리 | 전역 `state` 객체 1개에 모든 섹션 필터·언어·테마 혼재 | 섹션별 독립 `FilterableCatalog` 인스턴스 3개 + `AppPreferences` 객체 |
| 모달 처리 | `openProjectModal()` / `openActivityModal()` 중복 구현 | `toModalView()` 다형성 규약으로 `DetailModalController` 단일화 (이력 카드 모달 확장 포함) |
| 탐색 기능 | 카테고리 탭 필터만 제공 | 섹션별 키워드 검색 · 정렬(기본순/최신순/이름순) · 조건 초기화(`reset`) · 0건 안내 UI 추가 |
| 검증 체계 | 수동 브라우저 확인만 가능 | DOM 독립 자동 테스트 스위트(`tests/oop-tests.js`, 15건 전수 검증) 추가 |

---

## 2. 리팩터링된 프로젝트 구조

```text
Git_Portfolio_OOP/
├── index.html                        # 포트폴리오 메인 페이지 (검색·정렬·초기화 UI 및 OOP 스크립트 로드)
├── css/
│   └── style.css                     # 라이트/다크 마블 테마, 탐색 컨트롤, 빈 상태 카드, 모바일 반응형 스타일
├── assets/                           # 프로필 이미지, 마블 텍스처, OG 커버
├── js/
│   ├── data.js                       # 한/영 포트폴리오 원시 데이터 (프로젝트·이력·대외활동·스킬·UI 문구)
│   ├── models/                       # 도메인 모델 계층 (상태 + 동작 + 불변식 검증)
│   │   ├── PortfolioItem.js          # 공통 기반 클래스 (필수 값·기간 검증, 검색·정렬·toModalView 규약)
│   │   ├── ProjectItem.js            # 프로젝트 모델 (필수 역할·허용 URL 스킴 검증, 프로젝트 모달 변환)
│   │   ├── ActivityItem.js           # 대외활동 모델 (시작일 ≤ 종료일 검증, 대외활동 모달 변환)
│   │   ├── ExperienceItem.js         # 이력·학력·수상 모델 (toModalView 구현으로 이력 상세 모달 확장)
│   │   └── SkillItem.js              # SkillItem(0~10 정수 불변식, 백분율/라벨) & SkillCategoryGroup
│   ├── state/                        # 상태 관리 계층 (규칙 보호 및 독립성 유지)
│   │   ├── FilterableCatalog.js      # 섹션별 독립 필터·검색·정렬·초기화·방어적 복사 관리
│   │   └── AppPreferences.js         # 언어(ko/en)·테마(light/dark) 검증 및 localStorage 동기화
│   ├── views/                        # 뷰·컨트롤러 계층
│   │   ├── DetailModalController.js  # 타입 분기 없이 toModalView()만 호출하는 다형성 모달 컨트롤러
│   │   └── PortfolioRenderer.js      # 순수 DOM 렌더링, HTML 이스케이프, 0건 Empty State 렌더링
│   └── PortfolioApp.js               # 애플리케이션 조율기 (모델 생성, 이벤트 연결, 언어 전환 상태 복원)
└── tests/
    ├── oop-tests.js                  # 정상·경계/예외·상태 유지·확장(OCP) 15개 자동 검증 케이스
    └── test-runner.html              # 브라우저 실행용 검증 리포트 페이지
```

---

## 3. 개선 대상 선정 및 이유

1차 포트폴리오(`js/main.js`)는 기본 화면 동작은 갖추고 있었으나, **확장과 유지보수 관점에서 네 가지 구조적 한계**가 있었습니다.
1. **상태와 규칙의 보호 부재**: 전역 `state` 객체를 함수들이 직접 수정하고, `PORTFOLIO_DATA`에 잘못된 값(빈 제목, 역전된 날짜, `javascript:` URL, 범위 이탈 숙련도)이 들어가도 걸러내지 못했습니다.
2. **타입별 중복 로직**: 프로젝트 모달(`openProjectModal`)과 대외활동 모달(`openActivityModal`)이 거의 같은 DOM 조작 코드를 중복 작성했고, 이력(`Experience`) 카드에 상세 모달을 붙이려면 또 다른 모달 함수를 추가해야 했습니다.
3. **섹션 간 탐색 기능 확장 어려움**: 프로젝트·이력·대외활동 세 섹션에 키워드 검색, 정렬, 필터 초기화를 일관되게 추가하려면 절차형 코드가 세 배로 복제되는 문제가 있었습니다.
4. **동작 검증 불가**: DOM에 강하게 결합되어 있어 핵심 필터·정렬·불변식 규칙만 독립적으로 자동 검증하기 어려웠습니다.

이에 따라 **콘텐츠 도메인 모델링, 섹션별 독립 탐색 상태 관리, 다형성 상세 모달, 환경 설정 관리**를 객체지향 구조로 재설계하고, 세 섹션 공통의 검색·정렬·초기화 및 이력 상세 모달 기능을 추가했습니다.

---

## 4. 객체 책임 설계 및 협력 구조

### 주요 객체와 책임

| 계층 | 클래스 | 관리하는 상태 (Private `#`) | 수행하는 동작 및 유지 규칙 |
| --- | --- | --- | --- |
| **도메인 모델** | `PortfolioItem` | `#id`, `#title`, `#category`, `#period`, `#summary` | 필수 필드 검증, `parseAndValidatePeriod()`(`시작일 ≤ 종료일`), `matchesKeyword()`, `getSortKey()`, `toModalView()` 기본 규약 |
| **도메인 모델** | `ProjectItem` *(extends)* | `#role`, `#tags`, `#highlights`, `#feedback`, URL 4종 | 필수 역할 검증, 허용 URL 스킴(`https://`, `http://`, `./`) 강제, 프로젝트용 `toModalView()` 오버라이드 |
| **도메인 모델** | `ActivityItem` *(extends)* | `#org`, `#tasks`, `#review`, `#dateRange` | 활동 기간 `시작일 ≤ 종료일` 검증, 대외활동용 `toModalView()` 오버라이드 |
| **도메인 모델** | `ExperienceItem` *(extends)* | `#org`, `#points`, `#dateRange` | 학력·수상·활동 기간 검증, `toModalView()` 구현으로 모달 컨트롤러 수정 없이 상세 조회 확장 |
| **도메인 모델** | `SkillItem` / `SkillCategoryGroup` | `#name`, `#level`, `#note` / `#category`, `#items` | 숙련도 `0~10` 정수 불변식 강제, `getPercent()`, `getScoreLabel()` 계산 |
| **상태 관리** | `FilterableCatalog` | `#items`, `#idIndex`, `#category`, `#query`, `#sortBy` | `PortfolioItem` 타입·중복 ID 차단, 방어적 복사, 잘못된 카테고리/정렬 거부 후 직전 상태 유지, `reset()` 원본 복원 |
| **상태 관리** | `AppPreferences` | `#lang`, `#theme`, `#storage` | 허용 값(`ko`/`en`, `light`/`dark`) 외 요청 거부 및 직전 상태 유지, 스토리지 동기화 |
| **뷰·컨트롤러** | `DetailModalController` | `#modalEl`, `#activeContext` | 타입 분기 없이 `item.toModalView(labels)`만 호출하여 모달 표시·닫기(Escape/배경 클릭) |
| **뷰·컨트롤러** | `PortfolioRenderer` | *(무상태 뷰)* | HTML 이스케이프(`escapeHtml`), 카드·필터 탭·컨트롤·0건 Empty State 렌더링 전담 |
| **조율기** | `PortfolioApp` | `#catalogs`(3개), `#skillGroups`, `#preferences`, `#renderer`, `#modal` | 원시 데이터 → 도메인 객체 생성, 섹션별 이벤트 연결, 언어 전환 시 탐색 상태 스냅샷 복원 |

### 클래스 구조 및 기능 실행 협력 흐름

```mermaid
classDiagram
    class PortfolioItem {
        -id
        -title
        -category
        -period
        +matchesKeyword(query)
        +getSortKey()
        +toModalView(labels)
    }
    class ProjectItem {
        -role
        -tags
        -demoUrl
        +toModalView(labels)
    }
    class ActivityItem {
        -org
        -tasks
        -review
        +toModalView(labels)
    }
    class ExperienceItem {
        -org
        -points
        +toModalView(labels)
    }
    class SkillCategoryGroup {
        -category
        -items
    }
    class SkillItem {
        -name
        -level
        +getPercent()
        +getScoreLabel()
    }
    class FilterableCatalog {
        -items
        -category
        -query
        -sortBy
        +add(item)
        +setCategory(cat)
        +setQuery(q)
        +setSort(sort)
        +reset()
        +getFilteredItems()
    }
    class AppPreferences {
        -lang
        -theme
        +toggleLanguage()
        +toggleTheme()
    }
    class DetailModalController {
        +open(item, labels)
        +close()
    }
    class PortfolioRenderer {
        +renderProjects()
        +renderExperience()
        +renderActivities()
        +renderSkills()
    }
    class PortfolioApp {
        -catalogs
        -skillGroups
        -preferences
        -renderer
        -modal
        +renderAll()
    }

    PortfolioItem <|-- ProjectItem
    PortfolioItem <|-- ActivityItem
    PortfolioItem <|-- ExperienceItem
    SkillCategoryGroup o-- SkillItem
    FilterableCatalog o-- PortfolioItem : manages
    PortfolioApp *-- FilterableCatalog : 3 independent instances
    PortfolioApp *-- SkillCategoryGroup
    PortfolioApp *-- AppPreferences
    PortfolioApp *-- DetailModalController
    PortfolioApp *-- PortfolioRenderer
    DetailModalController ..> PortfolioItem : calls toModalView
```

**주요 협력 흐름 예시 (사용자 검색·정렬 및 카드 상세 조회)**:
```mermaid
flowchart LR
    U["사용자 입력 (검색/정렬/카드 클릭)"] --> App["PortfolioApp"]
    App -->|"setQuery / setSort"| Cat["FilterableCatalog (해당 섹션 전용)"]
    Cat -->|"matchesKeyword / getSortKey"| Item["PortfolioItem 서브클래스"]
    App -->|"getFilteredItems()"| Cat
    App -->|"renderProjects / renderExperience"| Ren["PortfolioRenderer"]
    App -->|"findById -> open(item)"| Mod["DetailModalController"]
    Mod -->|"toModalView(labels)"| Item
```

---

## 5. 적용한 객체지향 개념과 핵심 설계 결정

### 적용한 개념과 선택 이유
- **캡슐화 및 비공개 필드(`#`)**: 모든 모델과 상태 객체의 내부 필드를 `#`으로 숨기고 메서드로만 변경을 허용해, 외부에서 잘못된 값(빈 제목, 중복 ID, 허용되지 않은 언어 코드 등)을 직접 대입할 수 없도록 막았습니다.
- **상속과 다형성**: 공통 메타데이터·검색·정렬 규칙은 `PortfolioItem`에 모으고, 타입별로 달라지는 검색 대상(`getSearchableText`)과 모달 뷰 변환(`toModalView`)은 서브클래스가 오버라이드하도록 설계했습니다.
- **컴포지션과 방어적 복사**: `PortfolioApp`이 기능별 객체(`FilterableCatalog`, `AppPreferences`, `DetailModalController`, `PortfolioRenderer`)를 조합하여 협력하고, `getAllItems()`와 `getFilteredItems()`는 항상 새 배열을 반환해 원본 목록이 훼손되지 않도록 보호합니다.

### 중요한 설계 결정 2가지와 대안 비교

1. **결정 1: `if/else` 타입 분기 대신 다형성 `toModalView()` 채택**
   - **대안**: `DetailModalController.open(item)` 내부에서 `if (item.type === "project") ... else if (item.type === "activity") ...`로 분기하는 방식.
   - **이점**: 새로운 카드 타입(`ExperienceItem` 또는 추후 `AwardItem`)을 추가할 때 모달 컨트롤러 코드를 전혀 건드리지 않아도 됩니다(개방-폐쇄 원칙, OCP). 실제로 기존에는 모달이 없던 이력 카드도 `ExperienceItem.toModalView()` 구현만으로 즉시 상세 모달이 연동되었습니다.
   - **비용·한계**: 각 도메인 모델이 화면 표시용 구조(`meta`, `sections`, `actions`)를 어느 정도 알아야 합니다. 항목 종류가 매우 많아지면 별도의 `ModalViewMapper` 계층으로 한 번 더 분리할 여지가 있습니다.

2. **결정 2: 단일 전역 `state` 대신 섹션별 독립 `FilterableCatalog` 인스턴스 3개 운용**
   - **대안**: 기존처럼 하나의 전역 `state = { projectFilter, expFilter, actFilter, projectQuery, ... }` 객체와 섹션별 함수를 유지하는 방식.
   - **이점**: Projects·Resume·Activities 세 섹션이 동일한 필터·검색·정렬·초기화 규칙을 코드 중복 없이 공유하면서도, 한 섹션의 검색/필터 상태가 다른 섹션에 절대 간섭하지 않습니다. 또한 DOM 없이도 `new FilterableCatalog(...)`만으로 단위 테스트가 가능합니다.
   - **비용·한계**: 언어 전환(KO ↔ EN) 시 각 카탈로그를 새 언어 데이터로 재구성하면서 기존 필터 조건을 보존하기 위해 `getFilterState()` / `restoreFilterState()` 스냅샷 절차가 추가로 필요했습니다.

---

## 6. 동작 확인 및 검증 근거

브라우저에서 직접 실행 가능한 자동 검증 페이지([`tests/test-runner.html`](./tests/test-runner.html), [`tests/oop-tests.js`](./tests/oop-tests.js))를 구성하여 **15개 시나리오 전수 통과(15 / 15 PASS)** 및 `index.html` 실제 렌더링(프로젝트 5건, 이력 6건, 대외활동 9건, 스킬 11건)을 Microsoft Edge 브라우저 엔진에서 확인했습니다.

| 분류 | 검증 항목 | 입력 / 요청 조건 | 예상 결과 | 실제 실행 결과 | 판정 |
| --- | --- | --- | --- | --- | --- |
| 정상 동작 | 카테고리 필터링 | 3개 프로젝트 등록 후 `setCategory("Game")` | Game 항목 1건(`tetris`) 반환 | 1건 반환 (`tetris`) | PASS |
| 정상 동작 | 키워드 검색 | `setQuery("sfml")` (대소문자 무관) | `SFML` 포함 항목 1건 매칭 | 1건 매칭 (`Tetris Game (C++ & SFML)`) | PASS |
| 정상 동작 | 최신순 / 이름순 정렬 | `setSort("latest")` 후 `setSort("title")` | 최신순 2026 우선, 이름순 가나다순 | 최신순 1위 `2026` / 이름순 1위 `아이온2 편의 메이커` | PASS |
| 정상 동작 | 언어·테마 전환 및 저장 | `toggleLanguage()`, `toggleTheme()` | `en`/`dark` 전환 및 저장소 동기화 | `lang=en, theme=dark` (저장소 일치) | PASS |
| 정상 동작 | 스킬 숙련도 계산 | `new SkillItem({ name: "C++", level: 7 })` | `getPercent() === 70`, `"7 / 10"` | `70%` / `"7 / 10"` | PASS |
| 경계·예외 | 빈 제목 생성 거부 | `ProjectItem({ title: "   ", ... })` | 예외 발생으로 생성 차단 | 차단됨 (`항목 제목은(는) 비어 있을 수 없습니다.`) | PASS |
| 경계·예외 | 중복 ID·비도메인 객체 차단 | 동일 ID 재등록 및 `{}` 등록 시도 | 예외 발생, 목록 크기(3) 유지 | 중복·타입 모두 차단, 크기 3 유지 | PASS |
| 경계·예외 | 스킬 범위 이탈 거부 | `level = -1, 11, 5.5` | `0~10` 정수 불변식 위반 예외 | 3건 모두 예외로 차단 | PASS |
| 경계·예외 | 기간 역전 거부 | `ActivityItem({ period: "2025.12.01 ~ 2025.08.01" })` | `시작일 ≤ 종료일` 위반 예외 | 차단됨 (`종료일이 시작일보다 빠를 수 없습니다`) | PASS |
| 경계·예외 | 비허용 URL 스킴 거부 | `ProjectItem({ demoUrl: "javascript:alert(1)" })` | 허용 스킴 외 URL 차단 | 차단됨 (`라이브 데모 URL 형식이 올바르지 않습니다`) | PASS |
| 경계·예외 | 검색 결과 0건 처리 | `setQuery("존재하지않는키워드XYZ")` | 빈 배열 `[]` 반환, 원본 보존 | 결과 0건, 원본 3건 보존 (UI에 초기화 안내 카드 표시) | PASS |
| 상태 유지 | 잘못된 요청 후 직전 상태 유지 | `"Unknown"` 카테고리·`"jp"` 언어 요청 + 복사본 `pop()` | 예외 후 `category="Web"`, `lang="en"`, 원본 3건 유지 | `category=Web, lang=en`, 원본 `size=3` 유지 | PASS |
| 상태 유지 | `reset()` 복원 및 섹션 독립성 | `projectCatalog` 조작 후 `activityCatalog` 확인 및 `reset()` | `activityCatalog` 영향 없음, `reset()` 후 3건 복원 | 독립성 확인 + `reset()` 후 3건 전체 복원 | PASS |
| 확장·변경 | 새 프로젝트·카테고리 추가 | 신규 카테고리 `"QA"` 항목 `catalog.add()` | 카테고리 목록·필터 카운트 자동 확장 | `[All, Game, Web, QA]` 자동 확장, 총 4건 | PASS |
| 확장·변경 | 다형성 모달(OCP) & 실데이터 검증 | 4종 서브클래스(`AwardItem` 포함) `toModalView()` + 실제 KO/EN 데이터 전수 객체화 | 컨트롤러 수정 없이 호환, 오류 0건 | 4종 규약 통과 + 실제 KO/EN 도메인 객체 62개 검증 완료 | PASS |

### 기존 기능 유지 및 신규 기능 점검
- **기존 기능 유지**: KO / EN 다국어 전환 및 `localStorage` 유지(모달이 열린 상태에서 언어 전환 시 모달 내용도 즉시 갱신), 라이트 / 다크 마블 테마 전환, 이메일·전화번호 원클릭 복사 및 토스트 알림, 모바일 내비게이션 드로어, 스크롤 활성 섹션 표시, 키보드(`Enter`/`Space`/`Escape`) 접근성
- **신규 추가 기능**: Projects·Resume·Activities 섹션별 독립 키워드 검색·정렬(`기본순`/`최신순`/`이름순`)·초기화(`reset`)·0건 Empty State 안내 카드, 이력(`Resume`) 카드 상세 모달 확장, 브라우저 자동 검증 페이지(`tests/test-runner.html`)

---

## 7. 콘텐츠 확장 및 GitHub Pages 배포 방법

- **콘텐츠 추가·수정**: `js/data.js`의 `projects`, `experience`, `activities`, `skills` 배열에 항목을 추가하면 `PortfolioApp`이 자동으로 해당 도메인 객체(`ProjectItem`, `ExperienceItem`, `ActivityItem`, `SkillItem`)로 검증·생성하여 필터 카운트·검색·정렬·상세 모달에 즉시 반영합니다. 규칙에 어긋나는 항목이 있더라도 전체 앱을 중단시키지 않고 콘솔 경고 후 유효 항목만 안전하게 표시합니다.
- **GitHub Pages 배포**: 저장소(`flo3r04/Git_Portfolio_OOP`) **Settings → Pages → Build and deployment**에서 `Source: Deploy from a branch`, `Branch: main / (root)` 선택 후 저장하면 1~2분 내 게시됩니다.

---

## 8. 참고 자료 및 출처

- **기존 1차 포트폴리오 원본**: 본 저장소 기준 커밋 [`32c0593`](https://github.com/flo3r04/Git_Portfolio_OOP/commit/32c0593) (직접 제작)
- **웹 폰트**: [SUIT Variable](https://github.com/sun-typeface/SUIT) (SIL OFL), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (SIL OFL)
- **표준 명세 참고**: MDN Web Docs — JavaScript Classes, Private properties (`#`), `IntersectionObserver`
