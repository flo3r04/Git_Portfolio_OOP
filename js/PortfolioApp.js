(function (global) {
  "use strict";

  const {
    ProjectItem,
    ActivityItem,
    ExperienceItem,
    SkillCategoryGroup,
    FilterableCatalog,
    AppPreferences,
    DetailModalController,
    PortfolioRenderer,
  } = global.PortfolioOOP;

  /**
   * 포트폴리오 애플리케이션 조율(Orchestrator) 객체.
   * 원시 데이터를 검증된 도메인 객체로 변환하고,
   * 섹션별 독립 FilterableCatalog · AppPreferences · DetailModalController · PortfolioRenderer의
   * 협력을 연결합니다.
   */
  class PortfolioApp {
    #rawData;
    #preferences;
    #renderer;
    #modal;
    #catalogs = {};
    #skillGroups = [];
    #revealObserver = null;
    #toastTimer = null;

    constructor(rawData) {
      if (!rawData || !rawData.i18n) {
        throw new Error("유효한 PORTFOLIO_DATA가 필요합니다.");
      }

      this.#rawData = rawData;
      this.#preferences = new AppPreferences();
      this.#renderer = new PortfolioRenderer();
      this.#modal = new DetailModalController({
        modalEl: document.getElementById("detail-modal"),
        closeBtn: document.getElementById("modal-close"),
        formatText: (text) => this.#renderer.formatText(text),
        escapeHtml: (text) => this.#renderer.escapeHtml(text),
      });

      this.#buildDomainModelsForLang(this.#preferences.lang);
      this.#bindGlobalControls();
      this.#applyThemeToDom();
      this.renderAll();
    }

    get preferences() {
      return this.#preferences;
    }

    getCatalog(sectionKey) {
      return this.#catalogs[sectionKey] || null;
    }

    #getLocaleData() {
      return this.#rawData.i18n[this.#preferences.lang] || this.#rawData.i18n.ko;
    }

    /**
     * 원시 데이터에서 도메인 객체를 생성하며, 규칙 위반 항목이 있더라도
     * 전체 앱을 중단시키지 않고 경고 후 유효한 항목만 안전하게 등록합니다.
     */
    #safeCreateCatalog(rawList, FactoryClass, previousState = null) {
      const catalog = new FilterableCatalog();
      (rawList || []).forEach((raw, idx) => {
        try {
          catalog.add(new FactoryClass(raw, idx));
        } catch (err) {
          console.warn(`[PortfolioApp] 유효하지 않은 항목 제외:`, err.message);
        }
      });

      if (previousState) {
        catalog.restoreFilterState(previousState);
      }
      return catalog;
    }

    #buildDomainModelsForLang(lang) {
      const t = this.#rawData.i18n[lang] || this.#rawData.i18n.ko;

      const prevStates = {
        projects: this.#catalogs.projects?.getFilterState() || null,
        experience: this.#catalogs.experience?.getFilterState() || null,
        activities: this.#catalogs.activities?.getFilterState() || null,
      };

      this.#catalogs = {
        projects: this.#safeCreateCatalog(t.projects, ProjectItem, prevStates.projects),
        experience: this.#safeCreateCatalog(t.experience, ExperienceItem, prevStates.experience),
        activities: this.#safeCreateCatalog(t.activities, ActivityItem, prevStates.activities),
      };

      this.#skillGroups = (t.skills || []).map((group) => new SkillCategoryGroup(group));
    }

    #applyThemeToDom() {
      document.documentElement.setAttribute("data-theme", this.#preferences.theme);
    }

    #showToast(message) {
      const toastEl = document.getElementById("toast");
      toastEl.textContent = message;
      toastEl.classList.add("is-visible");
      clearTimeout(this.#toastTimer);
      this.#toastTimer = setTimeout(() => {
        toastEl.classList.remove("is-visible");
      }, 2400);
    }

    async #copyText(text, successMsg) {
      try {
        await navigator.clipboard.writeText(text);
        this.#showToast(successMsg);
      } catch {
        const tmp = document.createElement("input");
        tmp.value = text;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
        this.#showToast(successMsg);
      }
    }

    #renderProjectSection() {
      const t = this.#getLocaleData();
      const catalog = this.#catalogs.projects;

      this.#renderer.renderFilterTabs("project-filters", catalog, t.ui.allFilter, (cat) => {
        catalog.setCategory(cat);
        this.#renderProjectSection();
        this.#observeReveals();
      });

      this.#renderer.syncCatalogControls({
        searchId: "project-search",
        sortId: "project-sort",
        resetId: "project-reset",
        catalog,
        t,
        placeholder: t.ui.searchProjectsPlaceholder,
      });

      this.#renderer.renderProjects(catalog, t, {
        onSelectItem: (id) => {
          const item = catalog.findById(id);
          if (item) this.#modal.open(item, t.modal, "projects");
        },
        onReset: () => {
          catalog.reset();
          this.#renderProjectSection();
          this.#observeReveals();
        },
      });
    }

    #renderExperienceSection() {
      const t = this.#getLocaleData();
      const catalog = this.#catalogs.experience;

      this.#renderer.renderFilterTabs("experience-filters", catalog, t.ui.allFilter, (cat) => {
        catalog.setCategory(cat);
        this.#renderExperienceSection();
        this.#observeReveals();
      });

      this.#renderer.syncCatalogControls({
        searchId: "experience-search",
        sortId: "experience-sort",
        resetId: "experience-reset",
        catalog,
        t,
        placeholder: t.ui.searchExperiencePlaceholder,
      });

      this.#renderer.renderExperience(catalog, t, {
        onSelectItem: (id) => {
          const item = catalog.findById(id);
          if (item) this.#modal.open(item, t.modal, "experience");
        },
        onReset: () => {
          catalog.reset();
          this.#renderExperienceSection();
          this.#observeReveals();
        },
      });
    }

    #renderActivitySection() {
      const t = this.#getLocaleData();
      const catalog = this.#catalogs.activities;

      this.#renderer.renderFilterTabs("activity-filters", catalog, t.ui.allFilter, (cat) => {
        catalog.setCategory(cat);
        this.#renderActivitySection();
        this.#observeReveals();
      });

      this.#renderer.syncCatalogControls({
        searchId: "activity-search",
        sortId: "activity-sort",
        resetId: "activity-reset",
        catalog,
        t,
        placeholder: t.ui.searchActivitiesPlaceholder,
      });

      this.#renderer.renderActivities(catalog, t, {
        onSelectItem: (id) => {
          const item = catalog.findById(id);
          if (item) this.#modal.open(item, t.modal, "activities");
        },
        onReset: () => {
          catalog.reset();
          this.#renderActivitySection();
          this.#observeReveals();
        },
      });
    }

    renderAll() {
      const t = this.#getLocaleData();
      const lang = this.#preferences.lang;
      const profile = this.#rawData.profile;

      document.documentElement.lang = lang;
      document.getElementById("lang-toggle").textContent = lang === "ko" ? "EN" : "KR";

      this.#renderer.renderStaticI18n(t);
      this.#renderer.renderHero(profile, t, {
        onCopyEmail: () => this.#copyText(profile.email, t.ui.copied),
        onCopyPhone: () => this.#copyText(profile.phone, t.ui.copiedPhone),
      });
      this.#renderer.renderAbout(t);
      this.#renderer.renderSkills(this.#skillGroups);
      this.#renderProjectSection();
      this.#renderExperienceSection();
      this.#renderActivitySection();
      this.#renderer.renderContact(profile, t, lang);

      // 모달이 열려 있던 상태에서 언어를 전환한 경우 최신 언어로 다시 렌더링
      const activeModal = this.#modal.activeContext;
      if (activeModal && this.#modal.isOpen()) {
        const refreshedItem = this.#catalogs[activeModal.sectionKey]?.findById(
          activeModal.itemId
        );
        if (refreshedItem) {
          this.#modal.open(refreshedItem, t.modal, activeModal.sectionKey);
        }
      }

      this.#observeReveals();
    }

    #bindCatalogControlEvents(sectionKey, searchId, sortId, resetId, rerender) {
      const searchEl = document.getElementById(searchId);
      if (searchEl) {
        searchEl.addEventListener("input", (e) => {
          this.#catalogs[sectionKey].setQuery(e.target.value);
          rerender();
          this.#observeReveals();
        });
      }

      const sortEl = document.getElementById(sortId);
      if (sortEl) {
        sortEl.addEventListener("change", (e) => {
          this.#catalogs[sectionKey].setSort(e.target.value);
          rerender();
          this.#observeReveals();
        });
      }

      const resetEl = document.getElementById(resetId);
      if (resetEl) {
        resetEl.addEventListener("click", () => {
          this.#catalogs[sectionKey].reset();
          rerender();
          this.#observeReveals();
        });
      }
    }

    #bindGlobalControls() {
      document.getElementById("lang-toggle").addEventListener("click", () => {
        const nextLang = this.#preferences.toggleLanguage();
        this.#buildDomainModelsForLang(nextLang);
        this.renderAll();
      });

      document.getElementById("theme-toggle").addEventListener("click", () => {
        this.#preferences.toggleTheme();
        this.#applyThemeToDom();
      });

      const menuToggleBtn = document.getElementById("menu-toggle");
      const navMobile = document.getElementById("nav-mobile");
      menuToggleBtn.addEventListener("click", () => {
        const open = navMobile.classList.toggle("is-open");
        menuToggleBtn.classList.toggle("is-open", open);
        menuToggleBtn.setAttribute("aria-expanded", String(open));
      });

      navMobile.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          navMobile.classList.remove("is-open");
          menuToggleBtn.classList.remove("is-open");
          menuToggleBtn.setAttribute("aria-expanded", "false");
        });
      });

      document.getElementById("copy-email-btn").addEventListener("click", () => {
        this.#copyText(this.#rawData.profile.email, this.#getLocaleData().ui.copied);
      });
      document.getElementById("copy-phone-btn").addEventListener("click", () => {
        this.#copyText(this.#rawData.profile.phone, this.#getLocaleData().ui.copiedPhone);
      });

      document.querySelectorAll('a[href="#top"]').forEach((anchor) => {
        anchor.addEventListener("click", (e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });

      // 섹션별 독립 검색 · 정렬 · 초기화 이벤트 연결
      this.#bindCatalogControlEvents(
        "projects",
        "project-search",
        "project-sort",
        "project-reset",
        () => this.#renderProjectSection()
      );
      this.#bindCatalogControlEvents(
        "experience",
        "experience-search",
        "experience-sort",
        "experience-reset",
        () => this.#renderExperienceSection()
      );
      this.#bindCatalogControlEvents(
        "activities",
        "activity-search",
        "activity-sort",
        "activity-reset",
        () => this.#renderActivitySection()
      );

      // 스크롤 시 활성 내비게이션 표시
      const sections = Array.from(document.querySelectorAll("main section[id]"));
      const navLinks = Array.from(document.querySelectorAll(".nav-desktop .nav-link"));

      window.addEventListener(
        "scroll",
        () => {
          const scrollY = window.scrollY + 130;
          let currentId = sections[0]?.id || "";
          for (const sec of sections) {
            if (sec.offsetTop <= scrollY) {
              currentId = sec.id;
            }
          }
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${currentId}`);
          });
        },
        { passive: true }
      );
    }

    #observeReveals() {
      const targets = document.querySelectorAll(".reveal");
      if (!("IntersectionObserver" in window)) {
        targets.forEach((el) => el.classList.add("is-visible"));
        return;
      }

      if (this.#revealObserver) this.#revealObserver.disconnect();
      this.#revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              this.#revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );

      targets.forEach((el) => {
        if (!el.classList.contains("is-visible")) {
          this.#revealObserver.observe(el);
        }
      });
    }
  }

  global.PortfolioOOP.PortfolioApp = PortfolioApp;

  // 브라우저 페이지 로드 시 앱 자동 시작
  if (document.getElementById("projects-grid") && global.PORTFOLIO_DATA) {
    global.portfolioApp = new PortfolioApp(global.PORTFOLIO_DATA);
  }
})(window);
