(function (global) {
  "use strict";

  /**
   * 개별 기술 스택 객체.
   * 숙련도 점수(0~10 정수) 불변식을 스스로 검증하고, 시각화용 백분율·라벨을 제공합니다.
   */
  class SkillItem {
    static MIN_LEVEL = 0;
    static MAX_LEVEL = 10;

    #name;
    #level;
    #note;

    constructor({ name, level, note = "" }) {
      if (typeof name !== "string" || name.trim().length === 0) {
        throw new Error("스킬 이름은 비어 있을 수 없습니다.");
      }
      if (
        typeof level !== "number" ||
        !Number.isInteger(level) ||
        level < SkillItem.MIN_LEVEL ||
        level > SkillItem.MAX_LEVEL
      ) {
        throw new Error(
          `스킬 숙련도는 ${SkillItem.MIN_LEVEL}~${SkillItem.MAX_LEVEL} 사이의 정수여야 합니다: ${level}`
        );
      }

      this.#name = name.trim();
      this.#level = level;
      this.#note = String(note || "").trim();
    }

    get name() {
      return this.#name;
    }
    get level() {
      return this.#level;
    }
    get note() {
      return this.#note;
    }

    getPercent() {
      return Math.round((this.#level / SkillItem.MAX_LEVEL) * 100);
    }

    getScoreLabel() {
      return `${this.#level} / ${SkillItem.MAX_LEVEL}`;
    }
  }

  /**
   * 기술 스택 카테고리 그룹 객체.
   */
  class SkillCategoryGroup {
    #category;
    #caption;
    #items;

    constructor({ category, caption = "", items = [] }) {
      if (typeof category !== "string" || category.trim().length === 0) {
        throw new Error("스킬 카테고리 이름은 비어 있을 수 없습니다.");
      }
      this.#category = category.trim();
      this.#caption = String(caption || "").trim();
      this.#items = items.map((raw) =>
        raw instanceof SkillItem ? raw : new SkillItem(raw)
      );
    }

    get category() {
      return this.#category;
    }
    get caption() {
      return this.#caption;
    }
    get items() {
      return [...this.#items];
    }
  }

  global.PortfolioOOP = global.PortfolioOOP || {};
  global.PortfolioOOP.SkillItem = SkillItem;
  global.PortfolioOOP.SkillCategoryGroup = SkillCategoryGroup;
})(window);
