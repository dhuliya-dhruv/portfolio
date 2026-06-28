import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { projects, techColor } from "@/lib/data";
import { ArrowUpRight, Check } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading eyebrow="Selected work" title="What I've Built" />
      <p className="mx-auto -mt-6 mb-12 max-w-2xl text-center text-sm text-slate-500">
        A selection of work delivered across professional and personal projects.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.1}>
            <article className="glass glass-hover group h-full rounded-2xl p-7">
              <div className="mb-3 flex items-start justify-between gap-3">
                <h3 className="text-xl font-bold text-foreground">{p.title}</h3>
                <ArrowUpRight
                  className="text-subtle transition-colors group-hover:text-accent"
                  size={20}
                />
              </div>

              <p className="mb-4 text-sm text-subtle">{p.blurb}</p>

              <ul className="mb-5 space-y-2">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-sm text-muted">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md px-2.5 py-1 text-xs font-medium"
                    style={{
                      color: techColor(t),
                      backgroundColor: `color-mix(in srgb, ${techColor(t)} 14%, transparent)`,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
