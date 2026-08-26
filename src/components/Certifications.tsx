import { certifications } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";
import { BadgeCheck } from "lucide-react";

export default function Certifications() {
  const [featured, ...rest] = certifications;

  return (
    <section id="certifications" className="py-24 border-t border-line bg-panel/30">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="06 — Certifications" title="Verified credentials" />

        <Reveal className="mb-6">
          <div className="rounded-2xl border border-signal/30 bg-panel p-7 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <BadgeCheck className="text-signal shrink-0" size={26} />
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-foam">
                    {featured.name}
                  </h3>
                  <p className="text-mist text-sm">{featured.provider}</p>
                </div>
              </div>
              <span className="font-data text-xs text-mist whitespace-nowrap">
                {featured.period}
              </span>
            </div>
            {featured.topics && (
              <div className="flex flex-wrap gap-2 mb-4">
                {featured.topics.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-panel-2 border border-line px-3 py-1 text-[11px] font-data text-mist"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
            {featured.id && (
              <p className="font-data text-[11px] text-mist">
                Certificate ID: <span className="text-signal">{featured.id}</span>
              </p>
            )}
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rest.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.05}>
              <div className="h-full rounded-xl border border-line bg-panel p-5 flex items-start gap-3">
                <BadgeCheck className="text-signal shrink-0 mt-0.5" size={18} />
                <div>
                  <h4 className="text-sm font-medium text-foam leading-snug">{c.name}</h4>
                  <p className="text-xs text-mist mt-1">{c.provider}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
