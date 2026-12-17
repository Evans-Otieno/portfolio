document.addEventListener("DOMContentLoaded", () => {
  // 1. Theme Toggle (Obsidian Dark / Warm-Stone Light)
  const rootEl = document.documentElement;
  const themeBtn = document.getElementById("themeToggleBtn");

  const applyTheme = (theme) => {
    rootEl.setAttribute("data-theme", theme);
    localStorage.setItem("eo-obsidian-theme", theme);
    if (themeBtn) {
      themeBtn.innerHTML = theme === "stone" ? "&#9790; Dark" : "&#9788; Light";
    }
  };

  applyTheme(localStorage.getItem("eo-obsidian-theme") || "obsidian");

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = rootEl.getAttribute("data-theme") === "obsidian" ? "stone" : "obsidian";
      applyTheme(next);
    });
  }

  // 2. Mobile Navigation Menu Toggle
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const topNav = document.getElementById("topNav");

  if (mobileMenuBtn && topNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const open = topNav.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // 3. Scroll-Spy Active Link Highlight
  const navLinks = document.querySelectorAll(".nav-link");
  const panels = document.querySelectorAll("main .panel");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (topNav) topNav.classList.remove("open");
      if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("scroll", () => {
    let activeId = "home";
    panels.forEach((panel) => {
      if (panel.getBoundingClientRect().top <= 160) {
        activeId = panel.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  }, { passive: true });

  // 4. Specialization Filter Tabs
  const tabBtns = document.querySelectorAll(".tab-btn");
  const specCards = document.querySelectorAll(".spec-card");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      specCards.forEach((card) => {
        const match = filter === "all" || card.getAttribute("data-group") === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // 5. Downloadable CV & Cover Letter
  const cvToast = document.getElementById("cvToast");
  const triggerDownload = (filename, lines, toastMessage) => {
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    if (cvToast) cvToast.textContent = toastMessage;
  };

  const downloadCv = () => {
    triggerDownload("Evance_Otieno_CV.txt", [
      "EVANCE OTIENO",
      "FUTURE PENETRATION TESTER | COMPUTER SECURITY AND FORENSICS STUDENT",
      "====================================================================",
      "Location: Homa Bay, Kenya",
      "Phone: 0706 437888 / 0703 268941",
      "Email: e6807200@gmail.com",
      "GitHub: https://github.com/evans-otieno",
      "LinkedIn: https://www.linkedin.com/in/evance-otieno-148b36356",
      "",
      "EDUCATION",
      "JOOUST | BSc Computer Security and Forensics (Year 2, 2025 - 2028)",
      "",
      "PROJECTS",
      "- Group 6 Cafeteria: https://jooust-group-6.github.io/ICB3215-GROUP-6-CAFETERIA/",
      "- Group 9 CampusRide: https://jooust-group-9.github.io/CAMPUS-SHUTTLE-SEAT-RESERVATION/routes.html",
      "- Password Strength Checker: https://evans-otieno.github.io/portfolio/password-checker.html",
      "",
      "REFERENCE",
      "Lecturer Richard Omollo - JOOUST (contact available upon request)"
    ], "Downloaded Evance_Otieno_CV.txt");
  };

  const downloadCover = () => {
    triggerDownload("Evance_Otieno_Cover_Letter.txt", [
      "Evance Otieno",
      "Homa Bay, Kenya | 0706 437888 / 0703 268941 | e6807200@gmail.com",
      "",
      "RE: APPLICATION FOR INDUSTRIAL ATTACHMENT IN CYBERSECURITY & IT",
      "",
      "Dear Hiring Manager,",
      "",
      "I am a Year 2 student pursuing a BSc in Computer Security and Forensics at JOOUST, seeking an industrial attachment opportunity within your cybersecurity, networking, digital forensics, or IT team.",
      "",
      "Yours faithfully,",
      "Evance Otieno"
    ], "Downloaded Evance_Otieno_Cover_Letter.txt");
  };

  ["downloadCvTop", "downloadCvMain"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", downloadCv);
  });

  const coverBtn = document.getElementById("downloadCoverMain");
  if (coverBtn) coverBtn.addEventListener("click", downloadCover);

  // 6. Copy Email
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyEmailFeedback = document.getElementById("copyEmailFeedback");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("e6807200@gmail.com");
        copyEmailFeedback.textContent = "Copied e6807200@gmail.com to clipboard.";
      } catch {
        copyEmailFeedback.textContent = "Email: e6807200@gmail.com";
      }
    });
  }

  // 7. Contact Form Validation
  const form = document.getElementById("portfolioContactForm");
  const submitStatus = document.getElementById("submitStatus");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const topic = document.getElementById("senderTopic").value.trim();
      const msg = document.getElementById("senderMessage").value.trim();

      document.getElementById("errName").textContent = "";
      document.getElementById("errEmail").textContent = "";
      document.getElementById("errTopic").textContent = "";
      document.getElementById("errMessage").textContent = "";
      submitStatus.textContent = "";
      submitStatus.className = "submit-status";

      let valid = true;
      if (name.length < 2) { document.getElementById("errName").textContent = "Enter at least 2 characters."; valid = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { document.getElementById("errEmail").textContent = "Enter a valid email address."; valid = false; }
      if (topic.length < 3) { document.getElementById("errTopic").textContent = "Enter a subject or topic."; valid = false; }
      if (msg.length < 10) { document.getElementById("errMessage").textContent = "Enter at least 10 characters."; valid = false; }

      if (valid) {
        submitStatus.textContent = `Message validated for ${name}. Ready to send to e6807200@gmail.com.`;
        submitStatus.classList.add("ok");
        form.reset();
      } else {
        submitStatus.textContent = "Please fix the highlighted fields above.";
        submitStatus.classList.add("bad");
      }
    });
  }
});
