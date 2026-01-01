"use client"

import * as React from "react"
import { useTheme } from "next-themes"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  // Hindari error hydration (perbedaan server vs client)
  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-3 rounded-full bg-gray-200 dark:bg-slate-800 hover:bg-gray-300 dark:hover:bg-slate-700 transition shadow-lg border border-gray-300 dark:border-slate-600"
      aria-label="Ganti Tema"
    >
      {theme === "dark" ? (
        // Ikon Matahari (untuk ganti ke Light)
        <span className="text-xl">☀️</span>
      ) : (
        // Ikon Bulan (untuk ganti ke Dark)
        <span className="text-xl">🌙</span>
      )}
    </button>
  )
}