(() => {
  const {
    PORTAL_CONFIG,
    CATEGORIES,
    COVERED_CITIES,
    KPI_STRIP,
    ARTICLES,
    ELECTION_DATA,
    SOURCES,
  } = window;

  const state = {
    category: "Todas",
    city: "Todas",
    query: "",
    race: "governador",
  };

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function initThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    const root = document.documentElement;
    const saved = localStorage.getItem("cidade-livre-theme");
    if (saved === "light" || saved === "dark") {
      root.setAttribute("data-theme", saved);
    }

    function updateIcon() {
      const current = root.getAttribute("data-theme");
      const isDark =
        current === "dark" ||
        (!current && window.matchMedia("(prefers-color-scheme: dark)").matches);
      btn.setAttribute(
        "aria-label",
        isDark ? "Ativar tema claro" : "Ativar tema escuro"
      );
      btn.innerHTML = isDark
        ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>'
        : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
    }

    updateIcon();
    btn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme");
      const systemDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      const isCurrentlyDark = current === "dark" || (!current && systemDark);
      const next = isCurrentlyDark ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("cidade-livre-theme", next);
      updateIcon();
    });
  }

  function renderLeadStory() {
    const lead = ARTICLES.find((a) => a.id === PORTAL_CONFIG.leadArticleId);
    if (!lead) return;
    const el = document.getElementById("lead-story");
    el.innerHTML = `
      <button type="button" data-open-article="${escapeHtml(lead.id)}" class="lead-trigger">
        <div class="media-wrap">
          <img src="${escapeHtml(lead.image)}" alt="${escapeHtml(lead.imageCaption || lead.title)}" />
          <span class="img-badge">Imagem ilustrativa</span>
        </div>
        <div class="lead-content">
          <div class="meta-line">
            <span class="eyebrow">${escapeHtml(lead.category)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(lead.city)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(lead.date)}</span>
          </div>
          <h2 id="lead-heading" class="lead-title">${escapeHtml(lead.title)}</h2>
          <p class="lead-summary">${escapeHtml(lead.summary)}</p>
          <div class="lead-footer">
            <span>Fonte: <strong>${escapeHtml(lead.source)}</strong></span>
            <span class="read-cta">Ler resumo completo →</span>
          </div>
        </div>
      </button>
    `;
  }

  function renderSidebarBriefs() {
    const container = document.getElementById("sidebar-briefs");
    const items = PORTAL_CONFIG.sidebarPickIds
      .map((id) => ARTICLES.find((a) => a.id === id))
      .filter(Boolean);
    document.getElementById("sidebar-count").textContent = `${items.length} destaques`;
    container.innerHTML = items
      .map(
        (a) => `
        <button type="button" data-open-article="${escapeHtml(a.id)}" class="brief-item">
          <div class="meta-line" style="margin-bottom:0">
            <span class="eyebrow">${escapeHtml(a.city)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(a.date)}</span>
          </div>
          <p class="brief-headline">${escapeHtml(a.title)}</p>
          <p class="brief-source">Fonte: ${escapeHtml(a.source)}</p>
        </button>
      `
      )
      .join("");
  }

  function renderKpiStrip() {
    document.getElementById("kpi-strip").innerHTML = KPI_STRIP.map(
      (item) => `
        <div class="kpi-item">
          <p class="kpi-value tabular-nums">${escapeHtml(item.value)}</p>
          <p class="kpi-label">${escapeHtml(item.label)}</p>
        </div>
      `
    ).join("");
  }

  function renderSources() {
    document.getElementById("footer-sources").innerHTML = SOURCES.map(
      (s) => `
        <li>
          <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(s.name)}
          </a>
        </li>
      `
    ).join("");
  }

  function initCityFilters() {
    const desktopSel = document.getElementById("city-filter-desktop");
    const mobileSel = document.getElementById("city-filter-mobile");
    const tipSel = document.getElementById("tip-city");

    COVERED_CITIES.forEach((city) => {
      [desktopSel, mobileSel, tipSel].forEach((sel) => {
        const opt = document.createElement("option");
        opt.value = city;
        opt.textContent = city;
        sel.appendChild(opt);
      });
    });
    const extraOpt = document.createElement("option");
    extraOpt.value = "Outro município do Norte";
    extraOpt.textContent = "Outro município do Norte";
    tipSel.appendChild(extraOpt);

    const onCityChange = (val) => {
      state.city = val;
      desktopSel.value = val;
      mobileSel.value = val;
      renderArticles();
      renderCityPills();
    };
    desktopSel.addEventListener("change", (e) => onCityChange(e.target.value));
    mobileSel.addEventListener("change", (e) => onCityChange(e.target.value));
  }

  function initSearch() {
    const d = document.getElementById("search-input-desktop");
    const m = document.getElementById("search-input-mobile");
    const onInput = (val) => {
      state.query = val.trim().toLowerCase();
      d.value = val;
      m.value = val;
      renderArticles();
    };
    d.addEventListener("input", (e) => onInput(e.target.value));
    m.addEventListener("input", (e) => onInput(e.target.value));
  }

  function renderCategoryTabs() {
    const el = document.getElementById("category-tabs");
    el.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = cat;
      btn.className = state.category === cat ? "cat-btn active" : "cat-btn";
      btn.addEventListener("click", () => {
        state.category = cat;
        renderCategoryTabs();
        renderArticles();
      });
      el.appendChild(btn);
    });
  }

  function getFilteredArticles() {
    return ARTICLES.filter((a) => {
      const matchCat =
        state.category === "Todas" ||
        a.category === state.category ||
        a.secondaryCategory === state.category;
      const matchCity = state.city === "Todas" || a.cities.includes(state.city);
      const hay = `${a.title} ${a.summary} ${a.city} ${a.cities.join(" ")} ${a.source} ${a.actors.join(" ")} ${a.details}`.toLowerCase();
      const matchQuery = !state.query || hay.includes(state.query);
      return matchCat && matchCity && matchQuery;
    }).sort((a, b) => b.sortDate.localeCompare(a.sortDate));
  }

  function renderArticles() {
    const grid = document.getElementById("articles-grid");
    const empty = document.getElementById("empty-state");
    const countEl = document.getElementById("results-count");
    const resetBtn = document.getElementById("reset-filters-btn");

    const items = getFilteredArticles();
    const hasFilters =
      state.category !== "Todas" || state.city !== "Todas" || state.query !== "";
    resetBtn.classList.toggle("hidden", !hasFilters);

    countEl.textContent = `${items.length} ${items.length === 1 ? "reportagem" : "reportagens"}`;

    if (items.length === 0) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }

    empty.classList.add("hidden");
    grid.innerHTML = items
      .map(
        (a) => `
        <article class="article-card">
          ${
            a.image
              ? `
              <button type="button" data-open-article="${escapeHtml(a.id)}" class="media-wrap" style="border:none;padding:0;cursor:pointer;text-align:left">
                <img src="${escapeHtml(a.image)}" alt="${escapeHtml(a.imageCaption || a.title)}" loading="lazy" />
                <span class="img-badge">Ilustrativa</span>
              </button>
            `
              : `
              <div class="card-topbar">
                <span class="eyebrow">${escapeHtml(a.category)}</span>
                <span>${escapeHtml(a.date)}</span>
              </div>
            `
          }
          <div class="card-body">
            ${
              a.image
                ? `
                <div class="meta-line">
                  <span class="eyebrow">${escapeHtml(a.category)}</span>
                  <span aria-hidden="true">·</span>
                  <span>${escapeHtml(a.date)}</span>
                </div>
              `
                : ""
            }
            <button type="button" data-open-article="${escapeHtml(a.id)}" class="card-title-btn">
              <h3 class="card-title">${escapeHtml(a.title)}</h3>
            </button>
            <p class="card-summary">${escapeHtml(a.summary)}</p>
            <div class="card-footer">
              <span class="card-location">
                <strong>${escapeHtml(a.city)}</strong> · ${escapeHtml(a.source)}
              </span>
              <button type="button" data-open-article="${escapeHtml(a.id)}" class="link-btn">
                Ler →
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderCityPills() {
    document.getElementById("city-pills").innerHTML = COVERED_CITIES.map(
      (city) => {
        const count = ARTICLES.filter((a) => a.cities.includes(city)).length;
        const active = state.city === city;
        return `
          <button
            type="button"
            data-pick-city="${escapeHtml(city)}"
            class="city-pill${active ? " active" : ""}"
          >
            <span>${escapeHtml(city)}</span>
            <span class="city-pill-count tabular-nums">${count}</span>
          </button>
        `;
      }
    ).join("");
  }

  function renderElectionChart() {
    const data = ELECTION_DATA[state.race];
    document.querySelectorAll(".race-tab").forEach((btn) => {
      const active = btn.dataset.race === state.race;
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.classList.toggle("active", active);
    });

    document.getElementById("election-legend").innerHTML = `
      <span class="legend-item">
        <span class="legend-swatch" style="background:${data.colorA}"></span>
        ${escapeHtml(data.labelA)}
      </span>
      <span class="legend-item">
        <span class="legend-swatch" style="background:${data.colorB}"></span>
        ${escapeHtml(data.labelB)}
      </span>
    `;
    document.getElementById("election-state-summary").textContent =
      data.stateSummary;
    document.getElementById("election-note").textContent = data.note;

    const fmt = (n) => `${n.toFixed(1).replace(".", ",")}%`;
    document.getElementById("election-chart").innerHTML = data.rows
      .map((r) => {
        const winnerA = r.a >= r.b;
        return `
          <div class="chart-row${r.isAvg ? " is-avg" : ""}">
            <div class="chart-city-line">
              <span>${escapeHtml(r.city)}</span>
              <span class="chart-pct-mobile tabular-nums">${fmt(r.a)} × ${fmt(r.b)}</span>
            </div>
            <div class="chart-track" role="img" aria-label="${escapeHtml(r.city)}: ${escapeHtml(data.labelA)} ${fmt(r.a)} vs ${escapeHtml(data.labelB)} ${fmt(r.b)}">
              <div class="chart-bar" style="width:${r.a}%;background:${data.colorA}"></div>
              <div class="chart-bar" style="width:${r.b}%;background:${data.colorB}"></div>
            </div>
            <div class="chart-pct-desktop tabular-nums">
              <span class="${winnerA ? "winner" : ""}">${fmt(r.a)}</span>
              <span>×</span>
              <span class="${!winnerA ? "winner" : ""}">${fmt(r.b)}</span>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function openArticleModal(id) {
    const a = ARTICLES.find((item) => item.id === id);
    if (!a) return;
    const modal = document.getElementById("article-modal");
    document.getElementById("modal-eyebrow").textContent =
      `${a.category} · ${a.city} · ${a.date}`;
    document.getElementById("modal-body").innerHTML = `
      ${
        a.image
          ? `
          <figure class="modal-figure">
            <img src="${escapeHtml(a.image)}" alt="${escapeHtml(a.imageCaption || a.title)}" />
            <figcaption>${escapeHtml(a.imageCaption || "")}</figcaption>
          </figure>
        `
          : ""
      }
      <div>
        <h2 id="modal-title" class="modal-title">${escapeHtml(a.title)}</h2>
        <p class="modal-summary">${escapeHtml(a.summary)}</p>
      </div>
      <div class="modal-box">
        <p class="modal-box-title">Pontos principais apurados</p>
        <ul class="modal-list">
          ${a.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </div>
      <div>
        <p class="modal-details-title">Contexto e desdobramentos</p>
        <p class="modal-details">${escapeHtml(a.details)}</p>
      </div>
      <div>
        <p class="modal-details-title">Órgãos e lideranças citados</p>
        <div class="actor-chips">
          ${a.actors.map((actor) => `<span class="actor-chip">${escapeHtml(actor)}</span>`).join("")}
        </div>
      </div>
      <div class="modal-footer">
        <span>Fonte original: <strong>${escapeHtml(a.source)}</strong></span>
        <a href="${escapeHtml(a.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          Abrir fonte original ↗
        </a>
      </div>
    `;
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    document.getElementById("modal-close").focus();
  }

  function closeModal() {
    document.getElementById("article-modal").classList.add("hidden");
    document.body.style.overflow = "";
  }

  function resetFilters() {
    state.category = "Todas";
    state.city = "Todas";
    state.query = "";
    document.getElementById("city-filter-desktop").value = "Todas";
    document.getElementById("city-filter-mobile").value = "Todas";
    document.getElementById("search-input-desktop").value = "";
    document.getElementById("search-input-mobile").value = "";
    renderCategoryTabs();
    renderCityPills();
    renderArticles();
  }

  document.addEventListener("click", (e) => {
    const openTrigger = e.target.closest("[data-open-article]");
    if (openTrigger) {
      openArticleModal(openTrigger.dataset.openArticle);
      return;
    }

    const cityTrigger = e.target.closest("[data-pick-city]");
    if (cityTrigger) {
      const picked = cityTrigger.dataset.pickCity;
      const next = state.city === picked ? "Todas" : picked;
      state.city = next;
      document.getElementById("city-filter-desktop").value = next;
      document.getElementById("city-filter-mobile").value = next;
      renderCityPills();
      renderArticles();
      document
        .getElementById("noticias")
        .scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const raceTrigger = e.target.closest(".race-tab");
    if (raceTrigger) {
      state.race = raceTrigger.dataset.race;
      renderElectionChart();
      return;
    }

    if (e.target.id === "article-modal") {
      closeModal();
    }
  });

  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  document
    .getElementById("reset-filters-btn")
    .addEventListener("click", resetFilters);
  document
    .getElementById("empty-reset-btn")
    .addEventListener("click", resetFilters);

  document
    .getElementById("mobile-filter-toggle")
    .addEventListener("click", (e) => {
      const panel = document.getElementById("filter-controls-mobile");
      const expanded = e.currentTarget.getAttribute("aria-expanded") === "true";
      e.currentTarget.setAttribute("aria-expanded", expanded ? "false" : "true");
      panel.classList.toggle("hidden", expanded);
    });

  document.getElementById("tip-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const city = document.getElementById("tip-city").value;
    const msg = document.getElementById("tip-message").value.trim();
    const feedback = document.getElementById("tip-feedback");
    if (!msg) return;
    const preview = msg.length > 90 ? `${msg.slice(0, 90)}…` : msg;
    feedback.textContent = `Sugestão registrada localmente para ${city}: “${preview}”. Conecte este formulário ao WhatsApp, e-mail ou API/Formspree quando publicar o site.`;
    feedback.classList.remove("hidden");
    e.target.reset();
  });

  // Inicialização
  initThemeToggle();
  renderLeadStory();
  renderSidebarBriefs();
  renderKpiStrip();
  renderSources();
  initCityFilters();
  initSearch();
  renderCategoryTabs();
  renderArticles();
  renderCityPills();
  renderElectionChart();
})();
