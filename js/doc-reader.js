(function () {
  const VALID_DOCS = ["vp-dwsim", "archive-manifest"];
  const VALID_LANGS = ["uk", "en", "pl"];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function unescapeGdocMd(text) {
    return text.replace(/\\([\\`*_{}[\]()#+\-.!|>])/g, "$1");
  }

  function formatInline(raw) {
    let s = escapeHtml(unescapeGdocMd(raw));
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return s;
  }

  function markdownToHtml(md) {
    const lines = md.replace(/\r\n/g, "\n").split("\n");
    const out = [];
    let inList = false;
    let tableRows = [];

    function flushList() {
      if (inList) {
        out.push("</ul>");
        inList = false;
      }
    }

    function flushTable() {
      if (tableRows.length === 0) return;
      const rows = tableRows.map((line) =>
        line
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((cell) => cell.trim())
      );

      let html = "<table><thead><tr>";
      const header = rows[0] || [];
      header.forEach((cell) => {
        html += `<th>${formatInline(cell)}</th>`;
      });
      html += "</tr></thead><tbody>";

      for (let i = 1; i < rows.length; i++) {
        const isSep = rows[i].every((c) => /^:?-{2,}:?$/.test(c));
        if (isSep) continue;
        html += "<tr>";
        rows[i].forEach((cell) => {
          html += `<td>${formatInline(cell)}</td>`;
        });
        html += "</tr>";
      }
      html += "</tbody></table>";
      out.push(html);
      tableRows = [];
    }

    for (let i = 0; i < lines.length; i++) {
      const rawLine = lines[i];
      const trimmed = rawLine.trim();

      if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
        flushList();
        tableRows.push(trimmed);
        continue;
      } else {
        flushTable();
      }

      if (!trimmed) {
        flushList();
        continue;
      }

      const headingMatch = trimmed.match(/^(#{1,3})\s+(.*)$/);
      if (headingMatch) {
        flushList();
        const level = headingMatch[1].length;
        out.push(`<h${level}>${formatInline(headingMatch[2])}</h${level}>`);
        continue;
      }

      if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
        if (!inList) {
          out.push("<ul>");
          inList = true;
        }
        out.push(`<li>${formatInline(trimmed.slice(2))}</li>`);
        continue;
      }

      flushList();
      out.push(`<p>${formatInline(trimmed)}</p>`);
    }

    flushList();
    flushTable();
    return out.join("\n");
  }

  function getParams() {
    const p = new URLSearchParams(window.location.search);
    const doc = VALID_DOCS.includes(p.get("doc")) ? p.get("doc") : "vp-dwsim";
    let lang = p.get("lang");
    if (!VALID_LANGS.includes(lang)) {
      try {
        const saved = localStorage.getItem("vp_lang");
        lang = VALID_LANGS.includes(saved) ? saved : "en";
      } catch (_) {
        lang = "en";
      }
    }
    return { doc, lang };
  }

  async function loadDoc(doc, lang) {
    const t = window.VP_LOCALES[lang] || window.VP_LOCALES.en;
    document.documentElement.lang = lang;

    const backLink = document.getElementById("doc-back-link");
    const rawLink = document.getElementById("doc-raw-link");
    const paper = document.getElementById("doc-paper");

    const filePath = `docs/${doc}-${lang}.md`;
    if (backLink) {
      backLink.textContent = t.docPage.back;
      backLink.href = `index.html?lang=${lang}#resources`;
    }
    if (rawLink) {
      rawLink.textContent = t.docPage.raw;
      rawLink.href = filePath;
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (!paper) return;
    paper.innerHTML = `<p>${escapeHtml(t.docPage.loading)}</p>`;

    try {
      const resp = await fetch(filePath);
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      const md = await resp.text();
      renderMarkdownContent(paper, md);
    } catch (_) {
      const fallbackKey = `${doc}-${lang}`;
      if (window.VP_DOCS_FALLBACK && window.VP_DOCS_FALLBACK[fallbackKey]) {
        renderMarkdownContent(paper, window.VP_DOCS_FALLBACK[fallbackKey]);
      } else {
        paper.innerHTML = `
          <p><strong>${escapeHtml(t.docPage.error)}</strong></p>
          <p><a href="${escapeHtml(filePath)}">${escapeHtml(filePath)}</a></p>
        `;
      }
    }
  }

  function renderMarkdownContent(paper, md) {
    paper.innerHTML = markdownToHtml(md);
    const firstHeading = paper.querySelector("h1, h2, strong");
    if (firstHeading) {
      document.title = `${firstHeading.textContent} — AI-VP-Chem`;
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    let { doc, lang } = getParams();
    loadDoc(doc, lang);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const nextLang = btn.dataset.lang;
        if (!VALID_LANGS.includes(nextLang)) return;
        lang = nextLang;
        try {
          localStorage.setItem("vp_lang", lang);
          const u = new URL(window.location.href);
          u.searchParams.set("lang", lang);
          u.searchParams.set("doc", doc);
          window.history.replaceState({}, "", u.toString());
        } catch (_) {}
        loadDoc(doc, lang);
      });
    });
  });
})();
