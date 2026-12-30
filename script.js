const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");
const isDark = savedTheme === "dark";

if (isDark) {
  document.body.classList.add("dark-mode");
}

themeToggle.setAttribute("aria-pressed", String(isDark));
themeToggle.setAttribute(
  "aria-label",
  isDark ? "Switch to light mode" : "Switch to dark mode"
);
themeToggle.querySelector(".theme-label").textContent =
  isDark ? "Light mode" : "Dark mode";

themeToggle.addEventListener("click", () => {
  const darkModeEnabled = document.body.classList.toggle("dark-mode");

  localStorage.setItem("theme", darkModeEnabled ? "dark" : "light");
  themeToggle.querySelector(".theme-label").textContent =
    darkModeEnabled ? "Light mode" : "Dark mode";
  themeToggle.setAttribute("aria-pressed", String(darkModeEnabled));
  themeToggle.setAttribute(
    "aria-label",
    darkModeEnabled ? "Switch to light mode" : "Switch to dark mode"
  );
});

document.getElementById("print-cv").addEventListener("click", () => {
  window.print();
});

const languageButtons = document.querySelectorAll("[data-language]");
const resumeVersions = {
  en: document.getElementById("resume-en"),
  bn: document.getElementById("resume-bn")
};
const savedLanguage = localStorage.getItem("cv-language");

function setCvLanguage(language) {
  Object.entries(resumeVersions).forEach(([code, version]) => {
    version.hidden = code !== language;
  });

  languageButtons.forEach((button) => {
    const isActive = button.dataset.language === language;
    button.setAttribute("aria-pressed", String(isActive));
  });

  document.documentElement.lang = language;
  localStorage.setItem("cv-language", language);
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setCvLanguage(button.dataset.language);
  });
});

setCvLanguage(savedLanguage === "bn" ? "bn" : "en");