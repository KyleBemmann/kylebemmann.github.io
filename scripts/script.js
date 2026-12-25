/**
 * Site Theme & Interactive Controls
 * Handles theme persistence, theme switching, dropdown menus,
 * mobile drawer navigation, active link highlighting, and smooth scroll-to-top.
 */

const DEFAULT_THEME_COLOR = "#006064";
const DEFAULT_THEME_MODE = "light";

const STORAGE_COLOR_KEY = "selectedThemeColor";
const STORAGE_MODE_KEY = "selectedThemeMode";

function getStored(key, fallback = null) {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch (err) {
    console.warn(`Unable to read "${key}" from localStorage:`, err);
    return fallback;
  }
}

function setStored(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (err) {
    console.warn(`Unable to save "${key}" to localStorage:`, err);
  }
}

function setDarkMode(isDark) {
  document.documentElement.classList.toggle("darkmode", isDark);
  if (document.body) {
    document.body.classList.toggle("darkmode", isDark);
  }
}

function normalizePath(path) {
  return (
    path
      .replace(/\/public\//, "/")
      .replace(/\.html$/, "")
      .replace(/\/index$/, "")
      .replace(/\/$/, "") || "/"
  );
}

// ==========================================
// 1. Immediate Theme Restoration (Pre-render)
// ==========================================
(function restoreTheme() {
  const savedColor = getStored(STORAGE_COLOR_KEY);
  const savedMode = getStored(STORAGE_MODE_KEY);

  if (savedColor) {
    document.documentElement.style.setProperty("--background-color", savedColor);
  }

  if (savedMode === "dark") {
    setDarkMode(true);
    if (!document.body) {
      document.addEventListener("DOMContentLoaded", () => setDarkMode(true), { once: true });
    }
  }
})();

// ==========================================
// 2. Interactive Components Initializer
// ==========================================
let globalEventsBound = false;

function closeAllDropdowns() {
  document.querySelectorAll("nav ul li.dropdown-open").forEach((li) => {
    li.classList.remove("dropdown-open");
    const trigger = li.querySelector(":scope > a:not(:only-child)");
    if (trigger) trigger.setAttribute("aria-expanded", "false");
  });
}

function closeThemeMenu() {
  const wrapper = document.getElementById("themeSwitcherWrapper");
  const switchBtn = document.getElementById("theme-switch-btn");
  if (wrapper) wrapper.classList.remove("open");
  if (switchBtn) switchBtn.setAttribute("aria-expanded", "false");
}

function bindGlobalEvents() {
  if (globalEventsBound) return;
  globalEventsBound = true;

  document.addEventListener("click", (e) => {
    if (!e.target.closest("nav")) {
      closeAllDropdowns();
    }
    const wrapper = document.getElementById("themeSwitcherWrapper");
    if (wrapper && !wrapper.contains(e.target)) {
      closeThemeMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    closeAllDropdowns();
    closeThemeMenu();

    const navToggle = document.getElementById("nav-toggle");
    const navList = document.querySelector("nav ul.nav-list");
    if (navToggle && navList && navList.classList.contains("open")) {
      navToggle.classList.remove("active");
      navToggle.setAttribute("aria-expanded", "false");
      navList.classList.remove("open");
    }
  });
}

function initSiteComponents() {
  bindGlobalEvents();
  initThemeSwitcher();
  initNavigation();
  initScrollToTop();
  giveActiveClassToCurrentPage();
}

/**
 * Theme switcher button, options dropdown, and persistence
 */
function initThemeSwitcher() {
  const wrapper = document.getElementById("themeSwitcherWrapper");
  const switchBtn = document.getElementById("theme-switch-btn");
  const dropdownButtons = document.querySelectorAll("#themeDropdown button");

  if (!wrapper || !switchBtn || wrapper.dataset.initialized === "true") return;
  wrapper.dataset.initialized = "true";

  const savedColor = getStored(STORAGE_COLOR_KEY, DEFAULT_THEME_COLOR);

  function highlightActiveButton(color) {
    dropdownButtons.forEach((btn) => {
      const isActive = btn.dataset.color === color;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  function applyTheme(color, mode) {
    document.documentElement.style.setProperty("--background-color", color);
    setDarkMode(mode === "dark");
    highlightActiveButton(color);
  }

  highlightActiveButton(savedColor);

  switchBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = wrapper.classList.toggle("open");
    switchBtn.setAttribute("aria-expanded", String(isOpen));
  });

  dropdownButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const { color, mode } = btn.dataset;
      applyTheme(color, mode);
      setStored(STORAGE_COLOR_KEY, color);
      setStored(STORAGE_MODE_KEY, mode);
      closeThemeMenu();
    });
  });
}

/**
 * Dropdown menus and mobile hamburger toggle
 */
function initNavigation() {
  const navDropdownLinks = document.querySelectorAll("nav ul li a:not(:only-child)");
  const navToggle = document.getElementById("nav-toggle");
  const navList = document.querySelector("nav ul.nav-list");

  navDropdownLinks.forEach((link) => {
    if (link.dataset.navBound === "true") return;
    link.dataset.navBound = "true";
    link.setAttribute("aria-expanded", "false");

    link.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();

      const parentLi = this.parentElement;
      const shouldOpen = !parentLi.classList.contains("dropdown-open");

      closeAllDropdowns();
      parentLi.classList.toggle("dropdown-open", shouldOpen);
      this.setAttribute("aria-expanded", String(shouldOpen));
    });
  });

  if (navToggle && navToggle.dataset.navBound !== "true") {
    navToggle.dataset.navBound = "true";
    navToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      const isActive = this.classList.toggle("active");
      this.setAttribute("aria-expanded", String(isActive));
      if (navList) {
        navList.classList.toggle("open", isActive);
      }
    });
  }
}

/**
 * Smooth scroll-to-top button controls
 */
function initScrollToTop() {
  const scrollBtn = document.getElementById("scroll-top-btn");
  if (!scrollBtn || scrollBtn.dataset.scrollBound === "true") return;
  scrollBtn.dataset.scrollBound = "true";

  const updateVisibility = () => {
    const scrolled = (window.scrollY || document.documentElement.scrollTop) > 200;
    scrollBtn.classList.toggle("is-visible", scrolled);
  };

  window.addEventListener("scroll", updateVisibility, { passive: true });
  scrollBtn.addEventListener("click", topFunction);
  updateVisibility();
}

function topFunction() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

/**
 * Highlights active page and parent category in top navigation
 */
function giveActiveClassToCurrentPage() {
  const currentPath = normalizePath(window.location.pathname);

  document.querySelectorAll("nav a").forEach((link) => {
    const rawHref = link.getAttribute("href");
    if (!rawHref || rawHref === "#!") return;

    if (normalizePath(rawHref) === currentPath) {
      link.classList.add("active");
      const parentLi = link.closest(".nav-dropdown")?.closest("li");
      if (parentLi) {
        parentLi.classList.add("active-parent");
      }
    }
  });
}

// Expose functions globally
window.initSiteComponents = initSiteComponents;
window.topFunction = topFunction;
window.giveActiveClassToCurrentPage = giveActiveClassToCurrentPage;

// Initialize on DOMContentLoaded and after dynamic layout injection
document.addEventListener("DOMContentLoaded", initSiteComponents);
document.addEventListener("layout:injected", initSiteComponents);
