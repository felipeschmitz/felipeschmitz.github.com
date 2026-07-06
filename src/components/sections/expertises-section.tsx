import { SectionHeading } from "@/components/section-heading"
import { expertises } from "@/lib/data"
import { motion } from "framer-motion"

export function ExpertisesSection() {
  return (
    <section id="expertises" aria-label="Expertises" className="scroll-mt-16">
      <SectionHeading>Por onde trabalhei</SectionHeading>
      <ul className="flex flex-col gap-4">
        {expertises.map((expertise, i) => (
          <motion.li
            key={expertise.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <div className="grid gap-4 rounded-xl border-border bg-card/60 p-4 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <div className="pt-1 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                {expertise.period}
              </div>
              <div>
                <h3 className="flex items-center gap-1.5 font-medium text-foreground">
                  <span className="text-primary">{expertise.title}</span>
                </h3>
                <p className="mt-1 text-sm font-medium text-primary/80">
                  {expertise.role}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">
                  {expertise.description}
                </p>
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
