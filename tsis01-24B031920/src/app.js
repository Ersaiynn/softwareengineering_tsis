(function () {
  const SUPPORTED_LANGS = ["kk", "ru", "en"];
  const langButtons = document.querySelectorAll(".lang-btn");
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.querySelector('[data-testid="menu"]');
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll("#primary-nav a");
  const trackedSections = document.querySelectorAll("main section[data-section]");

  function setLanguage(lang) {
    const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
    const dict = TRANSLATIONS[safeLang];
    if (!dict) return;

    document.documentElement.lang = safeLang;
    document.title = dict.page_title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    langButtons.forEach((btn) => {
      const isCurrent = btn.getAttribute("data-lang") === safeLang;
      btn.classList.toggle("is-active", isCurrent);
      btn.setAttribute("aria-pressed", String(isCurrent));
    });

    try {
      localStorage.setItem("preferred_lang", safeLang);
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  function setTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isDark));
    }
    try {
      localStorage.setItem("preferred_theme", isDark ? "dark" : "light");
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  function updateActiveNav() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    let currentId = "projects";

    trackedSections.forEach((sec) => {
      const id = sec.getAttribute("id");
      if (id !== "intro" && scrollTop >= sec.offsetTop - 120) {
        currentId = id;
      }
    });

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === "#" + currentId;
      link.classList.toggle("is-current", isMatch);
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      setTheme(current === "dark" ? "light" : "dark");
    });
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      primaryNav.classList.toggle("is-open", !expanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("is-open");
      });
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });

  let savedLang = "en";
  let savedTheme = "light";
  try {
    savedLang = localStorage.getItem("preferred_lang") || "en";
    savedTheme = localStorage.getItem("preferred_theme") || "light";
  } catch (_) {
    // Fallback to defaults
  }

  setTheme(savedTheme);
  setLanguage(savedLang);
  updateActiveNav();
})();
