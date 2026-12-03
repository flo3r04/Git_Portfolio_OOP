(function (global) {
  "use strict";

  const { PortfolioItem } = global.PortfolioOOP;

  /**
   * 섹션별 항목 목록과 탐색 상태(카테고리 필터·키워드 검색·정렬)를 독립적으로 관리하는 컬렉션 객체.
   *
   * 유지하는 규칙:
   * 1. PortfolioItem 인스턴스만 등록 가능하며 중복 ID 등록을 거부합니다.
   * 2. 원본 목록(#items)은 외부에서 직접 수정할 수 없으며, 필터/정렬은 복사본에만 적용됩니다.
   * 3. 존재하지 않는 카테고리나 잘못된 정렬 기준 요청은 거부하고 직전의 유효 상태를 유지합니다.
   * 4. reset() 호출 시 조건이 초기화되어 원래의 전체 목록을 다시 반환합니다.
   */
  class FilterableCatalog {
    static ALLOWED_SORTS = ["default", "latest", "title"];

    #items = [];
    #idIndex = new Set();
    #category = "All";
    #query = "";
    #sortBy = "default";

    constructor(initialItems = []) {
      initialItems.forEach((item) => this.add(item));
    }

    add(item) {
      if (!(item instanceof PortfolioItem)) {
        throw new Error("PortfolioItem 인스턴스만 카탈로그에 등록할 수 있습니다.");
      }
      if (this.#idIndex.has(item.id)) {
        throw new Error(`중복된 항목 ID는 등록할 수 없습니다: ${item.id}`);
      }
      this.#items.push(item);
      this.#idIndex.add(item.id);
      return this;
    }

    get size() {
      return this.#items.length;
    }

    get category() {
      return this.#category;
    }

    get query() {
      return this.#query;
    }

    get sortBy() {
      return this.#sortBy;
    }

    getAllItems() {
      return [...this.#items];
    }

    getCategories() {
      return ["All", ...new Set(this.#items.map((item) => item.category))];
    }

    getCategoryCounts() {
      return this.getCategories().map((cat) => ({
        category: cat,
        count:
          cat === "All"
            ? this.#items.length
            : this.#items.filter((item) => item.category === cat).length,
      }));
    }

    findById(id) {
      return this.#items.find((item) => item.id === id) || null;
    }

    setCategory(category) {
      const validCategories = this.getCategories();
      if (!validCategories.includes(category)) {
        throw new Error(`유효하지 않은 카테고리입니다: ${category}`);
      }
      this.#category = category;
      return this;
    }

    setQuery(query) {
      this.#query = String(query ?? "");
      return this;
    }

    setSort(sortBy) {
      if (!FilterableCatalog.ALLOWED_SORTS.includes(sortBy)) {
        throw new Error(`허용되지 않은 정렬 기준입니다: ${sortBy}`);
      }
      this.#sortBy = sortBy;
      return this;
    }

    hasActiveFilter() {
      return (
        this.#category !== "All" ||
        this.#query.trim().length > 0 ||
        this.#sortBy !== "default"
      );
    }

    reset() {
      this.#category = "All";
      this.#query = "";
      this.#sortBy = "default";
      return this;
    }

    /**
     * 원본 목록(#items)을 변경하지 않고 현재 조건에 맞는 새 배열을 반환합니다.
     */
    getFilteredItems() {
      let result = this.#items.filter((item) => {
        const categoryMatch =
          this.#category === "All" || item.category === this.#category;
        const queryMatch = item.matchesKeyword(this.#query);
        return categoryMatch && queryMatch;
      });

      if (this.#sortBy === "latest") {
        result = [...result].sort((a, b) => b.getSortKey() - a.getSortKey());
      } else if (this.#sortBy === "title") {
        result = [...result].sort((a, b) => a.title.localeCompare(b.title, "ko"));
      }

      return result;
    }

    /**
     * 언어 전환 시에도 이전 탐색 조건을 안전하게 이어받기 위해 스냅샷을 제공합니다.
     */
    getFilterState() {
      return {
        category: this.#category,
        query: this.#query,
        sortBy: this.#sortBy,
      };
    }

    restoreFilterState({ category, query, sortBy }) {
      this.#category = this.getCategories().includes(category) ? category : "All";
      this.#query = String(query ?? "");
      this.#sortBy = FilterableCatalog.ALLOWED_SORTS.includes(sortBy)
        ? sortBy
        : "default";
      return this;
    }
  }

  global.PortfolioOOP.FilterableCatalog = FilterableCatalog;
})(window);
