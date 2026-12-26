import { useEffect, useState } from "react";

const THEME_KEY = "pokedex.theme.v1";
const DARK_QUERY = "(prefers-color-scheme: dark)";

function loadSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

export default function useTheme() {
  const [savedTheme, setSavedTheme] = useState(loadSavedTheme);
  const [systemIsDark, setSystemIsDark] = useState(() => matchMedia(DARK_QUERY).matches);

  const theme = savedTheme ?? (systemIsDark ? "dark" : "light");

  useEffect(() => {
    const media = matchMedia(DARK_QUERY);

    function handleChange(event) {
      setSystemIsDark(event.matches);
    }

    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setSavedTheme(nextTheme);

    try {
      localStorage.setItem(THEME_KEY, nextTheme);
    } catch {
      return;
    }
  }

  return { theme, toggleTheme };
}
