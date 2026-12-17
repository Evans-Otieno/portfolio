(function () {
  const MODE_KEY = "portfolio_ui_mode";
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const emailAddressEl = document.getElementById("emailAddress");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  // 1. Light / Dark Mode Toggle (defaults to light to match reference cards)
  function applyMode(mode) {
    const isDark = mode === "dark";
    root.setAttribute("data-mode", isDark ? "dark" : "light");
    document.body.classList.toggle("dark-mode", isDark);
    if (themeToggle) {
      themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
      themeToggle.setAttribute("aria-pressed", String(isDark));
    }
  }

  applyMode(localStorage.getItem(MODE_KEY) || "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-mode") === "dark" ? "light" : "dark";
      localStorage.setItem(MODE_KEY, next);
      applyMode(next);
    });
  }

  // 2. Copy Email Button
  if (copyEmailBtn && emailAddressEl) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = emailAddressEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "Copied";
      } catch (_) {
        const temp = document.createElement("textarea");
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        copyEmailBtn.textContent = "Copied";
      }
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy";
      }, 1800);
    });
  }

  // 3. Color Cycling on Italicized Name
  const nameEmList = document.querySelectorAll(".name-cycle em");
  if (nameEmList.length > 0) {
    const palette = ["#d946ef", "#2563eb", "#0d9488", "#db2777", "#7c3aed"];
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % palette.length;
      nameEmList.forEach((el) => {
        el.style.color = palette[idx];
      });
    }, 2400);
  }

  // 4. Contact Form Handler (opens mailto with message details)
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(contactForm);
      const senderName = (data.get("name") || "").toString().trim();
      const senderEmail = (data.get("email") || "").toString().trim();
      const messageText = (data.get("message") || "").toString().trim();

      const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName || "Visitor"}`);
      const body = encodeURIComponent(
        `Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${messageText}`
      );
      window.location.href = `mailto:e6807200@gmail.com?subject=${subject}&body=${body}`;

      if (formStatus) {
        formStatus.textContent = "Opening your email client with your message...";
      }
    });
  }
})();
