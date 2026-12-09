document.addEventListener("DOMContentLoaded", () => {
  // 1. Obsidian / Warm-Stone Theme Toggle
  const rootEl = document.documentElement;
  const desktopThemeBtn = document.getElementById("desktopThemeBtn");
  const mobileThemeBtn = document.getElementById("mobileThemeBtn");

  const applyTheme = (theme) => {
    rootEl.setAttribute("data-theme", theme);
    localStorage.setItem("eo-obsidian-theme", theme);
    const label = theme === "stone" ? "&#9790; Dark" : "&#9788; Light";
    if (desktopThemeBtn) desktopThemeBtn.innerHTML = label;
    if (mobileThemeBtn) mobileThemeBtn.innerHTML = theme === "stone" ? "&#9790;" : "&#9788;";
  };

  applyTheme(localStorage.getItem("eo-obsidian-theme") || "obsidian");

  const toggleTheme = () => {
    const next = rootEl.getAttribute("data-theme") === "obsidian" ? "stone" : "obsidian";
    applyTheme(next);
  };

  if (desktopThemeBtn) desktopThemeBtn.addEventListener("click", toggleTheme);
  if (mobileThemeBtn) mobileThemeBtn.addEventListener("click", toggleTheme);

  // 2. Mobile Drawer Navigation
  const drawerBtn = document.getElementById("drawerBtn");
  const sidebar = document.getElementById("sidebar");

  if (drawerBtn && sidebar) {
    drawerBtn.addEventListener("click", () => {
      const open = sidebar.classList.toggle("open");
      drawerBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // 3. Scroll-Spy Active Navigation Highlight
  const sideLinks = document.querySelectorAll(".side-link");
  const panels = document.querySelectorAll("main .panel");

  sideLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (sidebar) sidebar.classList.remove("open");
      if (drawerBtn) drawerBtn.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("scroll", () => {
    let activeId = "home";
    panels.forEach((panel) => {
      const rect = panel.getBoundingClientRect();
      if (rect.top <= 160) {
        activeId = panel.id;
      }
    });
    sideLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  }, { passive: true });

  // 4. Interactive Specialization Domain Filter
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

  // 5. Downloadable Full CV & Cover Letter Generators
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
      "1. PROFESSIONAL PROFILE",
      "Year 2 Bachelor of Science in Computer Security and Forensics student at Jaramogi Oginga Odinga University of Science and Technology (JOOUST), focused on ethical hacking, penetration testing, vulnerability assessment, network security, digital forensics, and secure web application development.",
      "",
      "2. EDUCATION",
      "Jaramogi Oginga Odinga University of Science and Technology (JOOUST) | 2025 - 2028 (Expected)",
      "BSc in Computer Security and Forensics - School of Informatics and Innovative Systems (Year 2)",
      "",
      "3. CORE SPECIALIZATIONS & TOOLS",
      "- Penetration Testing & Ethical Hacking (Kali Linux, Nmap, Burp Suite, Metasploit, OWASP ZAP)",
      "- Network Security & Analysis (TCP/IP, Wireshark, Cisco Packet Tracer, Firewalls, IDS/IPS)",
      "- Digital Forensics & Incident Response (Autopsy, FTK Imager, The Sleuth Kit, Volatility, Chain of Custody)",
      "- Programming & Web Development (HTML, CSS, JavaScript, Python, Java, C/C++, SQL, Bash, Git/GitHub)",
      "",
      "4. PROJECTS",
      "- Group 6 Cafeteria Food Ordering System: https://github.com/jooust-group-6/ICB3215-GROUP-6-CAFETERIA",
      "- Live Demo: https://jooust-group-6.github.io/ICB3215-GROUP-6-CAFETERIA/",
      "- Network Security Assessment, Digital Forensics Investigation & Web Application Security Labs",
      "",
      "5. REFERENCE",
      "Lecturer Richard Omollo - Jaramogi Oginga Odinga University of Science and Technology (JOOUST)"
    ], "Downloaded Evance_Otieno_CV.txt");
  };

  const downloadCoverLetter = () => {
    triggerDownload("Evance_Otieno_Cover_Letter.txt", [
      "Evance Otieno",
      "Homa Bay, Kenya",
      "Tel: 0706 437888 / 0703 268941",
      "Email: e6807200@gmail.com",
      "GitHub: https://github.com/evans-otieno",
      "LinkedIn: https://www.linkedin.com/in/evance-otieno-148b36356",
      "",
      "RE: APPLICATION FOR INDUSTRIAL ATTACHMENT / INTERNSHIP IN CYBERSECURITY & IT",
      "",
      "Dear Hiring Manager,",
      "",
      "I am a Year 2 student pursuing a Bachelor of Science in Computer Security and Forensics at Jaramogi Oginga Odinga University of Science and Technology (JOOUST). I am writing to express my interest in an industrial attachment opportunity within your cybersecurity, network administration, digital forensics, or information technology team.",
      "",
      "Through my coursework and hands-on laboratory practice, I have built foundational capabilities in penetration testing concepts, network security, digital evidence preservation, Linux administration, and web application development. I am eager to learn from your technical professionals and contribute responsibly to your organization's security operations.",
      "",
      "Yours faithfully,",
      "Evance Otieno"
    ], "Downloaded Evance_Otieno_Cover_Letter.txt");
  };

  ["downloadCvSide", "downloadCvMain"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", downloadCv);
  });

  const coverBtn = document.getElementById("downloadCoverMain");
  if (coverBtn) coverBtn.addEventListener("click", downloadCoverLetter);

  // 6. Copy Email Button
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

      if (name.length < 2) {
        document.getElementById("errName").textContent = "Please enter your name (at least 2 characters).";
        valid = false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById("errEmail").textContent = "Please enter a valid email address.";
        valid = false;
      }

      if (topic.length < 3) {
        document.getElementById("errTopic").textContent = "Please enter a subject or topic.";
        valid = false;
      }

      if (msg.length < 10) {
        document.getElementById("errMessage").textContent = "Please enter at least 10 characters.";
        valid = false;
      }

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
