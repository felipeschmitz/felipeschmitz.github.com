import { SectionHeading } from "@/components/section-heading"
import { skills } from "@/lib/data"
import { motion } from "framer-motion"

export function SkillsSection() {
  return (
    <section id="skills" aria-label="Skills" className="scroll-mt-16">
      <SectionHeading>Skills</SectionHeading>
      <div className="flex flex-col gap-8">
        {skills.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: gi * 0.1 }}
          >
            <h3 className="mb-4 text-sm font-medium text-foreground">
              {group.category}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item, ii) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: gi * 0.1 + ii * 0.04 }}
                  className="rounded-full border border-border bg-accent/40 px-3 py-1 text-sm text-accent-foreground"
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
