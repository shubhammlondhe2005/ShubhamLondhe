import { profile } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";
import { Download, Eye } from "lucide-react";

export default function ResumeSection() {
  return (
    <section id="resume" className="py-24 border-t border-line bg-panel/30">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="08 — Resume" title="Full profile, one document" />

        <Reveal>
          <div className="rounded-2xl border border-line bg-panel p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-semibold text-foam">
                {profile.name} — Resume
              </h3>
              <p className="text-mist text-sm mt-2 max-w-md">
                Education, technical skills, projects, certifications and achievements in a single PDF.
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <a
                href="/resume"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-foam hover:border-signal hover:text-signal transition"
              >
                <Eye size={16} /> View Resume
              </a>
              <a
                href={profile.resumePath}
                download
                className="inline-flex items-center gap-2 rounded-full bg-signal text-ink px-5 py-2.5 text-sm font-medium hover:brightness-110 transition"
              >
                <Download size={16} /> Download
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
