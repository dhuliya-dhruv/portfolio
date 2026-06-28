"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import SkillBadge from "./SkillBadge";
import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-24">
      <SectionHeading eyebrow="What I work with" title="Skills & Tech Stack" />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, gi) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (gi % 3) * 0.1 }}
            className="glass glass-hover h-full rounded-2xl p-6"
          >
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item, i) => (
                <SkillBadge key={item} name={item} index={i} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
