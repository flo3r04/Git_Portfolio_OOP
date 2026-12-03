(function (global) {
  "use strict";

  const { PortfolioItem } = global.PortfolioOOP;

  /**
   * 이력·학력·수상 도메인 객체.
   * PortfolioItem의 toModalView() 규약을 구현함으로써
   * DetailModalController 수정 없이(OCP) 이력 카드도 상세 모달로 확장 표시됩니다.
   */
  class ExperienceItem extends PortfolioItem {
    #org;
    #points;
    #dateRange;

    constructor(raw, fallbackIndex = 0) {
      const derivedId =
        raw?.id || `exp-${String(raw?.type || "item").toLowerCase().replace(/\s+/g, "-")}-${fallbackIndex}`;

      super({
        id: derivedId,
        title: raw?.title,
        category: raw?.type || raw?.category,
        period: raw?.period,
        summary: raw?.desc || raw?.summary,
      });

      this.#dateRange = PortfolioItem.parseAndValidatePeriod(raw?.period);
      this.#org = PortfolioItem.requireNonEmpty(raw?.org, "소속/기관");
      this.#points = Array.isArray(raw?.points)
        ? raw.points.map((p) => String(p).trim()).filter(Boolean)
        : [];
    }

    get type() {
      return this.category;
    }
    get org() {
      return this.#org;
    }
    get desc() {
      return this.summary;
    }
    get points() {
      return [...this.#points];
    }

    getSortKey() {
      return this.#dateRange.endTimestamp || this.#dateRange.startTimestamp;
    }

    getSearchableText() {
      return [super.getSearchableText(), this.#org, this.#points.join(" ")].join(" ");
    }

    toModalView(labels) {
      return {
        meta: `${this.category} · ${this.period}`,
        title: this.title,
        summary: `${this.#org}\n${this.summary}`,
        tags: [this.category, this.period].filter(Boolean),
        sections: [
          {
            heading: labels.experiencePoints || labels.highlights,
            type: "list",
            items: [...this.#points],
          },
        ],
        actions: [],
      };
    }
  }

  global.PortfolioOOP.ExperienceItem = ExperienceItem;
})(window);
