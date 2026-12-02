(function () {
  const SUPPORTED_LANGS = ["uk", "en", "pl"];
  const STORAGE_KEY = "vp_lang";

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang && SUPPORTED_LANGS.includes(urlLang)) {
      return urlLang;
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }
    } catch (_) {}

    const nav = (navigator.language || "en").toLowerCase();
    if (nav.startsWith("uk")) return "uk";
    if (nav.startsWith("pl")) return "pl";
    return "en";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setText(selector, value) {
    const el = document.querySelector(selector);
    if (el) el.textContent = value;
  }

  function renderLanguage(lang) {
    const t = window.VP_LOCALES[lang] || window.VP_LOCALES.en;
    document.documentElement.lang = lang === "uk" ? "uk" : lang === "pl" ? "pl" : "en";
    document.title = t.metaTitle;

    // Update active buttons
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    // Ribbon & Header
    setText("[data-i18n='ribbon.partOf']", t.ribbon.partOf);
    setText("[data-i18n='ribbon.active4th']", t.ribbon.active4th);
    setText("[data-i18n='ribbon.initiative']", t.ribbon.initiative);
    setText("[data-i18n='ribbon.grantBadge']", t.ribbon.grantBadge);
    setText("[data-i18n='brand.title']", t.brand.title);
    setText("[data-i18n='brand.sub']", t.brand.sub);

    setText("[data-i18n='nav.overview']", t.nav.overview);
    setText("[data-i18n='nav.invitation']", t.nav.invitation);
    setText("[data-i18n='nav.architecture']", t.nav.architecture);
    setText("[data-i18n='nav.programme']", t.nav.programme);
    setText("[data-i18n='nav.resources']", t.nav.resources);
    setText("[data-i18n='nav.contacts']", t.nav.contacts);

    // Hero
    setText("[data-i18n='hero.eyebrow']", t.hero.eyebrow);
    setText("[data-i18n='hero.title']", t.hero.title);
    setText("[data-i18n='hero.lead']", t.hero.lead);
    setText("[data-i18n='hero.sublead']", t.hero.sublead);
    setText("[data-i18n='hero.ctaJoin']", t.hero.ctaJoin);
    setText("[data-i18n='hero.ctaPresentation']", t.hero.ctaPresentation);
    setText("[data-i18n='hero.ctaInfographic']", t.hero.ctaInfographic);
    setText("[data-i18n='hero.cardTitle']", t.hero.cardTitle);
    setText("[data-i18n='hero.parentText']", t.hero.parentText);
    setText("[data-i18n='hero.parentLinkText']", t.hero.parentLinkText);

    // Language-specific hero CTA links (Presentation & Infographic)
    const presDoc = t.resources.docs[3];
    const infoDoc = t.resources.docs[2];
    const presBtn = document.getElementById("hero-pres-btn");
    const infoBtn = document.getElementById("hero-info-btn");
    if (presBtn && presDoc && presDoc.url) presBtn.href = presDoc.url;
    if (infoBtn && infoDoc && infoDoc.url) infoBtn.href = infoDoc.url;

    const metricsEl = document.getElementById("hero-metrics");
    if (metricsEl) {
      metricsEl.innerHTML = t.hero.metrics
        .map(
          (m) => `
          <div class="metric-box">
            <div class="metric-value">${escapeHtml(m.value)}</div>
            <div class="metric-label">${escapeHtml(m.label)}</div>
          </div>`
        )
        .join("");
    }

    // Official Consortium Invitation (10 points)
    setText("[data-i18n='invitation.kicker']", t.invitation.kicker);
    setText("[data-i18n='invitation.title']", t.invitation.title);
    setText("[data-i18n='invitation.footNote']", t.invitation.footNote);
    setText("[data-i18n='invitation.cta']", t.invitation.cta);

    const copyInvBtn = document.getElementById("copy-invitation-btn");
    if (copyInvBtn) {
      copyInvBtn.textContent = t.invitation.copyBtn;
      copyInvBtn.dataset.copyLabel = t.invitation.copyBtn;
      copyInvBtn.dataset.copiedLabel = t.invitation.copiedBtn;
      copyInvBtn.dataset.lang = lang;
    }

    const invListEl = document.getElementById("invitation-list");
    if (invListEl) {
      invListEl.innerHTML = t.invitation.points
        .map(
          (point, idx) => `
          <li class="invitation-item">
            <span class="invitation-num">${String(idx + 1).padStart(2, "0")}</span>
            <p>${escapeHtml(point)}</p>
          </li>`
        )
        .join("");
    }

    // Architecture
    setText("[data-i18n='architecture.kicker']", t.architecture.kicker);
    setText("[data-i18n='architecture.title']", t.architecture.title);
    setText("[data-i18n='architecture.desc']", t.architecture.desc);

    const blocksEl = document.getElementById("arch-blocks");
    if (blocksEl) {
      blocksEl.innerHTML = t.architecture.blocks
        .map(
          (b) => `
          <article class="block-card">
            <span class="block-num">${escapeHtml(b.num)}</span>
            <h3>${escapeHtml(b.title)}</h3>
            <p>${escapeHtml(b.text)}</p>
          </article>`
        )
        .join("");
    }

    const archCardsEl = document.getElementById("arch-cards");
    if (archCardsEl) {
      archCardsEl.innerHTML = t.architecture.cards
        .map(
          (c) => `
          <article class="info-card">
            <h3>${escapeHtml(c.title)}</h3>
            <p>${escapeHtml(c.text)}</p>
            <div class="tag-row">
              ${c.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
            </div>
          </article>`
        )
        .join("");
    }

    // Programme
    setText("[data-i18n='programme.kicker']", t.programme.kicker);
    setText("[data-i18n='programme.title']", t.programme.title);
    setText("[data-i18n='programme.desc']", t.programme.desc);
    setText("[data-i18n='programme.tShapedTitle']", t.programme.tShapedTitle);
    setText("[data-i18n='programme.tShapedText']", t.programme.tShapedText);

    const tracksEl = document.getElementById("programme-tracks");
    if (tracksEl) {
      tracksEl.innerHTML = t.programme.tracks
        .map(
          (tr) => `
          <article class="track-card">
            <span class="track-badge">${escapeHtml(tr.badge)}</span>
            <h3>${escapeHtml(tr.title)}</h3>
            <p>${escapeHtml(tr.text)}</p>
          </article>`
        )
        .join("");
    }

    const yearsEl = document.getElementById("programme-years");
    if (yearsEl) {
      yearsEl.innerHTML = t.programme.yearCards
        .map(
          (y) => `
          <article class="info-card">
            <h3>${escapeHtml(y.title)}</h3>
            <p>${escapeHtml(y.text)}</p>
          </article>`
        )
        .join("");
    }

    // Infrastructure
    setText("[data-i18n='infrastructure.kicker']", t.infrastructure.kicker);
    setText("[data-i18n='infrastructure.title']", t.infrastructure.title);
    setText("[data-i18n='infrastructure.desc']", t.infrastructure.desc);

    const infraEl = document.getElementById("infra-cards");
    if (infraEl) {
      infraEl.innerHTML = t.infrastructure.cards
        .map(
          (c) => `
          <article class="info-card">
            <h3>${escapeHtml(c.title)}</h3>
            <p>${escapeHtml(c.text)}</p>
            <div class="tag-row">
              ${c.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
            </div>
          </article>`
        )
        .join("");
    }

    // Resources (Docs + Infographic + Videos)
    setText("[data-i18n='resources.kicker']", t.resources.kicker);
    setText("[data-i18n='resources.title']", t.resources.title);
    setText("[data-i18n='resources.desc']", t.resources.desc);
    setText("[data-i18n='resources.infographicTitle']", t.resources.infographicTitle);
    setText("[data-i18n='resources.infographicCaption']", t.resources.infographicCaption);
    setText("[data-i18n='resources.openFull']", t.resources.openFull);
    setText("[data-i18n='resources.videosTitle']", t.resources.videosTitle);

    const infoImg = document.getElementById("infographic-img");
    const infoImgLink = document.getElementById("infographic-img-link");
    const infoFullLink = document.getElementById("infographic-full-link");
    if (infoDoc && infoDoc.url) {
      if (infoImg) {
        infoImg.src = infoDoc.url;
        infoImg.alt = infoDoc.title;
      }
      if (infoImgLink) infoImgLink.href = infoDoc.url;
      if (infoFullLink) infoFullLink.href = infoDoc.url;
    }

    const docsEl = document.getElementById("docs-grid");
    if (docsEl) {
      docsEl.innerHTML = t.resources.docs
        .map((doc) => {
          const actions = doc.isMd
            ? `
              <a class="btn btn-primary" href="${escapeHtml(doc.readUrl)}">${escapeHtml(t.resources.readBtn)}</a>
              <a class="btn btn-outline" href="${escapeHtml(doc.rawUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.resources.rawMdBtn)}</a>
            `
            : `
              <a class="btn btn-outline" href="${escapeHtml(doc.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.resources.openBtn)} ↗</a>
            `;
          return `
            <article class="doc-card">
              <div>
                <span class="doc-type ${doc.isMd ? "is-md" : ""}">${escapeHtml(doc.type)}</span>
                <h3>${escapeHtml(doc.title)}</h3>
                <p>${escapeHtml(doc.desc)}</p>
              </div>
              <div class="doc-actions">${actions}</div>
            </article>
          `;
        })
        .join("");
    }

    const videosEl = document.getElementById("video-grid");
    if (videosEl) {
      const isFileProtocol = window.location.protocol === "file:";
      videosEl.innerHTML = t.resources.videos
        .map(
          (v) => `
          <article class="video-card">
            <div class="video-embed-box" data-yt-id="${escapeHtml(v.id)}" data-yt-url="${escapeHtml(v.url)}">
              <button type="button" class="video-thumb-btn" aria-label="Play ${escapeHtml(v.title)}">
                <img src="https://i.ytimg.com/vi/${escapeHtml(v.id)}/hqdefault.jpg" alt="${escapeHtml(v.title)}" loading="lazy" />
                <span class="video-play-circle" aria-hidden="true"></span>
              </button>
            </div>
            <div class="video-meta">
              <h4>${escapeHtml(v.title)}</h4>
              <a class="video-ext" href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.resources.watchOnYt)}</a>
            </div>
          </article>`
        )
        .join("");

      const fileNoteEl = document.getElementById("video-file-note");
      if (fileNoteEl) {
        fileNoteEl.hidden = !isFileProtocol;
        fileNoteEl.textContent = t.resources.fileProtocolNote || "";
      }

      videosEl.querySelectorAll(".video-thumb-btn").forEach((btn) => {
        btn.addEventListener("click", function () {
          const box = btn.closest(".video-embed-box");
          const ytId = box && box.dataset.ytId;
          const ytUrl = box && box.dataset.ytUrl;
          if (!ytId) return;

          if (isFileProtocol && ytUrl) {
            window.open(ytUrl, "_blank", "noopener,noreferrer");
            return;
          }

          box.innerHTML = `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(
            ytId
          )}?autoplay=1&rel=0" title="YouTube video player" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
        });
      });
    }

    // Contacts & Footer
    setText("[data-i18n='contacts.title']", t.contacts.title);
    setText("[data-i18n='contacts.desc']", t.contacts.desc);
    setText("[data-i18n='contacts.emailLabel']", t.contacts.emailLabel);
    setText("[data-i18n='contacts.telegramLabel']", t.contacts.telegramLabel);

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.textContent = t.contacts.copyBtn;
      copyBtn.dataset.copiedLabel = t.contacts.copiedBtn;
      copyBtn.dataset.copyLabel = t.contacts.copyBtn;
    }

    setText("[data-i18n='footer.copy']", t.footer.copy);
    setText("[data-i18n='footer.active4th']", t.footer.active4th);
    setText("[data-i18n='footer.vpSite']", t.footer.vpSite);
  }

  function updateUrlLang(lang) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url.toString());
    } catch (_) {}
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
  }

  document.addEventListener("DOMContentLoaded", function () {
    const initialLang = detectInitialLang();
    renderLanguage(initialLang);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const lang = btn.dataset.lang;
        if (!SUPPORTED_LANGS.includes(lang)) return;
        updateUrlLang(lang);
        renderLanguage(lang);
      });
    });

    // Mobile menu toggle
    const menuBtn = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", function () {
        const open = navLinks.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", function () {
          navLinks.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Copy invitation text
    const copyInvBtn = document.getElementById("copy-invitation-btn");
    if (copyInvBtn) {
      copyInvBtn.addEventListener("click", async function () {
        const currentLang = copyInvBtn.dataset.lang || "en";
        const t = window.VP_LOCALES[currentLang] || window.VP_LOCALES.en;
        const fullText = [
          t.invitation.title,
          "",
          ...t.invitation.points.map((p, i) => `${i + 1}. ${p}`),
          "",
          t.invitation.footNote
        ].join("\n");

        try {
          await navigator.clipboard.writeText(fullText);
          copyInvBtn.textContent = copyInvBtn.dataset.copiedLabel || "Copied!";
          setTimeout(() => {
            copyInvBtn.textContent = copyInvBtn.dataset.copyLabel || "Copy Invitation Text";
          }, 1800);
        } catch (_) {}
      });
    }

    // Copy email
    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async function () {
        const email = "kontsevoi.serhii@edu.kpi.ua";
        try {
          await navigator.clipboard.writeText(email);
          copyBtn.textContent = copyBtn.dataset.copiedLabel || "Copied!";
          setTimeout(() => {
            copyBtn.textContent = copyBtn.dataset.copyLabel || "Copy";
          }, 1800);
        } catch (_) {
          window.location.href = "mailto:" + email;
        }
      });
    }
  });
})();
