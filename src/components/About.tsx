import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import CountUp from "./CountUp";
import { about, stats, education } from "@/lib/data";
import { GraduationCap } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading eyebrow="Get to know me" title="About Me" />

      <div className="grid items-start gap-12 md:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="glass mt-8 flex items-start gap-4 rounded-2xl p-6">
            <div className="rounded-xl bg-gradient-to-br from-accent to-accent-3 p-3 text-[color:var(--on-accent)]">
              <GraduationCap size={22} />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{education.degree}</h3>
              <p className="text-sm text-subtle">{education.school}</p>
              <p className="text-sm text-subtle">{education.university}</p>
              <p className="mt-1 text-xs text-accent">{education.period}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="glass glass-hover rounded-2xl p-6 text-center"
              >
                <div className="gradient-text text-4xl font-extrabold">
                  <CountUp value={s.value} />
                </div>
                <div className="mt-2 text-sm text-subtle">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
