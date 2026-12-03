(function (global) {
  "use strict";

  const { PortfolioItem } = global.PortfolioOOP;

  /**
   * 프로젝트 도메인 객체.
   * URL 형식 검증 규칙을 유지하고, 프로젝트 전용 상세 모달 데이터(toModalView)를 생성합니다.
   */
  class ProjectItem extends PortfolioItem {
    #index;
    #featured;
    #keyPoint;
    #tags;
    #role;
    #highlights;
    #feedback;
    #githubUrl;
    #slidesUrl;
    #demoUrl;
    #notionUrl;

    constructor(raw) {
      super({
        id: raw?.id,
        title: raw?.title,
        category: raw?.category,
        period: raw?.period,
        summary: raw?.summary,
      });

      this.#index = String(raw.index || "00").trim();
      this.#featured = Boolean(raw.featured);
      this.#keyPoint = String(raw.keyPoint || "").trim();
      this.#role = PortfolioItem.requireNonEmpty(raw.role, "프로젝트 역할");
      this.#tags = Array.isArray(raw.tags)
        ? raw.tags.map((t) => String(t).trim()).filter(Boolean)
        : [];
      this.#highlights = Array.isArray(raw.highlights)
        ? raw.highlights.map((h) => String(h).trim()).filter(Boolean)
        : [];
      this.#feedback = Array.isArray(raw.feedback)
        ? raw.feedback.map((f) => String(f).trim()).filter(Boolean)
        : [];

      this.#githubUrl = ProjectItem.validateOptionalUrl(raw.githubUrl, "GitHub URL");
      this.#slidesUrl = ProjectItem.validateOptionalUrl(raw.slidesUrl, "발표 자료 URL");
      this.#demoUrl = ProjectItem.validateOptionalUrl(raw.demoUrl, "라이브 데모 URL");
      this.#notionUrl = ProjectItem.validateOptionalUrl(raw.notionUrl, "노션 URL");
    }

    static validateOptionalUrl(url, fieldName) {
      const clean = String(url || "").trim();
      if (!clean) return "";
      const isValid =
        clean.startsWith("https://") ||
        clean.startsWith("http://") ||
        clean.startsWith("./");
      if (!isValid) {
        throw new Error(`${fieldName} 형식이 올바르지 않습니다: ${clean}`);
      }
      return clean;
    }

    get index() {
      return this.#index;
    }
    get featured() {
      return this.#featured;
    }
    get keyPoint() {
      return this.#keyPoint;
    }
    get tags() {
      return [...this.#tags];
    }
    get role() {
      return this.#role;
    }
    get highlights() {
      return [...this.#highlights];
    }
    get feedback() {
      return [...this.#feedback];
    }
    get githubUrl() {
      return this.#githubUrl;
    }
    get slidesUrl() {
      return this.#slidesUrl;
    }
    get demoUrl() {
      return this.#demoUrl;
    }
    get notionUrl() {
      return this.#notionUrl;
    }

    getSearchableText() {
      return [
        super.getSearchableText(),
        this.#keyPoint,
        this.#role,
        this.#tags.join(" "),
        this.#highlights.join(" "),
      ].join(" ");
    }

    toModalView(labels) {
      const sections = [
        { heading: labels.role, type: "paragraph", content: this.#role },
        { heading: labels.highlights, type: "list", items: [...this.#highlights] },
      ];

      if (this.#feedback.length > 0) {
        sections.push({
          heading: labels.feedback,
          type: "list",
          items: [...this.#feedback],
        });
      }

      const actions = [];
      if (this.#githubUrl) {
        actions.push({ label: labels.github, url: this.#githubUrl, variant: "primary" });
      }
      if (this.#slidesUrl) {
        actions.push({ label: labels.slides, url: this.#slidesUrl, variant: "outline" });
      }
      if (this.#demoUrl) {
        actions.push({ label: labels.demo, url: this.#demoUrl, variant: "outline" });
      }
      if (this.#notionUrl) {
        actions.push({ label: labels.notion, url: this.#notionUrl, variant: "ghost" });
      }

      return {
        meta: `${this.#index} · ${this.category} · ${this.period}`,
        title: this.title,
        summary: this.summary,
        tags: [...this.#tags],
        sections,
        actions,
      };
    }
  }

  global.PortfolioOOP.ProjectItem = ProjectItem;
})(window);
