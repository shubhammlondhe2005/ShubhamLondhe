import { skillGroups } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="py-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="03 — Skills"
          title="Technical toolkit"
          description="Grouped by how these tools actually get used in a project — from raw data to a working model."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, i) => (
            <Reveal key={group.category} delay={i * 0.06}>
              <div className="group h-full rounded-2xl border border-line bg-panel p-6 transition-all hover:border-signal/50 hover:-translate-y-1">
                <p className="font-data text-[11px] uppercase tracking-widest text-signal mb-4">
                  {String(i + 1).padStart(2, "0")} / {group.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-md bg-panel-2 border border-line px-2.5 py-1 text-xs text-foam"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
