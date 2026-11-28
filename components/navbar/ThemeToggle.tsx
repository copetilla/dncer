"use client";

import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  return (
    <button
      type="button"
      aria-label="Cambiar entre tema claro y oscuro"
      title="Cambiar tema"
      onClick={() => document.documentElement.classList.toggle("dark")}
      className="grid size-9 cursor-pointer place-items-center rounded-full text-dncer-text-secondary transition-colors hover:bg-dncer-surface-secondary hover:text-dncer-text"
    >
      <Moon size={16} className="dark:hidden" />
      <Sun size={16} className="hidden dark:block" />
    </button>
  );
}
