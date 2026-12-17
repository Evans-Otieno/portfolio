document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const themeSelect = document.getElementById("themeSelect");
  const modeBtn = document.getElementById("modeBtn");

  // 1. Italic Name Color Cycles Every 1 Second
  const nameColors = [
    "#38bdf8",
    "#34d399",
    "#fbbf24",
    "#f472b6",
    "#a78bfa",
    "#2dd4bf"
  ];
  let idx = 0;
  const cyclingNames = document.querySelectorAll("#italicName, .name-cycle");

  if (cyclingNames.length > 0) {
    cyclingNames.forEach((el) => {
      el.style.fontStyle = "italic";
      el.style.color = nameColors[0];
    });

    setInterval(() => {
      idx = (idx + 1) % nameColors.length;
      cyclingNames.forEach((el) => {
        el.style.color = nameColors[idx];
      });
    }, 1000);
  }

  // 2. 4 Themes + Working Light/Dark Mode (Saved in localStorage)
  const applyAppearance = (theme, mode) => {
    html.setAttribute("data-theme", theme);
    html.setAttribute("data-mode", mode);
    localStorage.setItem("eo_theme", theme);
    localStorage.setItem("eo_mode", mode);
    if (themeSelect) themeSelect.value = theme;
    if (modeBtn) modeBtn.textContent = mode === "dark" ? "Light Mode" : "Dark Mode";
  };

  applyAppearance(
    localStorage.getItem("eo_theme") || "ocean-blue",
    localStorage.getItem("eo_mode") || "dark"
  );

  if (themeSelect) {
    themeSelect.addEventListener("change", () => {
      applyAppearance(themeSelect.value, html.getAttribute("data-mode") || "dark");
    });
  }

  if (modeBtn) {
    modeBtn.addEventListener("click", () => {
      const next = html.getAttribute("data-mode") === "dark" ? "light" : "dark";
      applyAppearance(html.getAttribute("data-theme") || "ocean-blue", next);
    });
  }

  // 3. View CV PDF First Before Downloading
  const viewCvBtn = document.getElementById("viewCvBtn");
  const viewCvBottomBtn = document.getElementById("viewCvBottomBtn");
  const closeCvBtn = document.getElementById("closeCvBtn");
  const cvViewerBox = document.getElementById("cvViewerBox");

  const openCvPreview = () => {
    if (!cvViewerBox) return;
    cvViewerBox.classList.remove("hidden");
    cvViewerBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  if (viewCvBtn) viewCvBtn.addEventListener("click", openCvPreview);
  if (viewCvBottomBtn) viewCvBottomBtn.addEventListener("click", openCvPreview);
  if (closeCvBtn && cvViewerBox) {
    closeCvBtn.addEventListener("click", () => cvViewerBox.classList.add("hidden"));
  }

  // 4. Specialization Filter Pills
  const pills = document.querySelectorAll(".pill");
  const domainItems = document.querySelectorAll("#domainList li");
  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      const filter = pill.getAttribute("data-filter");
      domainItems.forEach((li) => {
        const match = filter === "all" || li.getAttribute("data-cat") === filter;
        li.classList.toggle("hidden", !match);
      });
    });
  });

  // 5. Copy Email
  const copyBtn = document.getElementById("copyEmailBtn");
  const copyStatus = document.getElementById("copyStatus");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("e6807200@gmail.com");
        if (copyStatus) copyStatus.textContent = "Copied!";
      } catch {
        if (copyStatus) copyStatus.textContent = "e6807200@gmail.com";
      }
    });
  }

  // 6. Contact Form Validation
  const form = document.getElementById("msgForm");
  const formStatus = document.getElementById("formStatus");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cName").value.trim();
      const email = document.getElementById("cEmail").value.trim();
      const msg = document.getElementById("cMsg").value.trim();
      if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || msg.length < 5) {
        if (formStatus) formStatus.textContent = "Please enter your name, a valid email, and a short message.";
        return;
      }
      if (formStatus) formStatus.textContent = `Message validated for ${name}. Ready to send to e6807200@gmail.com.`;
      form.reset();
    });
  }
});
