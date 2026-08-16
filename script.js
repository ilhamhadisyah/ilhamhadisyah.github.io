const year = document.querySelector("#current-year");
const themeToggle = document.querySelector(".theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');
const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");

const getSavedTheme = () => {
  try {
    return localStorage.getItem("portfolio-theme");
  } catch (error) {
    return null;
  }
};

const saveTheme = (theme) => {
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch (error) {}
};

const applyTheme = (theme) => {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = theme;

  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", isDark.toString());
    themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
    const icon = themeToggle.querySelector("span");
    if (icon) icon.textContent = isDark ? "☀" : "☾";
  }

  if (themeColor) {
    themeColor.setAttribute("content", isDark ? "#0b1020" : "#f4f2ec");
  }
};

applyTheme(document.documentElement.dataset.theme || "light");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    saveTheme(nextTheme);
    applyTheme(nextTheme);
  });
}

const handleSystemThemeChange = (event) => {
  if (!getSavedTheme()) applyTheme(event.matches ? "dark" : "light");
};

if (colorScheme.addEventListener) {
  colorScheme.addEventListener("change", handleSystemThemeChange);
} else {
  colorScheme.addListener(handleSystemThemeChange);
}

if (year) {
  year.textContent = new Date().getFullYear().toString();
}
