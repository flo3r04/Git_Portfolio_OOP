(function (global) {
  "use strict";

  /**
   * 다형성 상세 모달 컨트롤러.
   * ProjectItem / ActivityItem / ExperienceItem 등 항목 타입을 조건문으로 분기하지 않고,
   * 전달받은 객체의 toModalView(labels) 인터페이스만 호출하여 렌더링합니다.
   */
  class DetailModalController {
    #modalEl;
    #closeBtn;
    #metaEl;
    #titleEl;
    #summaryEl;
    #tagsEl;
    #sectionsEl;
    #actionsEl;
    #formatText;
    #escapeHtml;
    #activeContext = null; // { sectionKey, itemId }

    constructor({ modalEl, closeBtn, formatText, escapeHtml }) {
      this.#modalEl = modalEl;
      this.#closeBtn = closeBtn;
      this.#metaEl = modalEl.querySelector("#modal-meta");
      this.#titleEl = modalEl.querySelector("#modal-title");
      this.#summaryEl = modalEl.querySelector("#modal-summary");
      this.#tagsEl = modalEl.querySelector("#modal-tags");
      this.#sectionsEl = modalEl.querySelector("#modal-sections");
      this.#actionsEl = modalEl.querySelector("#modal-actions");
      this.#formatText = formatText;
      this.#escapeHtml = escapeHtml;

      this.#bindEvents();
    }

    #bindEvents() {
      this.#closeBtn.addEventListener("click", () => this.close());
      this.#modalEl.addEventListener("click", (e) => {
        if (e.target === this.#modalEl) this.close();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && this.isOpen()) {
          this.close();
        }
      });
    }

    isOpen() {
      return this.#modalEl.classList.contains("is-open");
    }

    get activeContext() {
      return this.#activeContext ? { ...this.#activeContext } : null;
    }

    open(item, labels, sectionKey = null) {
      if (!item || typeof item.toModalView !== "function") {
        throw new Error("toModalView()를 구현한 PortfolioItem 객체만 모달로 열 수 있습니다.");
      }

      const view = item.toModalView(labels);
      this.#activeContext = sectionKey ? { sectionKey, itemId: item.id } : null;

      this.#metaEl.textContent = view.meta;
      this.#titleEl.textContent = view.title;
      this.#summaryEl.innerHTML = this.#formatText(view.summary);

      this.#tagsEl.innerHTML = (view.tags || [])
        .map((tag) => `<span class="tag">${this.#escapeHtml(tag)}</span>`)
        .join("");

      this.#sectionsEl.innerHTML = (view.sections || [])
        .map((sec) => {
          const heading = `<h4 class="modal-heading">${this.#escapeHtml(sec.heading)}</h4>`;
          if (sec.type === "list") {
            const itemsHtml = (sec.items || [])
              .map((line) => `<li>${this.#escapeHtml(line)}</li>`)
              .join("");
            return `<div class="modal-block">${heading}<ul class="modal-list">${itemsHtml}</ul></div>`;
          }
          return `<div class="modal-block">${heading}<p>${this.#formatText(sec.content)}</p></div>`;
        })
        .join("");

      const variantClass = {
        primary: "btn btn-primary",
        outline: "btn btn-outline",
        ghost: "btn btn-ghost",
      };

      this.#actionsEl.innerHTML = (view.actions || [])
        .map(
          (act) =>
            `<a href="${this.#escapeHtml(act.url)}" target="_blank" rel="noopener noreferrer" class="${
              variantClass[act.variant] || "btn btn-outline"
            }">${this.#escapeHtml(act.label)} ↗</a>`
        )
        .join("");

      this.#modalEl.classList.add("is-open");
      this.#modalEl.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      this.#closeBtn.focus();
    }

    close() {
      this.#activeContext = null;
      this.#modalEl.classList.remove("is-open");
      this.#modalEl.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
  }

  global.PortfolioOOP.DetailModalController = DetailModalController;
})(window);
