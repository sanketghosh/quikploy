import { useEffect, useState } from "react";
import { Button, PhosphorIconsSSR } from "@quikploy/ui/kumo";

export function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-mode", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <Button.Button
      onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
      shape="square"
      size="base"
      aria-label="theme-toggle-btn"
    >
      {theme === "dark" ? (
        <PhosphorIconsSSR.SunIcon size={20} />
      ) : (
        <PhosphorIconsSSR.MoonIcon size={20} />
      )}
    </Button.Button>
  );
}
