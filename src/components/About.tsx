import { profile, technicalProfile } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

export default function About() {
  return (
    <section id="about" className="py-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="01 — About" title="A student building toward real AI systems" />

        <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-12">
          <Reveal delay={0.05}>
            <p className="text-mist text-lg leading-relaxed">{profile.summary}</p>
            <ul className="mt-6 space-y-3 text-mist text-sm">
              <li className="flex gap-3">
                <span className="text-signal font-data">→</span>
                Final-year B.Tech student in Computer Science (AI & ML) at JSPM University.
              </li>
              <li className="flex gap-3">
                <span className="text-signal font-data">→</span>
                Focused on Python, Machine Learning and real-world, data-driven applications.
              </li>
              <li className="flex gap-3">
                <span className="text-signal font-data">→</span>
                Continuously strengthening technical and problem-solving skills through projects, coursework and internships.
              </li>
              <li className="flex gap-3">
                <span className="text-signal font-data">→</span>
                Open to internships, hackathons and AI/ML engineering opportunities.
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="rounded-2xl border border-line bg-panel p-6">
              <p className="font-data text-xs uppercase tracking-widest text-mist mb-4">
                Technical Profile
              </p>
              <div className="flex flex-wrap gap-2">
                {technicalProfile.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-line px-3 py-1.5 text-xs font-data text-foam bg-panel-2"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
