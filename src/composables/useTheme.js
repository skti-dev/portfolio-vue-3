import { ref, watch } from "vue";

// Shared theme state. index.html sets data-theme before paint; this keeps it in sync.
const theme = ref(document.documentElement.dataset.theme === "dark" ? "dark" : "light");

watch(theme, (value) => {
  document.documentElement.dataset.theme = value;
  try {
    localStorage.setItem("theme", value);
  } catch {
    /* storage unavailable */
  }
});

export function useTheme() {
  const toggleTheme = () => (theme.value = theme.value === "dark" ? "light" : "dark");
  return { theme, toggleTheme };
}
