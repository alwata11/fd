/* ============================================================
   MAIN.JS
   Shared behaviors for the Takaful Insurance Company website:
   - Language switching (AR default / EN) using translations.js
   - Dark / light theme toggle (persisted)
   - Mobile navigation toggle
   - Scroll-reveal (fade-up) animations
   - Smooth scroll for in-page anchors
   ============================================================ */

(function () {
  "use strict";

  /* ----------------------------------------------------------
     Constants & storage keys
     ---------------------------------------------------------- */
  const LANG_STORAGE_KEY = "takaful-lang";
  const THEME_STORAGE_KEY = "takaful-theme";
  const DEFAULT_LANG = "ar";

  /* ----------------------------------------------------------
     Language handling
     ---------------------------------------------------------- */

  /**
   * Returns the currently active language ("ar" or "en").
   * Falls back to the default (Arabic) if nothing stored.
   */
  function getCurrentLang() {
    return localStorage.getItem(LANG_STORAGE_KEY) || DEFAULT_LANG;
  }

  /**
   * Applies translations for the given language to every element
   * marked with [data-i18n], plus updates <html lang> / dir,
   * placeholder text, and the language switcher label.
   */
  function applyLanguage(lang) {
    const dict = translations[lang] || translations[DEFAULT_LANG];
    const dir = lang === "ar" ? "rtl" : "ltr";

    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", dir);

    // Text content
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    // Placeholder attributes
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    // aria-label attributes
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    // Language switcher button shows the OTHER language code
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.textContent = dict.lang_switch;
      btn.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
    });

    localStorage.setItem(LANG_STORAGE_KEY, lang);
  }

  /**
   * Toggles between Arabic and English and re-applies translations.
   */
  function toggleLanguage() {
    const current = getCurrentLang();
    const next = current === "ar" ? "en" : "ar";
    applyLanguage(next);
  }

  /* ----------------------------------------------------------
     Theme handling (light / dark)
     ---------------------------------------------------------- */

  function getCurrentTheme() {
    return localStorage.getItem(THEME_STORAGE_KEY) || "light";
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
    }
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }

  function toggleTheme() {
    const current = getCurrentTheme();
    applyTheme(current === "dark" ? "light" : "dark");
  }

  /* ----------------------------------------------------------
     Mobile navigation
     ---------------------------------------------------------- */

  function setupMobileNav() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".main-nav");

    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close mobile nav when a link is clicked
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ----------------------------------------------------------
     Scroll-reveal animation (fade-up)
     ---------------------------------------------------------- */

  function setupScrollReveal() {
    const items = document.querySelectorAll(".fade-up");

    if (!("IntersectionObserver" in window) || items.length === 0) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ----------------------------------------------------------
     Active navigation link highlighting
     ---------------------------------------------------------- */

  function setupActiveNavLink() {
    const currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();

    document.querySelectorAll(".nav-list a").forEach((link) => {
      const href = (link.getAttribute("href") || "").toLowerCase();
      if (href === currentPage || (currentPage === "" && href === "index.html")) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  /* ----------------------------------------------------------
     Contact form (illustrative only — no real submission)
     ---------------------------------------------------------- */

  function setupContactForm() {
    const form = document.querySelector("#contact-form");
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const lang = getCurrentLang();
      const message =
        lang === "ar"
          ? "شكرًا لتواصلكم. هذه نسخة إيضاحية ولا يتم إرسال البيانات فعليًا."
          : "Thank you for reaching out. This is an illustrative form and no data is actually transmitted.";
      window.alert(message);
      form.reset();
    });
  }

  /* ----------------------------------------------------------
     Init: bind buttons and apply saved preferences
     ---------------------------------------------------------- */

  function init() {
    // Apply saved language (defaults to Arabic) and theme (defaults to light)
    applyLanguage(getCurrentLang());
    applyTheme(getCurrentTheme());

    // Language switcher buttons (header + footer if present)
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", toggleLanguage);
    });

    // Theme toggle buttons
    document.querySelectorAll(".theme-toggle").forEach((btn) => {
      btn.addEventListener("click", toggleTheme);
    });

    setupMobileNav();
    setupScrollReveal();
    setupActiveNavLink();
    setupContactForm();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
