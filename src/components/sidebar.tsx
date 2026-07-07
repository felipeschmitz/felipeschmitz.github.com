import { ThemeToggle } from "@/components/theme-toggle"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { profile } from "@/lib/data"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

const NAV = [
  { id: "sobre", label: "Sobre" },
  { id: "skills", label: "Skills" },
  { id: "projetos", label: "Projetos" },
  { id: "expertises", label: "Expertises" },
]

export function Sidebar() {
  const [active, setActive] = useState("sobre")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-40% 0px -55% 0px" }
    )
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header className="py-10 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[42%] lg:max-w-md lg:flex-col lg:justify-between lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
              {profile.name}
            </h1>
            <h2 className="mt-3 text-lg font-medium text-foreground">
              {profile.role}
            </h2>
            <p className="mt-4 max-w-xs leading-relaxed text-pretty text-muted-foreground">
              {profile.tagline}
            </p>
          </div>
          <ThemeToggle />
        </div>
        <nav aria-label="Navegação da página" className="mt-16 hidden lg:block">
          <ul className="flex flex-col gap-4">
            {NAV.map(({ id, label }) => {
              const isActive = active === id
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="group flex items-center gap-4 py-1"
                  >
                    <span
                      className={`h-px transition-all duration-300 ${
                        isActive
                          ? "w-16 bg-primary"
                          : "w-8 bg-muted-foreground/40 group-hover:w-12 group-hover:bg-foreground"
                      }`}
                    />
                    <span
                      className={`text-xs font-semibold tracking-widest uppercase transition-colors ${
                        isActive
                          ? "text-primary"
                          : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    >
                      {label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </motion.div>
      <motion.ul
        className="mt-10 flex items-center gap-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {profile.socials.map(({ label, href, icon: Icon }) => {
          return (
            <li key={label}>
              <Tooltip>
                <TooltipTrigger>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="block text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Icon className="size-6" />
                  </a>
                </TooltipTrigger>
                <TooltipContent>{label}</TooltipContent>
              </Tooltip>
            </li>
          )
        })}
      </motion.ul>
    </header>
  )
}
