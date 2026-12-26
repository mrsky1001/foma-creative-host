{
  const themes = { light: 0, dark: 1 };
  const STORAGE_KEY = "__foma-creative-studio_theme";
  const themeBtns = document.querySelectorAll(".theme-btn");

  function setFillAllSVG(fill, stroke) {
    const svgs = Array.from(document.getElementsByClassName("path"));
    svgs.forEach((svg) => {
      svg.setAttribute("fill-off", fill);
      svg.setAttribute("stroke-off", stroke);
    });
  }

  themeBtns.forEach((btn) => btn.classList.add("show"));

  function setTheme(theme) {
    const lastHeroTitleEl = document.querySelector(".hero__title span:last-child");
    const themeColorMeta = document.getElementById("meta-theme-color");
    const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');

    if (Number(theme) === themes.dark) {
      document.documentElement.setAttribute("data-theme", "dark");
      if (colorSchemeMeta) colorSchemeMeta.setAttribute("content", "dark");
      lastHeroTitleEl?.classList.add("dark");

      // Update iOS Safari theme-color meta tag for status bar
      if (themeColorMeta) {
        const activePalette = document.documentElement.getAttribute("data-palette") || "azure";
        const darkBgs = {
          azure: "#101010",
          default: "#0f0f1a",
          mono: "#0f0f1a",
          purple: "#0E0E14",
          coral: "#12121A",
          burgundy: "#12121A",
          amber: "#14140F",
        };
        themeColorMeta.setAttribute("content", darkBgs[activePalette] || "#101010");
      }

      // Update buttons active state
      document.querySelectorAll(".theme-btn--dark").forEach((btn) => btn.classList.add("active"));
      document
        .querySelectorAll(".theme-btn--light")
        .forEach((btn) => btn.classList.remove("active"));
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      if (colorSchemeMeta) colorSchemeMeta.setAttribute("content", "light");
      lastHeroTitleEl?.classList.remove("dark");

      // Update iOS Safari theme-color meta tag for status bar
      if (themeColorMeta) {
        themeColorMeta.setAttribute("content", "#ffffff");
      }

      // Update buttons active state
      document.querySelectorAll(".theme-btn--light").forEach((btn) => btn.classList.add("active"));
      document
        .querySelectorAll(".theme-btn--dark")
        .forEach((btn) => btn.classList.remove("active"));
    }
  }

  // Theme initialization:
  // Always default to Light theme unless the user explicitly selected Dark theme.
  let savedTheme = null;
  let legacyTheme = null;
  try {
    savedTheme = localStorage.getItem(STORAGE_KEY);
    legacyTheme = localStorage.getItem("foma_theme");
  } catch (e) {}

  if (savedTheme === "1" || (savedTheme === null && legacyTheme === "dark")) {
    setTheme(themes.dark);
  } else {
    setTheme(themes.light);
  }

  // Theme toggle button handlers
  document.querySelectorAll(".theme-btn--light").forEach((btn) => {
    btn.onclick = () => {
      try {
        localStorage.setItem(STORAGE_KEY, String(themes.light));
        localStorage.setItem("foma_theme", "light");
      } catch (e) {}
      setTheme(themes.light);
    };
  });

  document.querySelectorAll(".theme-btn--dark").forEach((btn) => {
    btn.onclick = () => {
      try {
        localStorage.setItem(STORAGE_KEY, String(themes.dark));
        localStorage.setItem("foma_theme", "dark");
      } catch (e) {}
      setTheme(themes.dark);
    };
  });

  /* =============================================================
     PALETTE SWITCHING
     ============================================================= */
  const PALETTE_STORAGE_KEY = "__foma-creative-studio_palette";
  const VALID_PALETTES = ["azure", "default", "mono", "purple", "coral", "burgundy", "amber"];

  // Dark-mode background colors per palette (for meta-theme-color)
  const PALETTE_DARK_BG = {
    azure:   "#101010",
    default: "#0f0f1a",
    mono:    "#0f0f1a",
    purple:  "#0E0E14",
    coral:   "#12121A",
    burgundy: "#12121A",
    amber:   "#14140F",
  };

  function setPalette(name) {
    if (!VALID_PALETTES.includes(name)) name = "azure";
    document.documentElement.setAttribute("data-palette", name);

    // Update active button state
    document.querySelectorAll(".palette-btn").forEach((btn) => {
      btn.classList.toggle(
        "palette-btn--active",
        btn.dataset.palette === name
      );
    });

    // Update meta-theme-color if dark mode is active
    const themeColorMeta = document.getElementById("meta-theme-color");
    if (themeColorMeta) {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (isDark) {
        themeColorMeta.setAttribute("content", PALETTE_DARK_BG[name] || "#101010");
      }
    }

    // Update particle colors if engine is available
    if (window.__updateParticleColors) {
      window.__updateParticleColors(name);
    }
  }

  // Initialize palette from localStorage (default to azure)
  const MIGRATION_KEY = "__foma_azure_default_v1";
  try {
    if (!localStorage.getItem(MIGRATION_KEY)) {
      localStorage.setItem(MIGRATION_KEY, "1");
      localStorage.setItem(PALETTE_STORAGE_KEY, "azure");
    }
  } catch (e) {}

  const savedPalette = localStorage.getItem(PALETTE_STORAGE_KEY) || "azure";
  if (savedPalette && VALID_PALETTES.includes(savedPalette)) {
    setPalette(savedPalette);
  }

  // Palette dropdown toggle
  document.querySelectorAll(".palette-switcher").forEach((switcher) => {
    const trigger = switcher.querySelector(".palette-trigger");
    if (trigger) {
      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = switcher.classList.toggle("is-open");
        trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    }
  });

  // Close dropdown on outside click
  document.addEventListener("click", () => {
    document.querySelectorAll(".palette-switcher.is-open").forEach((s) => {
      s.classList.remove("is-open");
      const t = s.querySelector(".palette-trigger");
      if (t) t.setAttribute("aria-expanded", "false");
    });
  });

  // Palette button click handlers
  document.querySelectorAll(".palette-btn").forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const palette = btn.dataset.palette;
      localStorage.setItem(PALETTE_STORAGE_KEY, palette);
      setPalette(palette);
      // Close dropdown
      document.querySelectorAll(".palette-switcher.is-open").forEach((s) => {
        s.classList.remove("is-open");
        const t = s.querySelector(".palette-trigger");
        if (t) t.setAttribute("aria-expanded", "false");
      });
    };
  });

  /**
   * Smooth Scroll for Parallax Container & Anchor Links
   * Intercepts hash links (e.g. /#about, /ru/#about, #about) to prevent page reloads
   */
  const scrollContainer = document.getElementById("baseContainer");

  function scrollToElement(targetElement) {
    if (!targetElement) return;
    const isContainerScrollable =
      scrollContainer &&
      /(auto|scroll)/.test(getComputedStyle(scrollContainer).overflowY) &&
      scrollContainer.scrollHeight > scrollContainer.clientHeight + 1;
    if (isContainerScrollable) {
      const containerRect = scrollContainer.getBoundingClientRect();
      const targetRect = targetElement.getBoundingClientRect();
      const currentScroll = scrollContainer.scrollTop;
      const relativeTop = targetRect.top - containerRect.top;
      const offset = 80;

      scrollContainer.scrollTo({
        top: currentScroll + relativeTop - offset,
        behavior: 'smooth'
      });
    } else {
      const top = targetElement.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }

  const normPath = (p) => (p || '').split('#')[0].replace(/\/$/, '');

  document.addEventListener('click', function (e) {
    const anchor = e.target.closest('a');
    if (!anchor) return;

    const rawHref = anchor.getAttribute('href');
    if (!rawHref) return;

    const hashIndex = rawHref.indexOf('#');
    if (hashIndex === -1) return;

    const targetId = rawHref.substring(hashIndex + 1);
    if (!targetId) return;

    const targetElement = document.getElementById(targetId);
    if (!targetElement) return;

    const linkPath = rawHref.substring(0, hashIndex);
    const currentPath = window.location.pathname;

    const isSamePage = !linkPath || normPath(linkPath) === normPath(currentPath);

    if (isSamePage) {
      e.preventDefault();

      if (window.__closeMobileNav) {
        window.__closeMobileNav();
      }

      scrollToElement(targetElement);
      history.pushState(null, null, `#${targetId}`);
    }
  });

  // Handle initial page load with hash (e.g. arriving from another page)
  if (window.location.hash) {
    const initialId = window.location.hash.substring(1);
    const initialEl = document.getElementById(initialId);
    if (initialEl) {
      setTimeout(() => {
        scrollToElement(initialEl);
      }, 150);
    }
  }
}
