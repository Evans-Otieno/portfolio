document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const italicName = document.getElementById("italicName");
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
  if (italicName) {
    italicName.style.color = nameColors[0];
    setInterval(() => {
      idx = (idx + 1) % nameColors.length;
      italicName.style.color = nameColors[idx];
    }, 1000);
  }

  // 2. 4 Themes + Light/Dark Mode (Saved in localStorage)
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

  // 3. Specialization Filter Pills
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

  // 4. Downloadable CV (.txt)
  const cvBtn = document.getElementById("cvBtn");
  const cvStatus = document.getElementById("cvStatus");
  if (cvBtn) {
    cvBtn.addEventListener("click", () => {
      const text = [
        "EVANCE OTIENO",
        "BSc Computer Security & Forensics (Year 2, JOOUST)",
        "Homa Bay, Kenya | 0706 437888 / 0703 268941 | e6807200@gmail.com",
        "GitHub: https://github.com/evans-otieno",
        "LinkedIn: https://www.linkedin.com/in/evance-otieno-148b36356",
        "",
        "PROJECTS:",
        "- Group 6 Cafeteria: https://jooust-group-6.github.io/ICB3215-GROUP-6-CAFETERIA/",
        "- Group 9 CampusRide: https://jooust-group-9.github.io/CAMPUS-SHUTTLE-SEAT-RESERVATION/routes.html",
        "- Password Strength Checker: https://evans-otieno.github.io/portfolio/password-checker.html",
        "",
        "REFERENCE: Lecturer Richard Omollo, JOOUST (contact available upon request)"
      ].join("\n");
      const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Evance_Otieno_CV.txt";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      if (cvStatus) cvStatus.textContent = "Downloaded Evance_Otieno_CV.txt";
    });
  }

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
