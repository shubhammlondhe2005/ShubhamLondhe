import { projects } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

export default function Projects() {
  return (
    <section id="projects" className="py-24 border-t border-line bg-panel/30">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="04 — Projects"
          title="Featured work"
          description="Real projects from coursework, research, and independent practice — no placeholders, no fabricated results."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => {
            const featured = i === 0;
            return (
              <Reveal
                key={p.slug}
                delay={i * 0.08}
                className={featured ? "md:col-span-2" : ""}
              >
                <article
                  className={`h-full rounded-2xl border border-line bg-panel p-7 sm:p-8 transition-all hover:border-signal/50 hover:-translate-y-1 ${
                    featured ? "md:flex md:gap-10 md:items-start" : ""
                  }`}
                >
                  <div className={featured ? "md:flex-1" : ""}>
                    <div className="flex items-center gap-3 mb-4">
                      <span
                        className={`font-data text-[10px] uppercase tracking-widest rounded-full px-2.5 py-1 border ${
                          p.status === "Ongoing"
                            ? "border-ember/40 text-ember"
                            : "border-signal/40 text-signal"
                        }`}
                      >
                        {p.status === "Ongoing" ? "● In Progress" : "Featured Project"}
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-foam mb-3">
                      {p.name}
                    </h3>
                    <p className="text-mist text-sm leading-relaxed mb-4">{p.summary}</p>
                    {p.problem && (
                      <p className="text-mist text-sm leading-relaxed mb-4">
                        <span className="text-foam font-medium">Problem: </span>
                        {p.problem}
                      </p>
                    )}
                  </div>

                  <div className={featured ? "md:flex-1" : ""}>
                    <p className="font-data text-[11px] uppercase tracking-widest text-mist mb-2">
                      Contribution
                    </p>
                    <ul className="space-y-2 mb-5">
                      {p.contribution.map((c) => (
                        <li key={c} className="text-sm text-mist flex gap-2">
                          <span className="text-signal">·</span>
                          {c}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {p.technologies.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-panel-2 border border-line px-2.5 py-1 text-[11px] font-data text-foam"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
