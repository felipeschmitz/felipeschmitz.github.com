import { SectionHeading } from "@/components/section-heading"
import { about } from "@/lib/data"
import { motion } from "framer-motion"

export function AboutSection() {
  return (
    <section id="sobre" aria-label="Sobre" className="scroll-mt-16">
      <SectionHeading>Sobre</SectionHeading>
      <div className="flex flex-col gap-4">
        {about.map((paragraph, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="leading-relaxed text-pretty text-muted-foreground"
          >
            {paragraph}
          </motion.p>
        ))}
      </div>
    </section>
  )
}
