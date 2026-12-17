document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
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

  // 2. Shift Between Light Mode and Dark Mode (Saved in localStorage)
  const applyMode = (mode) => {
    const validMode = mode === "light" ? "light" : "dark";
    html.setAttribute("data-mode", validMode);
    if (document.body) {
      document.body.setAttribute("data-mode", validMode);
    }
    try {
      localStorage.setItem("eo_mode", validMode);
    } catch {
      // Ignore storage restrictions if any
    }
    if (modeBtn) {
      modeBtn.textContent = validMode === "dark" ? "Light Mode" : "Dark Mode";
      modeBtn.setAttribute(
        "aria-label",
        validMode === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
      );
    }
  };

  let savedMode = "dark";
  try {
    savedMode = localStorage.getItem("eo_mode") || "dark";
  } catch {
    savedMode = "dark";
  }
  applyMode(savedMode);

  if (modeBtn) {
    modeBtn.addEventListener("click", () => {
      const current = html.getAttribute("data-mode") || "dark";
      applyMode(current === "dark" ? "light" : "dark");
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

  // 4. Copy Email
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

  // 5. Contact Form Validation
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
