(function (global) {
  "use strict";

  const { PortfolioItem } = global.PortfolioOOP;

  /**
   * 대외활동 도메인 객체.
   * 활동 기간의 시작일 ≤ 종료일 규칙을 생성 시점에 강제하고,
   * 대외활동 전용 상세 모달 데이터(toModalView)를 제공합니다.
   */
  class ActivityItem extends PortfolioItem {
    #org;
    #tasks;
    #review;
    #notionUrl;
    #dateRange;

    constructor(raw) {
      super({
        id: raw?.id,
        title: raw?.title,
        category: raw?.category,
        period: raw?.period,
        summary: raw?.summary,
      });

      this.#dateRange = PortfolioItem.parseAndValidatePeriod(raw?.period);
      this.#org = PortfolioItem.requireNonEmpty(raw?.org, "활동 기관");
      this.#tasks = Array.isArray(raw?.tasks)
        ? raw.tasks.map((t) => String(t).trim()).filter(Boolean)
        : [];
      this.#review = String(raw?.review || "").trim();
      this.#notionUrl = String(raw?.notionUrl || "").trim();
    }

    get org() {
      return this.#org;
    }
    get tasks() {
      return [...this.#tasks];
    }
    get review() {
      return this.#review;
    }
    get notionUrl() {
      return this.#notionUrl;
    }

    getSortKey() {
      return this.#dateRange.endTimestamp || this.#dateRange.startTimestamp;
    }

    getSearchableText() {
      return [
        super.getSearchableText(),
        this.#org,
        this.#tasks.join(" "),
        this.#review,
      ].join(" ");
    }

    toModalView(labels) {
      const sections = [
        { heading: labels.activityTasks, type: "list", items: [...this.#tasks] },
      ];
      if (this.#review) {
        sections.push({
          heading: labels.activityReview,
          type: "paragraph",
          content: this.#review,
        });
      }

      const actions = this.#notionUrl
        ? [{ label: labels.notion, url: this.#notionUrl, variant: "primary" }]
        : [];

      return {
        meta: `${this.category} · ${this.period}`,
        title: this.title,
        summary: `${this.#org} — ${this.summary}`,
        tags: [this.category, this.period].filter(Boolean),
        sections,
        actions,
      };
    }
  }

  global.PortfolioOOP.ActivityItem = ActivityItem;
})(window);
