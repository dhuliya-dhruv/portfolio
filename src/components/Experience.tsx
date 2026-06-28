import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { experience } from "@/lib/data";
import { Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-24">
      <SectionHeading eyebrow="My journey" title="Work Experience" />

      <div className="relative border-l border-white/10 pl-8">
        {experience.map((exp, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <div className="relative mb-10 last:mb-0">
              <span className="absolute -left-[42px] flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-3 text-[color:var(--on-accent)]">
                <Briefcase size={14} />
              </span>

              <div className="glass rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-foreground">{exp.role}</h3>
                  <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1 text-sm text-subtle">{exp.company}</p>

                <ul className="mt-4 space-y-2">
                  {exp.points.map((pt) => (
                    <li key={pt} className="flex gap-2 text-sm text-muted">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
