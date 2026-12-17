(function () {
  const THEME_KEY = "evance_portfolio_mode";
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  // 1. Light / Dark Mode Toggle with localStorage persistence
  function setTheme(mode) {
    const isLight = mode === "light";
    root.setAttribute("data-mode", isLight ? "light" : "dark");
    document.body.classList.toggle("light-mode", isLight);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isLight));
    }
  }

  setTheme(localStorage.getItem(THEME_KEY) || "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-mode") === "light" ? "dark" : "light";
      localStorage.setItem(THEME_KEY, next);
      setTheme(next);
    });
  }

  // 2. Mobile Menu Toggle
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Aesthetic Color Cycling on Italicized Name
  const nameTargets = document.querySelectorAll(".name-cycle em");
  if (nameTargets.length > 0) {
    const colors = ["#ef4444", "#22d3ee", "#facc15", "#a855f7", "#34d399"];
    let index = 0;
    setInterval(() => {
      index = (index + 1) % colors.length;
      nameTargets.forEach((el) => {
        el.style.color = colors[index];
      });
    }, 2200);
  }

  // 4. Active Section Highlighting While Scrolling
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".main-nav a");

  if (sections.length > 0 && navLinks.length > 0 && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active-link", link.getAttribute("href") === "#" + id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
})();
