(function () {
  const STORAGE_KEY = "portfolio_theme_mode";
  const toggleBtn = document.getElementById("themeToggle");
  const root = document.documentElement;

  function applyMode(mode) {
    const isLight = mode === "light";
    root.setAttribute("data-mode", isLight ? "light" : "dark");
    document.body.classList.toggle("light-mode", isLight);
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(isLight));
    }
  }

  const savedMode = localStorage.getItem(STORAGE_KEY) || "dark";
  applyMode(savedMode);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-mode") === "light" ? "light" : "dark";
      const next = current === "light" ? "dark" : "light";
      localStorage.setItem(STORAGE_KEY, next);
      applyMode(next);
    });
  }

  // Subtle accent color cycle for .name-cycle elements
  const nameElements = document.querySelectorAll(".name-cycle em");
  if (nameElements.length > 0) {
    const palette = ["#38bdf8", "#a855f7", "#22c55e", "#f59e0b", "#f43f5e"];
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % palette.length;
      nameElements.forEach((el) => {
        el.style.color = palette[idx];
      });
    }, 2400);
  }
})();
