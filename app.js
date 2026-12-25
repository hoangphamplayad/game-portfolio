(() => {
  const games = window.PORTFOLIO_GAMES || [];
  const featuredGames = games.filter((g) => g.featured);
  const moreGames = games.filter((g) => !g.featured);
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
      all: "Tất cả",
      featured: "Game nổi bật",
      moreGames: "Các game khác",
      downloadsSuffix: "lượt tải",
      openStore: "Xem trên Store ↗",
      openYoutube: "Xem YouTube Demo ▶",
      watchDemo: "▶ Demo",
      noRealMoney: "Không cờ bạc tiền thật, chỉ dùng xu ảo · Kiếm tiền bằng quảng cáo",
      privacy: "Trang này ghi nhận lượt truy cập (địa chỉ IP, vị trí ước lượng, thiết bị, nguồn truy cập)."
    },
    en: {
      badge: "Senior Unity Developer · Game Development Team Lead",
      subtitle:
        "A curated showcase of commercial mobile games & interactive projects shipped across 8+ years at DCD Games, Topebox, and Gameloft.",
      statGames: "Shipped Titles & Projects",
      statYears: "Years Experience",
      statStudios: "Game Studios",
      all: "All",
      featured: "Featured",
      moreGames: "More games",
      downloadsSuffix: "downloads",
      openStore: "View on Store ↗",
      openYoutube: "Watch YouTube Demo ▶",
      watchDemo: "▶ Demo",
      noRealMoney: "No real-money gambling, virtual coins only · Ad-monetized",
      privacy: "This site logs visits (IP address, approximate location, device, referrer)."
    }
  };

  function noteHtml(game) {
    return game.noRealMoney ? `<div class="game-note">${I18N[currentLang].noRealMoney}</div>` : "";
  }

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
    const companies = ["ALL", ...new Set(moreGames.map((g) => g.company).filter(Boolean))];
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

  function renderFeatured() {
    document.getElementById("featured-grid").innerHTML = featuredGames
      .map((game) => {
        const downloads = formatDownloads(game.downloads, currentLang);
        const meta = [game.company, game.genre, downloads && `<span class="downloads">${downloads}</span>`];
        return `
          <article class="featured-game">
            <div class="featured-media">
              ${game.featured.map((src) => `<img src="${src}" alt="${game.title} gameplay" />`).join("")}
            </div>
            <div class="featured-info">
              <div>
                <h3 class="featured-title">${game.title}</h3>
                <div class="game-meta">${meta.filter(Boolean).join(" · ")}</div>
                ${noteHtml(game)}
              </div>
              <a class="featured-link" href="${game.storeUrl}" target="_blank" rel="noopener noreferrer">${I18N[currentLang].openStore}</a>
            </div>
          </article>`;
      })
      .join("");
  }

  function renderGames() {
    const grid = document.getElementById("games-grid");
    const filtered =
      currentFilter === "ALL"
        ? moreGames
        : moreGames.filter((g) => g.company === currentFilter);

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
        ? `<span class="downloads">${isDownloadCount ? "⬇ " : ""}${downloadsText}</span>`
        : "";

      const primaryCta = hasStore
        ? `<span class="cta">${I18N[currentLang].openStore}</span>`
        : `<span class="cta">${I18N[currentLang].openYoutube}</span>`;

      const secondaryDemo =
        hasStore && hasYoutube
          ? `<span class="secondary-demo-link" data-demo-url="${game.youtubeUrl}">${I18N[currentLang].watchDemo}</span>`
          : "";

      card.innerHTML = `
        <div class="game-icon-wrap">${iconHtml}</div>
        <div class="card-info">
          <div class="game-title">${game.title}</div>
          <div class="game-meta">${[game.company, game.genre].filter(Boolean).join(" · ")}</div>
          ${noteHtml(game)}
          <div class="card-footer">
            ${downloadsHtml}
            ${primaryCta}
            ${secondaryDemo}
          </div>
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

    renderFeatured();
    renderFilters();
    renderGames();
  }

  // Init
  document.getElementById("stat-games").textContent = `${games.length}+`;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  applyLanguage(currentLang);

  // Notify the owner once per tab; the hostname check keeps local previews silent
  if (location.hostname === "hoangphamplayad.github.io" && !sessionStorage.getItem("visited")) {
    sessionStorage.setItem("visited", "1");
    const ref = new URLSearchParams(location.search).get("ref");
    navigator.sendBeacon("https://portfolio-visit.hoang96work.workers.dev/", ref || document.referrer);
  }
})();
