document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeSelect = document.getElementById("themeSelect");
  const modeToggleBtn = document.getElementById("modeToggleBtn");

  const savedTheme = localStorage.getItem("eo_theme") || "ocean-blue";
  const savedMode = localStorage.getItem("eo_mode") || "dark";

  function applyThemeAndMode(theme, mode) {
    root.setAttribute("data-theme", theme);
    root.setAttribute("data-mode", mode);
    localStorage.setItem("eo_theme", theme);
    localStorage.setItem("eo_mode", mode);

    if (themeSelect) themeSelect.value = theme;
    if (modeToggleBtn) {
      modeToggleBtn.innerHTML = mode === "dark" ? "&#9728; Light Mode" : "&#9790; Dark Mode";
    }
  }

  applyThemeAndMode(savedTheme, savedMode);

  if (themeSelect) {
    themeSelect.addEventListener("change", () => {
      applyThemeAndMode(themeSelect.value, root.getAttribute("data-mode") || "dark");
    });
  }

  if (modeToggleBtn) {
    modeToggleBtn.addEventListener("click", () => {
      const currentMode = root.getAttribute("data-mode");
      const nextMode = currentMode === "dark" ? "light" : "dark";
      applyThemeAndMode(root.getAttribute("data-theme") || "ocean-blue", nextMode);
    });
  }

  // Specialization filter pills
  const filterPills = document.querySelectorAll(".filter-pill");
  const domainItems = document.querySelectorAll("#domainList li");

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      const filter = pill.getAttribute("data-filter");

      domainItems.forEach((li) => {
        const show = filter === "all" || li.getAttribute("data-cat") === filter;
        li.classList.toggle("hidden", !show);
      });
    });
  });

  // Download CV
  const downloadCvBtn = document.getElementById("downloadCvBtn");
  const cvNote = document.getElementById("cvNote");
  if (downloadCvBtn) {
    downloadCvBtn.addEventListener("click", () => {
      const content = [
        "EVANCE OTIENO",
        "BSc Computer Security & Forensics (Year 2, JOOUST)",
        "Homa Bay, Kenya | 0706 437888 / 0703 268941 | e6807200@gmail.com",
        "GitHub: https://github.com/evans-otieno",
        "LinkedIn: https://www.linkedin.com/in/evance-otieno-148b36356",
        "",
        "Projects:",
        "- Group 6 Cafeteria: https://jooust-group-6.github.io/ICB3215-GROUP-6-CAFETERIA/",
        "- Group 9 CampusRide: https://jooust-group-9.github.io/CAMPUS-SHUTTLE-SEAT-RESERVATION/routes.html",
        "- Password Checker: https://evans-otieno.github.io/portfolio/password-checker.html"
      ].join("\n");

      const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Evance_Otieno_CV.txt";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      if (cvNote) cvNote.textContent = "Downloaded Evance_Otieno_CV.txt";
    });
  }

  // Copy email
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyMsg = document.getElementById("copyMsg");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("e6807200@gmail.com");
        if (copyMsg) copyMsg.textContent = "Copied!";
      } catch {
        if (copyMsg) copyMsg.textContent = "e6807200@gmail.com";
      }
    });
  }

  // Contact form validation
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("nameInput").value.trim();
      const email = document.getElementById("emailInput").value.trim();
      const msg = document.getElementById("msgInput").value.trim();

      if (name.length < 2) {
        formStatus.textContent = "Please enter your name.";
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        return;
      }
      if (msg.length < 5) {
        formStatus.textContent = "Please write a short message.";
        return;
      }

      formStatus.textContent = `Message ready for ${name} (e6807200@gmail.com).`;
      contactForm.reset();
    });
  }
});
