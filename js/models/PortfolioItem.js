(function (global) {
  "use strict";

  /**
   * 포트폴리오 내 탐색·상세 조회 가능한 모든 항목의 공통 기반 클래스.
   * 상태(기본 메타데이터)와 동작(검색 매칭, 정렬 기준 추출, 모달 뷰 모델 규약)을 함께 책임집니다.
   */
  class PortfolioItem {
    #id;
    #title;
    #category;
    #period;
    #summary;

    constructor({ id, title, category, period = "", summary = "" }) {
      const cleanId = PortfolioItem.requireNonEmpty(id, "항목 ID");
      const cleanTitle = PortfolioItem.requireNonEmpty(title, "항목 제목");
      const cleanCategory = PortfolioItem.requireNonEmpty(category, "카테고리");

      this.#id = cleanId;
      this.#title = cleanTitle;
      this.#category = cleanCategory;
      this.#period = String(period || "").trim();
      this.#summary = String(summary || "").trim();
    }

    static requireNonEmpty(value, fieldName) {
      if (typeof value !== "string" || value.trim().length === 0) {
        throw new Error(`${fieldName}은(는) 비어 있을 수 없습니다.`);
      }
      return value.trim();
    }

    /**
     * 기간 문자열에서 YYYY.MM.DD 또는 YYYY.MM 또는 YYYY 형식의 날짜들을 추출해
     * 시작일 ≤ 종료일 규칙을 검증합니다.
     */
    static parseAndValidatePeriod(periodText) {
      const text = String(periodText || "").trim();
      const matches = [...text.matchAll(/(\d{4})(?:\.(\d{1,2}))?(?:\.(\d{1,2}))?/g)];
      if (matches.length === 0) {
        return { startTimestamp: 0, endTimestamp: 0 };
      }

      const toTimestamp = (m) => {
        const year = Number(m[1]);
        const month = m[2] ? Number(m[2]) : 1;
        const day = m[3] ? Number(m[3]) : 1;
        if (month < 1 || month > 12 || day < 1 || day > 31) {
          throw new Error(`유효하지 않은 날짜 형식입니다: ${m[0]}`);
        }
        return Date.UTC(year, month - 1, day);
      };

      const startTimestamp = toTimestamp(matches[0]);
      const endTimestamp = matches.length >= 2 ? toTimestamp(matches[1]) : startTimestamp;

      if (matches.length >= 2 && endTimestamp < startTimestamp) {
        throw new Error(`종료일이 시작일보다 빠를 수 없습니다: ${text}`);
      }

      return { startTimestamp, endTimestamp };
    }

    get id() {
      return this.#id;
    }

    get title() {
      return this.#title;
    }

    get category() {
      return this.#category;
    }

    get period() {
      return this.#period;
    }

    get summary() {
      return this.#summary;
    }

    /**
     * 서브클래스에서 추가 검색 필드를 덧붙여 오버라이드할 수 있습니다.
     */
    getSearchableText() {
      return [this.#title, this.#category, this.#period, this.#summary].join(" ");
    }

    /**
     * 키워드 검색 일치 여부를 항목 객체 스스로 판단합니다.
     */
    matchesKeyword(query) {
      const normalized = String(query || "").trim().toLowerCase();
      if (!normalized) return true;
      return this.getSearchableText().toLowerCase().includes(normalized);
    }

    /**
     * 최신순 정렬에 사용할 숫자 키를 반환합니다.
     */
    getSortKey() {
      const { endTimestamp, startTimestamp } = PortfolioItem.parseAndValidatePeriod(this.#period);
      return Math.max(endTimestamp, startTimestamp);
    }

    /**
     * 다형성 모달 규약: DetailModalController가 타입 분기 없이 호출하는 공통 인터페이스입니다.
     */
    toModalView() {
      return {
        meta: `${this.#category} · ${this.#period}`,
        title: this.#title,
        summary: this.#summary,
        tags: [this.#category, this.#period].filter(Boolean),
        sections: [],
        actions: [],
      };
    }
  }

  global.PortfolioOOP = global.PortfolioOOP || {};
  global.PortfolioOOP.PortfolioItem = PortfolioItem;
})(window);
