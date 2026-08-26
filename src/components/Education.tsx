import { education } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="py-24 border-t border-line bg-panel/30">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="02 — Education" title="Academic timeline" />

        <div className="relative pl-8 sm:pl-10">
          <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-line" />
          <div className="space-y-10">
            {education.map((ed, i) => (
              <Reveal key={ed.institution} delay={i * 0.08} className="relative">
                <span className="absolute -left-8 sm:-left-10 top-1.5 w-3.5 h-3.5 rounded-full bg-ink border-2 border-signal" />
                <div className="rounded-2xl border border-line bg-panel p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="font-display text-lg font-semibold text-foam">
                      {ed.degree}
                    </h3>
                    <span className="font-data text-xs text-signal">{ed.period}</span>
                  </div>
                  <p className="text-mist text-sm">{ed.institution}</p>
                  {ed.detail && (
                    <p className="mt-1 text-xs font-data text-mist">{ed.detail}</p>
                  )}
                  {ed.coursework && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {ed.coursework.map((c) => (
                        <span
                          key={c}
                          className="rounded-full bg-panel-2 border border-line px-3 py-1 text-[11px] font-data text-mist"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
