(() => {
  const storageKey = "portfolio-theme";
  const themes = ["system", "light", "dark", "warm"];
  let theme = "system";

  try {
    const savedTheme = localStorage.getItem(storageKey);
    if (themes.includes(savedTheme)) theme = savedTheme;
  } catch {
    // The theme still works for the current page when storage is unavailable.
  }

  document.documentElement.dataset.theme = theme;

  document.addEventListener("DOMContentLoaded", () => {
    const picker = document.getElementById("portfolio-theme");
    picker.value = theme;
    picker.parentElement.hidden = false;

    picker.addEventListener("change", () => {
      document.documentElement.dataset.theme = picker.value;
      try {
        localStorage.setItem(storageKey, picker.value);
      } catch {
        // Keep the selected theme for the current page.
      }
    });
  });
})();
