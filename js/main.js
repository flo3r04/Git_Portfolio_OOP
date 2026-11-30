(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const state = {
    lang: localStorage.getItem("portfolio_lang") || "ko",
    theme: localStorage.getItem("portfolio_theme") || "light",
    activeProjectCategory: "All",
    activeExperienceCategory: "All",
    activeActivityCategory: "All",
    modalState: null, // { type: 'project' | 'activity', id: string }
  };

  const htmlEl = document.documentElement;
  const langToggleBtn = document.getElementById("lang-toggle");
  const themeToggleBtn = document.getElementById("theme-toggle");
  const menuToggleBtn = document.getElementById("menu-toggle");
  const navMobile = document.getElementById("nav-mobile");
  const toastEl = document.getElementById("toast");

  const modalEl = document.getElementById("detail-modal");
  const modalCloseBtn = document.getElementById("modal-close");

  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  async function copyTextToClipboard(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const tmp = document.createElement("input");
      tmp.value = text;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      document.body.removeChild(tmp);
      showToast(successMsg);
    }
  }

  function copyEmailToClipboard() {
    copyTextToClipboard(data.profile.email, getContent().ui.copied);
  }

  function copyPhoneToClipboard() {
    copyTextToClipboard(data.profile.phone, getContent().ui.copiedPhone);
  }

  function applyTheme(theme) {
    state.theme = theme;
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio_theme", theme);
  }

  function getContent() {
    return data.i18n[state.lang] || data.i18n.ko;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Format text cleanly: escape HTML and preserve intentional line breaks (\n)
  function formatSentences(str) {
    if (!str) return "";
    const normalized = String(str).replace(/<br\s*\/?>/gi, "\n");
    const safe = escapeHtml(normalized);
    return safe
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean)
      .join("<br />");
  }

  function renderStaticI18n(t) {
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

  function renderHero(t) {
    document.getElementById("brand-name").textContent = data.profile.brand;
    document.getElementById("hero-eyebrow").textContent = t.hero.eyebrow;
    document.getElementById("hero-year").textContent = t.hero.year;
    document.getElementById("hero-title").innerHTML = formatSentences(t.hero.title);
    document.getElementById("hero-subtitle").innerHTML = formatSentences(t.hero.subtitle);

    const heroFooter = document.getElementById("hero-card-footer");
    const socialRows = data.profile.socials
      .filter((s) => s.url)
      .map(
        (s) => `
        <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="hero-link-row">
          <span class="hero-link-left">
            <span class="hero-link-badge">${s.label}</span>
            <span class="hero-link-text">${s.displayUrl || s.handle}</span>
          </span>
          <span class="hero-link-arrow" aria-hidden="true">↗</span>
        </a>`
      )
      .join("");

    heroFooter.innerHTML = socialRows;

    document.getElementById("monolith-status").textContent = t.hero.monolith.status;
    document.getElementById("monolith-name").textContent = t.hero.monolith.name;
    document.getElementById("monolith-role").textContent = t.hero.monolith.role;

    const detailsEl = document.getElementById("monolith-details");
    const m = t.hero.monolith;
    detailsEl.innerHTML = `
      <div class="monolith-section">
        <span class="monolith-section-title">${m.careerTitle}</span>
        <ul class="monolith-list">
          ${m.career.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="monolith-section monolith-award-section">
        <span class="monolith-section-title">${m.awardTitle}</span>
        <ul class="monolith-awards">
          ${m.awards.map((award) => `<li><span class="award-icon" aria-hidden="true">🏆</span><span>${award}</span></li>`).join("")}
        </ul>
      </div>
      <div class="monolith-section monolith-contact-section">
        <span class="monolith-section-title">${m.contactTitle}</span>
        <div class="monolith-contact-list">
          <button type="button" class="monolith-contact-row" id="monolith-copy-email" title="${t.ui.copyEmail}">
            <span class="monolith-contact-left">
              <span class="monolith-contact-label">Email</span>
              <span class="monolith-contact-val">${data.profile.email}</span>
            </span>
            <span class="monolith-contact-action">${t.ui.copyEmail}</span>
          </button>
          <button type="button" class="monolith-contact-row" id="monolith-copy-phone" title="${t.ui.copyPhone}">
            <span class="monolith-contact-left">
              <span class="monolith-contact-label">Tel</span>
              <span class="monolith-contact-val">${data.profile.phone}</span>
            </span>
            <span class="monolith-contact-action">${t.ui.copyPhone}</span>
          </button>
        </div>
      </div>`;

    document.getElementById("monolith-copy-email").addEventListener("click", copyEmailToClipboard);
    document.getElementById("monolith-copy-phone").addEventListener("click", copyPhoneToClipboard);
  }

  function renderAbout(t) {
    document.getElementById("about-tag").textContent = t.about.tag;
    document.getElementById("about-lead").innerHTML = formatSentences(t.about.lead);
    document.getElementById("about-paragraphs").innerHTML = t.about.paragraphs
      .map((p) => `<p>${formatSentences(p)}</p>`)
      .join("");

    document.getElementById("about-keywords").innerHTML = t.about.keywords
      .map((kw) => `<span class="keyword-chip">${kw}</span>`)
      .join("");

    document.getElementById("principles-list").innerHTML = t.about.principles
      .map(
        (item) => `
        <article class="card principle-card reveal">
          <div class="principle-top">
            <span class="pill pill-solid">${item.index}</span>
            <span class="mono-tag">${item.badge}</span>
          </div>
          <h3 class="principle-title">${item.title}</h3>
          <p class="principle-desc">${formatSentences(item.desc)}</p>
        </article>`
      )
      .join("");
  }

  function renderSkills(t) {
    const grid = document.getElementById("skills-grid");
    grid.innerHTML = t.skills
      .map(
        (group) => `
        <article class="card skill-card reveal">
          <div class="skill-card-head">
            <div>
              <h3 class="skill-category">${group.category}</h3>
              <span class="skill-caption">${group.caption}</span>
            </div>
          </div>
          <ul class="skill-list">
            ${group.items
              .map((skill) => {
                const score = Math.max(0, Math.min(10, Number(skill.level) || 0));
                const percent = score * 10;
                return `
                  <li class="skill-item">
                    <div class="skill-top">
                      <span class="skill-name">${skill.name}</span>
                      <span class="skill-level-label">${score} / 10</span>
                    </div>
                    <div class="skill-bar" role="progressbar" aria-valuenow="${score}" aria-valuemin="0" aria-valuemax="10" aria-label="${skill.name} ${score} out of 10">
                      <span class="skill-bar-fill" style="width: ${percent}%"></span>
                    </div>
                    <p class="skill-note">${skill.note}</p>
                  </li>`;
              })
              .join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  function renderProjectFilters(t) {
    const categories = ["All", ...new Set(t.projects.map((p) => p.category))];
    if (!categories.includes(state.activeProjectCategory)) {
      state.activeProjectCategory = "All";
    }

    const bar = document.getElementById("project-filters");
    bar.innerHTML = categories
      .map((cat) => {
        const label = cat === "All" ? t.ui.allFilter : cat;
        const active = cat === state.activeProjectCategory;
        const count =
          cat === "All"
            ? t.projects.length
            : t.projects.filter((p) => p.category === cat).length;
        return `
          <button
            type="button"
            class="filter-btn ${active ? "is-active" : ""}"
            role="tab"
            aria-selected="${active}"
            data-category="${cat}"
          >
            <span>${label}</span>
            <span class="filter-count">${count}</span>
          </button>`;
      })
      .join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeProjectCategory = btn.getAttribute("data-category");
        renderProjectFilters(getContent());
        renderProjects(getContent());
        observeReveals();
      });
    });
  }

  function renderProjects(t) {
    const filtered =
      state.activeProjectCategory === "All"
        ? t.projects
        : t.projects.filter((p) => p.category === state.activeProjectCategory);

    document.getElementById("projects-count").textContent =
      `${filtered.length}${t.ui.projectCountSuffix}`;

    const grid = document.getElementById("projects-grid");
    grid.innerHTML = filtered
      .map(
        (proj) => `
        <article class="card project-card ${proj.featured ? "project-card-featured" : ""} reveal" data-project-id="${proj.id}" tabindex="0" role="button" aria-label="${proj.title} ${t.ui.viewDetails}">
          <div class="project-card-banner ${proj.featured ? "is-dark" : ""}">
            <div class="project-banner-left">
              <span class="project-index">${proj.index}</span>
              <span class="project-category-pill">${proj.category}</span>
            </div>
            <span class="project-period">${proj.period}</span>
          </div>

          <div class="project-card-body">
            <h3 class="project-title">${proj.title}</h3>
            <p class="project-summary">${formatSentences(proj.summary)}</p>

            <div class="project-info-box">
              <div class="project-info-row">
                <span class="info-key">${t.ui.roleLabel}</span>
                <span class="info-val">${proj.role}</span>
              </div>
              <div class="project-info-row">
                <span class="info-key">${t.ui.resultLabel}</span>
                <span class="info-val">${proj.keyPoint}</span>
              </div>
            </div>

            <div class="project-tags">
              ${proj.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
            </div>
          </div>

          <div class="project-card-foot">
            <span class="project-cta">${t.ui.viewDetails} <span aria-hidden="true">→</span></span>
            <div class="project-quick-links">
              ${
                proj.githubUrl
                  ? `<a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer" class="mini-link" data-stop-modal="true">GitHub ↗</a>`
                  : ""
              }
              ${
                proj.slidesUrl
                  ? `<a href="${proj.slidesUrl}" target="_blank" rel="noopener noreferrer" class="mini-link" data-stop-modal="true">Slides ↗</a>`
                  : ""
              }
              ${
                proj.demoUrl
                  ? `<a href="${proj.demoUrl}" target="_blank" rel="noopener noreferrer" class="mini-link mini-link-solid" data-stop-modal="true">Live ↗</a>`
                  : ""
              }
            </div>
          </div>
        </article>`
      )
      .join("");

    grid.querySelectorAll("[data-stop-modal='true']").forEach((link) => {
      link.addEventListener("click", (e) => e.stopPropagation());
    });

    grid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openProjectModal(card.getAttribute("data-project-id"));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderExperienceFilters(t) {
    const categories = ["All", ...new Set(t.experience.map((e) => e.type))];
    if (!categories.includes(state.activeExperienceCategory)) {
      state.activeExperienceCategory = "All";
    }

    const bar = document.getElementById("experience-filters");
    bar.innerHTML = categories
      .map((cat) => {
        const label = cat === "All" ? t.ui.allFilter : cat;
        const active = cat === state.activeExperienceCategory;
        const count =
          cat === "All"
            ? t.experience.length
            : t.experience.filter((e) => e.type === cat).length;
        return `
          <button
            type="button"
            class="filter-btn ${active ? "is-active" : ""}"
            role="tab"
            aria-selected="${active}"
            data-category="${cat}"
          >
            <span>${label}</span>
            <span class="filter-count">${count}</span>
          </button>`;
      })
      .join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeExperienceCategory = btn.getAttribute("data-category");
        renderExperienceFilters(getContent());
        renderExperience(getContent());
        observeReveals();
      });
    });
  }

  function renderExperience(t) {
    const filtered =
      state.activeExperienceCategory === "All"
        ? t.experience
        : t.experience.filter((e) => e.type === state.activeExperienceCategory);

    document.getElementById("experience-count").textContent =
      `${filtered.length}${t.ui.experienceCountSuffix}`;

    const grid = document.getElementById("experience-grid");
    grid.innerHTML = filtered
      .map(
        (item) => `
        <article class="card exp-card reveal">
          <div class="exp-card-top">
            <span class="pill pill-outline">${item.type}</span>
            <span class="exp-period">${item.period}</span>
          </div>
          <h3 class="exp-title">${item.title}</h3>
          <p class="exp-org">${item.org}</p>
          <p class="exp-desc">${formatSentences(item.desc)}</p>
          <ul class="exp-points">
            ${item.points.map((pt) => `<li>${pt}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  function renderActivityFilters(t) {
    const categories = ["All", ...new Set(t.activities.map((a) => a.category))];
    if (!categories.includes(state.activeActivityCategory)) {
      state.activeActivityCategory = "All";
    }

    const bar = document.getElementById("activity-filters");
    bar.innerHTML = categories
      .map((cat) => {
        const label = cat === "All" ? t.ui.allFilter : cat;
        const active = cat === state.activeActivityCategory;
        const count =
          cat === "All"
            ? t.activities.length
            : t.activities.filter((a) => a.category === cat).length;
        return `
          <button
            type="button"
            class="filter-btn ${active ? "is-active" : ""}"
            role="tab"
            aria-selected="${active}"
            data-category="${cat}"
          >
            <span>${label}</span>
            <span class="filter-count">${count}</span>
          </button>`;
      })
      .join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeActivityCategory = btn.getAttribute("data-category");
        renderActivityFilters(getContent());
        renderActivities(getContent());
        observeReveals();
      });
    });
  }

  function renderActivities(t) {
    const filtered =
      state.activeActivityCategory === "All"
        ? t.activities
        : t.activities.filter((a) => a.category === state.activeActivityCategory);

    document.getElementById("activities-count").textContent =
      `${filtered.length}${t.ui.activityCountSuffix}`;

    const grid = document.getElementById("activities-grid");
    grid.innerHTML = filtered
      .map(
        (act) => `
        <article class="card activity-card reveal" data-activity-id="${act.id}" tabindex="0" role="button" aria-label="${act.title} ${t.ui.viewDetails}">
          <div class="activity-top">
            <span class="pill pill-outline">${act.category}</span>
            <span class="exp-period">${act.period}</span>
          </div>
          <h3 class="activity-title">${act.title}</h3>
          <p class="activity-org">${act.org}</p>
          <p class="activity-summary">${formatSentences(act.summary)}</p>
          <div class="activity-foot">
            <span class="project-cta">${t.ui.viewDetails} <span aria-hidden="true">→</span></span>
          </div>
        </article>`
      )
      .join("");

    grid.querySelectorAll(".activity-card").forEach((card) => {
      const open = () => openActivityModal(card.getAttribute("data-activity-id"));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderContact(t) {
    document.getElementById("contact-title").innerHTML = formatSentences(t.contact.title);
    document.getElementById("contact-desc").innerHTML = formatSentences(t.contact.desc);

    const emailLink = document.getElementById("contact-email-link");
    emailLink.href = `mailto:${data.profile.email}`;
    emailLink.textContent = data.profile.email;

    document.getElementById("copy-email-btn").textContent = t.ui.copyEmail;
    const mailtoBtn = document.getElementById("contact-mailto-btn");
    mailtoBtn.href = `mailto:${data.profile.email}`;
    mailtoBtn.textContent = `${t.ui.sendEmail} ↗`;

    const phoneLink = document.getElementById("contact-phone-link");
    phoneLink.href = `tel:${data.profile.phone.replace(/[^0-9+]/g, "")}`;
    phoneLink.textContent = data.profile.phone;
    document.getElementById("copy-phone-btn").textContent = t.ui.copyPhone;

    const linksEl = document.getElementById("contact-links");
    linksEl.innerHTML = data.profile.socials
      .filter((s) => s.url)
      .map((s) => {
        const desc = state.lang === "ko" ? s.descKo : s.descEn;
        return `
          <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="contact-card contact-social-card">
            <div class="contact-social-top">
              <span class="mono-label">${s.label.toUpperCase()}</span>
              <span class="social-arrow" aria-hidden="true">↗</span>
            </div>
            <strong class="contact-social-handle">${s.handle}</strong>
            <span class="contact-social-desc">${desc || ""}</span>
          </a>`;
      })
      .join("");

    document.getElementById("footer-copy").textContent = t.ui.footerCopy;
    document.getElementById("back-to-top").textContent = t.ui.backToTop;
  }

  function showModal() {
    modalEl.classList.add("is-open");
    modalEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function openProjectModal(projectId) {
    const t = getContent();
    const project = t.projects.find((p) => p.id === projectId);
    if (!project) return;

    state.modalState = { type: "project", id: projectId };
    document.getElementById("modal-meta").textContent = `${project.index} · ${project.category} · ${project.period}`;
    document.getElementById("modal-title").textContent = project.title;
    document.getElementById("modal-summary").innerHTML = formatSentences(project.summary);

    document.getElementById("modal-tags").innerHTML = project.tags
      .map((tag) => `<span class="tag">${tag}</span>`)
      .join("");

    let sectionsHtml = `
      <div class="modal-block">
        <h4 class="modal-heading">${t.modal.role}</h4>
        <p>${project.role}</p>
      </div>
      <div class="modal-block">
        <h4 class="modal-heading">${t.modal.highlights}</h4>
        <ul class="modal-list">${project.highlights.map((l) => `<li>${l}</li>`).join("")}</ul>
      </div>`;

    if (project.feedback && project.feedback.length > 0) {
      sectionsHtml += `
        <div class="modal-block">
          <h4 class="modal-heading">${t.modal.feedback}</h4>
          <ul class="modal-list">${project.feedback.map((l) => `<li>${l}</li>`).join("")}</ul>
        </div>`;
    }
    document.getElementById("modal-sections").innerHTML = sectionsHtml;

    const actions = [];
    if (project.githubUrl) {
      actions.push(
        `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${t.modal.github} ↗</a>`
      );
    }
    if (project.slidesUrl) {
      actions.push(
        `<a href="${project.slidesUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">${t.modal.slides} ↗</a>`
      );
    }
    if (project.demoUrl) {
      actions.push(
        `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">${t.modal.demo} ↗</a>`
      );
    }
    if (project.notionUrl) {
      actions.push(
        `<a href="${project.notionUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">${t.modal.notion} ↗</a>`
      );
    }
    document.getElementById("modal-actions").innerHTML = actions.join("");
    showModal();
  }

  function openActivityModal(activityId) {
    const t = getContent();
    const act = t.activities.find((a) => a.id === activityId);
    if (!act) return;

    state.modalState = { type: "activity", id: activityId };
    document.getElementById("modal-meta").textContent = `${act.category} · ${act.period}`;
    document.getElementById("modal-title").textContent = act.title;
    document.getElementById("modal-summary").textContent = `${act.org} — ${act.summary}`;
    document.getElementById("modal-tags").innerHTML = `<span class="tag">${act.category}</span><span class="tag">${act.period}</span>`;

    document.getElementById("modal-sections").innerHTML = `
      <div class="modal-block">
        <h4 class="modal-heading">${t.modal.activityTasks}</h4>
        <ul class="modal-list">${act.tasks.map((l) => `<li>${l}</li>`).join("")}</ul>
      </div>
      <div class="modal-block">
        <h4 class="modal-heading">${t.modal.activityReview}</h4>
        <p>${formatSentences(act.review)}</p>
      </div>`;

    document.getElementById("modal-actions").innerHTML = act.notionUrl
      ? `<a href="${act.notionUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${t.modal.notion} ↗</a>`
      : "";
    showModal();
  }

  function closeModal() {
    state.modalState = null;
    modalEl.classList.remove("is-open");
    modalEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  let revealObserver = null;
  function observeReveals() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        revealObserver.observe(el);
      }
    });
  }

  function renderAll() {
    const t = getContent();
    htmlEl.lang = state.lang;
    langToggleBtn.textContent = state.lang === "ko" ? "EN" : "KR";

    renderStaticI18n(t);
    renderHero(t);
    renderAbout(t);
    renderSkills(t);
    renderProjectFilters(t);
    renderProjects(t);
    renderExperienceFilters(t);
    renderExperience(t);
    renderActivityFilters(t);
    renderActivities(t);
    renderContact(t);

    if (state.modalState) {
      if (state.modalState.type === "project") {
        openProjectModal(state.modalState.id);
      } else {
        openActivityModal(state.modalState.id);
      }
    }

    observeReveals();
  }

  // Event Listeners
  langToggleBtn.addEventListener("click", () => {
    state.lang = state.lang === "ko" ? "en" : "ko";
    localStorage.setItem("portfolio_lang", state.lang);
    renderAll();
  });

  themeToggleBtn.addEventListener("click", () => {
    applyTheme(state.theme === "light" ? "dark" : "light");
  });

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

  document.getElementById("copy-email-btn").addEventListener("click", copyEmailToClipboard);
  document.getElementById("copy-phone-btn").addEventListener("click", copyPhoneToClipboard);

  document.querySelectorAll('a[href="#top"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  modalCloseBtn.addEventListener("click", closeModal);
  modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalEl.classList.contains("is-open")) {
      closeModal();
    }
  });

  // Active Navigation Highlight on Scroll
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
        const active = link.getAttribute("href") === `#${currentId}`;
        link.classList.toggle("is-active", active);
      });
    },
    { passive: true }
  );

  // Initialize
  applyTheme(state.theme);
  renderAll();
})();
