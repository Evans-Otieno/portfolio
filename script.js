document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const italicName = document.getElementById("italicName");
  const modeBtn = document.getElementById("modeBtn");

  // Name color changes second by second in italics
  const nameColors = [
    "#38bdf8",
    "#34d399",
    "#fbbf24",
    "#f472b6",
    "#a78bfa",
    "#2dd4bf"
  ];
  let colorIndex = 0;

  if (italicName) {
    italicName.style.color = nameColors[0];
    setInterval(() => {
      colorIndex = (colorIndex + 1) % nameColors.length;
      italicName.style.color = nameColors[colorIndex];
    }, 1000);
  }

  // Light / Dark Mode Toggle
  const savedMode = localStorage.getItem("eo_mode") || "dark";
  const applyMode = (mode) => {
    html.setAttribute("data-mode", mode);
    localStorage.setItem("eo_mode", mode);
    if (modeBtn) {
      modeBtn.textContent = mode === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
    }
  };
  applyMode(savedMode);

  if (modeBtn) {
    modeBtn.addEventListener("click", () => {
      const next = html.getAttribute("data-mode") === "dark" ? "light" : "dark";
      applyMode(next);
    });
  }

  // CV Download
  const cvBtn = document.getElementById("cvBtn");
  const cvStatus = document.getElementById("cvStatus");
  if (cvBtn) {
    cvBtn.addEventListener("click", () => {
      const text = [
        "EVANCE OTIENO",
        "BSc Computer Security & Forensics (Year 2, JOOUST)",
        "Email: e6807200@gmail.com | Phone: 0706 437888 / 0703 268941",
        "GitHub: https://github.com/evans-otieno",
        "LinkedIn: https://www.linkedin.com/in/evance-otieno-148b36356",
        "Group 6 Cafeteria: https://jooust-group-6.github.io/ICB3215-GROUP-6-CAFETERIA/",
        "Group 9 CampusRide: https://jooust-group-9.github.io/CAMPUS-SHUTTLE-SEAT-RESERVATION/routes.html"
      ].join("\n");
      const blob = new Blob([text], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Evance_Otieno_CV.txt";
      a.click();
      URL.revokeObjectURL(url);
      if (cvStatus) cvStatus.textContent = "CV downloaded.";
    });
  }

  // Copy Email
  const copyBtn = document.getElementById("copyEmailBtn");
  const copyStatus = document.getElementById("copyStatus");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("e6807200@gmail.com");
        if (copyStatus) copyStatus.textContent = "Copied e6807200@gmail.com";
      } catch {
        if (copyStatus) copyStatus.textContent = "e6807200@gmail.com";
      }
    });
  }

  // Contact Form Validation
  const form = document.getElementById("msgForm");
  const formStatus = document.getElementById("formStatus");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cName").value.trim();
      const email = document.getElementById("cEmail").value.trim();
      const msg = document.getElementById("cMsg").value.trim();
      if (!name || !email.includes("@") || msg.length < 5) {
        if (formStatus) formStatus.textContent = "Please complete name, valid email, and message.";
        return;
      }
      if (formStatus) formStatus.textContent = `Message prepared for ${name}.`;
      form.reset();
    });
  }
});
