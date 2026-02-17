"use client"

import { Moon, Sun } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useTheme } from "@/components/providers/theme-provider"

export function ThemeToggleButton() {
  const { theme, setTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="rounded-full h-12 w-12 border-2 border-foreground bg-card text-card-foreground shadow-[4px_4px_0px_hsl(var(--foreground))] transition-all duration-150 ease-out hover:shadow-[6px_6px_0px_hsl(var(--foreground))] active:shadow-[2px_2px_0px_hsl(var(--foreground))] active:translate-x-[2px] active:translate-y-[2px]"
      aria-label="Toggle theme"
    >
      <Sun className="h-[1.5rem] w-[1.5rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[1.5rem] w-[1.5rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
