import { upcomingProjects } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

export default function UpcomingProjects() {
  return (
    <section className="py-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="05 — Currently Building"
          title="In development"
          description="Active experiments — evidence of building and iterating, not finished products yet."
        />

        <div className="grid sm:grid-cols-2 gap-6">
          {upcomingProjects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <article className="h-full rounded-2xl border border-dashed border-ember/40 bg-panel p-7 relative overflow-hidden">
                <div className="flex items-center gap-2 mb-4">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ember opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-ember" />
                  </span>
                  <span className="font-data text-[10px] uppercase tracking-widest text-ember">
                    In Development
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-foam mb-3">
                  {p.name}
                </h3>
                <p className="text-mist text-sm leading-relaxed">{p.overview}</p>
                <div className="mt-6">
                  <span className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-data text-mist">
                    Coming Soon
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
