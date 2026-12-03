(function (global) {
  "use strict";

  /**
   * DOM 렌더링 책임을 전담하는 뷰 클래스.
   * 상태 변경이나 비즈니스 규칙 판단은 직접 수행하지 않고,
   * 도메인 객체(SkillItem, ProjectItem, ExperienceItem, ActivityItem)와
   * FilterableCatalog의 결과를 화면에 표현합니다.
   */
  class PortfolioRenderer {
    escapeHtml(str) {
      return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    formatText(str) {
      if (!str) return "";
      const normalized = String(str).replace(/<br\s*\/?>/gi, "\n");
      return this.escapeHtml(normalized)
        .split(/\n+/)
        .map((line) => line.trim())
        .filter(Boolean)
        .join("<br />");
    }

    renderStaticI18n(t) {
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const path = el.getAttribute("data-i18n").split(".");
        let val = t;
        for (const key of path) {
          val = val?.[key];
        }
        if (typeof val === "string") {
          el.textContent = val;
        }
      });
    }

    renderHero(profile, t, { onCopyEmail, onCopyPhone }) {
      document.getElementById("brand-name").textContent = profile.brand;
      document.getElementById("hero-eyebrow").textContent = t.hero.eyebrow;
      document.getElementById("hero-year").textContent = t.hero.year;
      document.getElementById("hero-title").innerHTML = this.formatText(t.hero.title);
      document.getElementById("hero-subtitle").innerHTML = this.formatText(t.hero.subtitle);

      const heroFooter = document.getElementById("hero-card-footer");
      heroFooter.innerHTML = profile.socials
        .filter((s) => s.url)
        .map(
          (s) => `
          <a href="${this.escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="hero-link-row">
            <span class="hero-link-left">
              <span class="hero-link-badge">${this.escapeHtml(s.label)}</span>
              <span class="hero-link-text">${this.escapeHtml(s.displayUrl || s.handle)}</span>
            </span>
            <span class="hero-link-arrow" aria-hidden="true">↗</span>
          </a>`
        )
        .join("");

      const m = t.hero.monolith;
      document.getElementById("monolith-status").textContent = m.status;
      document.getElementById("monolith-name").textContent = m.name;
      document.getElementById("monolith-role").textContent = m.role;

      const detailsEl = document.getElementById("monolith-details");
      detailsEl.innerHTML = `
        <div class="monolith-section">
          <span class="monolith-section-title">${this.escapeHtml(m.careerTitle)}</span>
          <ul class="monolith-list">
            ${m.career.map((item) => `<li>${this.escapeHtml(item)}</li>`).join("")}
          </ul>
        </div>
        <div class="monolith-section monolith-award-section">
          <span class="monolith-section-title">${this.escapeHtml(m.awardTitle)}</span>
          <ul class="monolith-awards">
            ${m.awards
              .map(
                (award) =>
                  `<li><span class="award-icon" aria-hidden="true">🏆</span><span>${this.escapeHtml(award)}</span></li>`
              )
              .join("")}
          </ul>
        </div>
        <div class="monolith-section monolith-contact-section">
          <span class="monolith-section-title">${this.escapeHtml(m.contactTitle)}</span>
          <div class="monolith-contact-list">
            <button type="button" class="monolith-contact-row" id="monolith-copy-email" title="${this.escapeHtml(t.ui.copyEmail)}">
              <span class="monolith-contact-left">
                <span class="monolith-contact-label">Email</span>
                <span class="monolith-contact-val">${this.escapeHtml(profile.email)}</span>
              </span>
              <span class="monolith-contact-action">${this.escapeHtml(t.ui.copyEmail)}</span>
            </button>
            <button type="button" class="monolith-contact-row" id="monolith-copy-phone" title="${this.escapeHtml(t.ui.copyPhone)}">
              <span class="monolith-contact-left">
                <span class="monolith-contact-label">Tel</span>
                <span class="monolith-contact-val">${this.escapeHtml(profile.phone)}</span>
              </span>
              <span class="monolith-contact-action">${this.escapeHtml(t.ui.copyPhone)}</span>
            </button>
          </div>
        </div>`;

      document.getElementById("monolith-copy-email").addEventListener("click", onCopyEmail);
      document.getElementById("monolith-copy-phone").addEventListener("click", onCopyPhone);
    }

    renderAbout(t) {
      document.getElementById("about-tag").textContent = t.about.tag;
      document.getElementById("about-lead").innerHTML = this.formatText(t.about.lead);
      document.getElementById("about-paragraphs").innerHTML = t.about.paragraphs
        .map((p) => `<p>${this.formatText(p)}</p>`)
        .join("");

      document.getElementById("about-keywords").innerHTML = t.about.keywords
        .map((kw) => `<span class="keyword-chip">${this.escapeHtml(kw)}</span>`)
        .join("");

      document.getElementById("principles-list").innerHTML = t.about.principles
        .map(
          (item) => `
          <article class="card principle-card reveal">
            <div class="principle-top">
              <span class="pill pill-solid">${this.escapeHtml(item.index)}</span>
              <span class="mono-tag">${this.escapeHtml(item.badge)}</span>
            </div>
            <h3 class="principle-title">${this.escapeHtml(item.title)}</h3>
            <p class="principle-desc">${this.formatText(item.desc)}</p>
          </article>`
        )
        .join("");
    }

    renderSkills(skillGroups) {
      const grid = document.getElementById("skills-grid");
      grid.innerHTML = skillGroups
        .map(
          (group) => `
          <article class="card skill-card reveal">
            <div class="skill-card-head">
              <div>
                <h3 class="skill-category">${this.escapeHtml(group.category)}</h3>
                <span class="skill-caption">${this.escapeHtml(group.caption)}</span>
              </div>
            </div>
            <ul class="skill-list">
              ${group.items
                .map(
                  (skill) => `
                  <li class="skill-item">
                    <div class="skill-top">
                      <span class="skill-name">${this.escapeHtml(skill.name)}</span>
                      <span class="skill-level-label">${this.escapeHtml(skill.getScoreLabel())}</span>
                    </div>
                    <div class="skill-bar" role="progressbar" aria-valuenow="${skill.level}" aria-valuemin="0" aria-valuemax="10" aria-label="${this.escapeHtml(skill.name)} ${this.escapeHtml(skill.getScoreLabel())}">
                      <span class="skill-bar-fill" style="width: ${skill.getPercent()}%"></span>
                    </div>
                    <p class="skill-note">${this.escapeHtml(skill.note)}</p>
                  </li>`
                )
                .join("")}
            </ul>
          </article>`
        )
        .join("");
    }

    renderFilterTabs(containerId, catalog, allLabel, onSelect) {
      const bar = document.getElementById(containerId);
      const counts = catalog.getCategoryCounts();
      bar.innerHTML = counts
        .map(({ category, count }) => {
          const label = category === "All" ? allLabel : category;
          const active = category === catalog.category;
          return `
            <button
              type="button"
              class="filter-btn ${active ? "is-active" : ""}"
              role="tab"
              aria-selected="${active}"
              data-category="${this.escapeHtml(category)}"
            >
              <span>${this.escapeHtml(label)}</span>
              <span class="filter-count">${count}</span>
            </button>`;
        })
        .join("");

      bar.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => onSelect(btn.getAttribute("data-category")));
      });
    }

    syncCatalogControls({ searchId, sortId, resetId, catalog, t, placeholder }) {
      const searchEl = document.getElementById(searchId);
      if (searchEl) {
        if (searchEl.value !== catalog.query) searchEl.value = catalog.query;
        searchEl.placeholder = placeholder;
      }

      const sortEl = document.getElementById(sortId);
      if (sortEl) {
        sortEl.innerHTML = `
          <option value="default">${this.escapeHtml(t.ui.sortDefault)}</option>
          <option value="latest">${this.escapeHtml(t.ui.sortLatest)}</option>
          <option value="title">${this.escapeHtml(t.ui.sortTitle)}</option>`;
        sortEl.value = catalog.sortBy;
      }

      const resetEl = document.getElementById(resetId);
      if (resetEl) {
        resetEl.textContent = t.ui.resetFilters;
        resetEl.hidden = !catalog.hasActiveFilter();
      }
    }

    renderEmptyState(t, onReset) {
      return `
        <div class="card empty-state-card">
          <p class="empty-state-title">${this.escapeHtml(t.ui.emptyTitle)}</p>
          <p class="empty-state-desc">${this.escapeHtml(t.ui.emptyDesc)}</p>
          <button type="button" class="btn btn-outline btn-sm empty-reset-btn">
            ${this.escapeHtml(t.ui.resetFilters)}
          </button>
        </div>`;
    }

    renderProjects(catalog, t, { onSelectItem, onReset }) {
      const items = catalog.getFilteredItems();
      document.getElementById("projects-count").textContent =
        `${items.length}${t.ui.projectCountSuffix}`;

      const grid = document.getElementById("projects-grid");
      if (items.length === 0) {
        grid.innerHTML = this.renderEmptyState(t, onReset);
        grid.querySelector(".empty-reset-btn").addEventListener("click", onReset);
        return;
      }

      grid.innerHTML = items
        .map(
          (proj) => `
          <article class="card project-card ${proj.featured ? "project-card-featured" : ""} reveal" data-item-id="${this.escapeHtml(proj.id)}" tabindex="0" role="button" aria-label="${this.escapeHtml(proj.title)} ${this.escapeHtml(t.ui.viewDetails)}">
            <div class="project-card-banner ${proj.featured ? "is-dark" : ""}">
              <div class="project-banner-left">
                <span class="project-index">${this.escapeHtml(proj.index)}</span>
                <span class="project-category-pill">${this.escapeHtml(proj.category)}</span>
              </div>
              <span class="project-period">${this.escapeHtml(proj.period)}</span>
            </div>

            <div class="project-card-body">
              <h3 class="project-title">${this.escapeHtml(proj.title)}</h3>
              <p class="project-summary">${this.formatText(proj.summary)}</p>

              <div class="project-info-box">
                <div class="project-info-row">
                  <span class="info-key">${this.escapeHtml(t.ui.roleLabel)}</span>
                  <span class="info-val">${this.escapeHtml(proj.role)}</span>
                </div>
                <div class="project-info-row">
                  <span class="info-key">${this.escapeHtml(t.ui.resultLabel)}</span>
                  <span class="info-val">${this.escapeHtml(proj.keyPoint)}</span>
                </div>
              </div>

              <div class="project-tags">
                ${proj.tags.map((tag) => `<span class="tag">${this.escapeHtml(tag)}</span>`).join("")}
              </div>
            </div>

            <div class="project-card-foot">
              <span class="project-cta">${this.escapeHtml(t.ui.viewDetails)} <span aria-hidden="true">→</span></span>
              <div class="project-quick-links">
                ${
                  proj.githubUrl
                    ? `<a href="${this.escapeHtml(proj.githubUrl)}" target="_blank" rel="noopener noreferrer" class="mini-link" data-stop-modal="true">GitHub ↗</a>`
                    : ""
                }
                ${
                  proj.slidesUrl
                    ? `<a href="${this.escapeHtml(proj.slidesUrl)}" target="_blank" rel="noopener noreferrer" class="mini-link" data-stop-modal="true">Slides ↗</a>`
                    : ""
                }
                ${
                  proj.demoUrl
                    ? `<a href="${this.escapeHtml(proj.demoUrl)}" target="_blank" rel="noopener noreferrer" class="mini-link mini-link-solid" data-stop-modal="true">Live ↗</a>`
                    : ""
                }
              </div>
            </div>
          </article>`
        )
        .join("");

      this.#bindCardTriggers(grid, ".project-card", onSelectItem);
    }

    renderExperience(catalog, t, { onSelectItem, onReset }) {
      const items = catalog.getFilteredItems();
      document.getElementById("experience-count").textContent =
        `${items.length}${t.ui.experienceCountSuffix}`;

      const grid = document.getElementById("experience-grid");
      if (items.length === 0) {
        grid.innerHTML = this.renderEmptyState(t, onReset);
        grid.querySelector(".empty-reset-btn").addEventListener("click", onReset);
        return;
      }

      grid.innerHTML = items
        .map(
          (item) => `
          <article class="card exp-card exp-card-interactive reveal" data-item-id="${this.escapeHtml(item.id)}" tabindex="0" role="button" aria-label="${this.escapeHtml(item.title)} ${this.escapeHtml(t.ui.viewDetails)}">
            <div class="exp-card-top">
              <span class="pill pill-outline">${this.escapeHtml(item.type)}</span>
              <span class="exp-period">${this.escapeHtml(item.period)}</span>
            </div>
            <h3 class="exp-title">${this.escapeHtml(item.title)}</h3>
            <p class="exp-org">${this.escapeHtml(item.org)}</p>
            <p class="exp-desc">${this.formatText(item.desc)}</p>
            <ul class="exp-points">
              ${item.points.map((pt) => `<li>${this.escapeHtml(pt)}</li>`).join("")}
            </ul>
            <div class="exp-foot">
              <span class="project-cta">${this.escapeHtml(t.ui.viewDetails)} <span aria-hidden="true">→</span></span>
            </div>
          </article>`
        )
        .join("");

      this.#bindCardTriggers(grid, ".exp-card", onSelectItem);
    }

    renderActivities(catalog, t, { onSelectItem, onReset }) {
      const items = catalog.getFilteredItems();
      document.getElementById("activities-count").textContent =
        `${items.length}${t.ui.activityCountSuffix}`;

      const grid = document.getElementById("activities-grid");
      if (items.length === 0) {
        grid.innerHTML = this.renderEmptyState(t, onReset);
        grid.querySelector(".empty-reset-btn").addEventListener("click", onReset);
        return;
      }

      grid.innerHTML = items
        .map(
          (act) => `
          <article class="card activity-card reveal" data-item-id="${this.escapeHtml(act.id)}" tabindex="0" role="button" aria-label="${this.escapeHtml(act.title)} ${this.escapeHtml(t.ui.viewDetails)}">
            <div class="activity-top">
              <span class="pill pill-outline">${this.escapeHtml(act.category)}</span>
              <span class="exp-period">${this.escapeHtml(act.period)}</span>
            </div>
            <h3 class="activity-title">${this.escapeHtml(act.title)}</h3>
            <p class="activity-org">${this.escapeHtml(act.org)}</p>
            <p class="activity-summary">${this.formatText(act.summary)}</p>
            <div class="activity-foot">
              <span class="project-cta">${this.escapeHtml(t.ui.viewDetails)} <span aria-hidden="true">→</span></span>
            </div>
          </article>`
        )
        .join("");

      this.#bindCardTriggers(grid, ".activity-card", onSelectItem);
    }

    renderContact(profile, t, lang) {
      document.getElementById("contact-title").innerHTML = this.formatText(t.contact.title);
      document.getElementById("contact-desc").innerHTML = this.formatText(t.contact.desc);

      const emailLink = document.getElementById("contact-email-link");
      emailLink.href = `mailto:${profile.email}`;
      emailLink.textContent = profile.email;

      document.getElementById("copy-email-btn").textContent = t.ui.copyEmail;
      const mailtoBtn = document.getElementById("contact-mailto-btn");
      mailtoBtn.href = `mailto:${profile.email}`;
      mailtoBtn.textContent = `${t.ui.sendEmail} ↗`;

      const phoneLink = document.getElementById("contact-phone-link");
      phoneLink.href = `tel:${profile.phone.replace(/[^0-9+]/g, "")}`;
      phoneLink.textContent = profile.phone;
      document.getElementById("copy-phone-btn").textContent = t.ui.copyPhone;

      const linksEl = document.getElementById("contact-links");
      linksEl.innerHTML = profile.socials
        .filter((s) => s.url)
        .map((s) => {
          const desc = lang === "ko" ? s.descKo : s.descEn;
          return `
            <a href="${this.escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="contact-card contact-social-card">
              <div class="contact-social-top">
                <span class="mono-label">${this.escapeHtml(s.label.toUpperCase())}</span>
                <span class="social-arrow" aria-hidden="true">↗</span>
              </div>
              <strong class="contact-social-handle">${this.escapeHtml(s.handle)}</strong>
              <span class="contact-social-desc">${this.escapeHtml(desc || "")}</span>
            </a>`;
        })
        .join("");

      document.getElementById("footer-copy").textContent = t.ui.footerCopy;
      document.getElementById("back-to-top").textContent = t.ui.backToTop;
      const testLink = document.getElementById("oop-test-link");
      if (testLink) testLink.textContent = t.ui.oopTestLink;
    }

    #bindCardTriggers(grid, selector, onSelectItem) {
      grid.querySelectorAll("[data-stop-modal='true']").forEach((link) => {
        link.addEventListener("click", (e) => e.stopPropagation());
      });

      grid.querySelectorAll(selector).forEach((card) => {
        const trigger = () => onSelectItem(card.getAttribute("data-item-id"));
        card.addEventListener("click", trigger);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            trigger();
          }
        });
      });
    }
  }

  global.PortfolioOOP.PortfolioRenderer = PortfolioRenderer;
})(window);
