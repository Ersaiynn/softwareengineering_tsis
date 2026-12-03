(function () {
  const SUPPORTED_LANGS = ["kk", "ru", "en"];
  const langButtons = document.querySelectorAll(".lang-btn");
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.querySelector('[data-testid="menu"]');
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll("#primary-nav a");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const progressBar = document.getElementById("scroll-progress");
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

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (dict[key]) {
        el.setAttribute("alt", dict[key]);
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

  function filterProjects(category) {
    filterButtons.forEach((btn) => {
      const active = btn.getAttribute("data-filter") === category;
      btn.classList.toggle("is-active", active);
    });

    projectCards.forEach((card) => {
      const cardCat = card.getAttribute("data-category");
      const show = category === "all" || cardCat === category;
      card.classList.toggle("is-hidden", !show);
    });
  }

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (progressBar && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      progressBar.style.width = pct + "%";
    }

    let currentId = "intro";
    trackedSections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 140) {
        currentId = sec.getAttribute("id");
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

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterProjects(btn.getAttribute("data-filter"));
    });
  });

  window.addEventListener("scroll", updateScrollUI, { passive: true });

  // Scroll-reveal with safety fallback for automated headless browsers
  const revealTargets = document.querySelectorAll(".content-section, .card");
  revealTargets.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }
  setTimeout(() => {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }, 500);

  // Initialize saved or OS-preferred settings
  let savedLang = "en";
  let savedTheme = null;
  try {
    savedLang = localStorage.getItem("preferred_lang") || "en";
    savedTheme = localStorage.getItem("preferred_theme");
  } catch (_) {
    // Fallback to defaults
  }

  if (!savedTheme) {
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    savedTheme = prefersDark ? "dark" : "light";
  }

  setTheme(savedTheme);
  setLanguage(savedLang);
  updateScrollUI();
})();
