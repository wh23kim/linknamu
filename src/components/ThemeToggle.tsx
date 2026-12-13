"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "밝은 화면으로 전환" : "어두운 화면으로 전환"}
      className="rounded-full border border-neutral-200 bg-white p-2 text-lg leading-none shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
    >
      {/* 첫 렌더에는 테마를 모르므로 비워 둬서 깜빡임을 막음 */}
      <span className="inline-block h-5 w-5">{dark === null ? "" : dark ? "☀️" : "🌙"}</span>
    </button>
  );
}
