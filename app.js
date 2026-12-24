(() => {
  const games = window.PORTFOLIO_GAMES || [];
  let currentLang = "en";
  let currentFilter = "ALL";

  const I18N = {
    vi: {
      badge: "Senior Unity Developer · Game Development Team Lead",
      subtitle:
        "Tổng hợp các tựa game thương mại & dự án tiêu biểu đã phát triển trong hơn 8 năm làm việc tại DCD Games, Topebox và Gameloft.",
      statGames: "Tựa game & Dự án",
      statYears: "Năm kinh nghiệm",
      statStudios: "Game Studios",
      legendStore: "Mở trên Store",
      legendYoutube: "Xem YouTube Demo",
      footerNote: "Bấm vào từng game để mở trực tiếp trang Store hoặc video YouTube Demo.",
      all: "Tất cả",
      downloadsSuffix: "lượt tải",
      openStore: "Xem trên Store ↗",
      openYoutube: "Xem YouTube Demo ▶",
      watchDemo: "▶ Demo"
    },
    en: {
      badge: "Senior Unity Developer · Game Development Team Lead",
      subtitle:
        "A curated showcase of commercial mobile games & interactive projects shipped across 8+ years at DCD Games, Topebox, and Gameloft.",
      statGames: "Shipped Titles & Projects",
      statYears: "Years Experience",
      statStudios: "Game Studios",
      legendStore: "Opens Store Page",
      legendYoutube: "Opens YouTube Demo",
      footerNote: "Click any game card to open its Store page or YouTube Demo video.",
      all: "All",
      downloadsSuffix: "downloads",
      openStore: "View on Store ↗",
      openYoutube: "Watch YouTube Demo ▶",
      watchDemo: "▶ Demo"
    }
  };

  function getInitials(title) {
    return title
      .split(/[\s:&!-]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("");
  }

  function formatDownloads(downloads, lang) {
    if (!downloads) return "";
    // If it already contains letters like "In Production" or "Global Ads", display as-is
    if (/^[0-9.,]+[KMBkmb+]+$/.test(downloads.trim())) {
      return `${downloads} ${I18N[lang].downloadsSuffix}`;
    }
    return downloads;
  }

  function renderFilters() {
    const group = document.getElementById("filter-group");
    const companies = ["ALL", ...new Set(games.map((g) => g.company).filter(Boolean))];
    group.innerHTML = "";

    companies.forEach((company) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-btn${currentFilter === company ? " active" : ""}`;
      btn.textContent = company === "ALL" ? I18N[currentLang].all : company;
      btn.addEventListener("click", () => {
        currentFilter = company;
        renderFilters();
        renderGames();
      });
      group.appendChild(btn);
    });
  }

  function renderGames() {
    const grid = document.getElementById("games-grid");
    const filtered =
      currentFilter === "ALL"
        ? games
        : games.filter((g) => g.company === currentFilter);

    grid.innerHTML = "";

    filtered.forEach((game) => {
      const hasStore = Boolean(game.storeUrl && game.storeUrl.trim());
      const hasYoutube = Boolean(game.youtubeUrl && game.youtubeUrl.trim());
      const targetUrl = hasStore ? game.storeUrl : hasYoutube ? game.youtubeUrl : "#";

      const card = document.createElement("a");
      card.className = "game-card";
      card.href = targetUrl;
      if (targetUrl !== "#") {
        card.target = "_blank";
        card.rel = "noopener noreferrer";
      }

      const iconHtml =
        game.icon && game.icon.trim()
          ? `<img class="game-icon" src="${game.icon}" alt="${game.title} icon" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
             <span class="game-icon-fallback" style="display:none;">${getInitials(game.title)}</span>`
          : `<span class="game-icon-fallback">${getInitials(game.title)}</span>`;

      const downloadsText = formatDownloads(game.downloads, currentLang);
      const isDownloadCount = /^[0-9.,]+[KMBkmb+]+$/.test((game.downloads || "").trim());
      const downloadsHtml = downloadsText
        ? `<div class="downloads-badge">${isDownloadCount ? "⬇ " : ""}${downloadsText}</div>`
        : "";

      const primaryCta = hasStore
        ? `<span class="cta-badge cta-store">${I18N[currentLang].openStore}</span>`
        : `<span class="cta-badge cta-youtube">${I18N[currentLang].openYoutube}</span>`;

      const secondaryDemo =
        hasStore && hasYoutube
          ? `<span class="secondary-demo-link" data-demo-url="${game.youtubeUrl}">${I18N[currentLang].watchDemo}</span>`
          : "";

      card.innerHTML = `
        <div class="card-top">
          <div class="game-icon-wrap">${iconHtml}</div>
          <div class="card-info">
            <div class="game-title">${game.title}</div>
            <div class="game-meta">
              <span class="tag tag-company">${game.company}</span>
              ${game.genre ? `<span class="tag">${game.genre}</span>` : ""}
            </div>
            ${downloadsHtml}
          </div>
        </div>
        <div class="card-footer">
          ${primaryCta}
          ${secondaryDemo}
        </div>
      `;

      // Allow clicking the secondary demo badge without triggering the main store link
      const demoBtn = card.querySelector(".secondary-demo-link");
      if (demoBtn) {
        demoBtn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          window.open(demoBtn.getAttribute("data-demo-url"), "_blank", "noopener,noreferrer");
        });
      }

      grid.appendChild(card);
    });
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[lang][key]) {
        el.textContent = I18N[lang][key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    renderFilters();
    renderGames();
  }

  // Init
  document.getElementById("stat-games").textContent = `${games.length}+`;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  applyLanguage(currentLang);
})();
