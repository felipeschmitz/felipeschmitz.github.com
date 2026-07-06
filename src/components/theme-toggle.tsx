import { useTheme } from "@/components/theme-provider"
import { IconMoonFilled, IconSunFilled } from "@tabler/icons-react"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export function ThemeToggle() {
  const { setTheme, theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0)
    return () => clearTimeout(timer)
  }, [])

  const isDark = theme === "dark"
  const label = !mounted
    ? "Alternar tema"
    : isDark
      ? "Ativar modo claro"
      : "Ativar modo escuro"

  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="group inline-flex size-10 items-center justify-center rounded-full border border-border bg-card/50 text-muted-foreground backdrop-blur transition-colors hover:border-primary/50 hover:text-primary"
    >
      {mounted ? (
        <motion.span
          key={isDark ? "moon" : "sun"}
          initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {isDark ? (
            <IconMoonFilled className="size-5" />
          ) : (
            <IconSunFilled className="size-5" />
          )}
        </motion.span>
      ) : (
        <span className="size-5" />
      )}
    </button>
  )
}
