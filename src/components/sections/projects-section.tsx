import { SectionHeading } from "@/components/section-heading"
import { projects } from "@/lib/data"
import { IconArrowUpRight } from "@tabler/icons-react"
import { motion } from "framer-motion"

export function ProjectsSection() {
  return (
    <section id="projetos" aria-label="Projetos" className="scroll-mt-16">
      <SectionHeading>Projetos que participei</SectionHeading>
      <ul className="flex flex-col gap-4">
        {projects.map((project, i) => (
          <motion.li
            key={project.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <a
              href={project.href}
              className="group flex gap-4 rounded-xl border border-transparent p-4 transition-colors hover:border-border hover:bg-card/60 sm:gap-6"
            >
              {/* <div className="pt-1 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                {project.period}
              </div> */}
              <div>
                <h3 className="flex items-center gap-1.5 font-medium text-foreground">
                  <span className="transition-colors group-hover:text-primary">
                    {project.title}
                  </span>
                  <IconArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                </h3>
                {/* <p className="mt-1 text-sm font-medium text-primary/80">
                  {project.role}
                </p> */}
                <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">
                  {project.description}
                </p>
                {/* <ul className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-accent/50 px-2.5 py-0.5 text-xs font-medium text-accent-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul> */}
              </div>
            </a>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
