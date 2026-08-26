import { achievements } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";
import { Trophy } from "lucide-react";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="07 — Achievements" title="Hackathons & milestones" />

        <div className="grid sm:grid-cols-2 gap-5">
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-line bg-panel p-6 flex gap-4 items-start hover:border-signal/40 transition-colors">
                <div className="rounded-full bg-panel-2 p-2.5 shrink-0">
                  <Trophy size={18} className="text-signal" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-foam">{a.title}</h4>
                  <p className="text-sm text-mist mt-1">{a.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
