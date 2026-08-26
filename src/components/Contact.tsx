"use client";

import { useState } from "react";
import { Mail, Phone, Send } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";
import LinkedinIcon from "./icons/LinkedinIcon";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [values, setValues] = useState({ name: "", email: "", message: "" });

  // No backend/API is wired up, so this composes a plain mailto: — nothing
  // is sent to a server and no keys or credentials are ever involved.
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${values.name || "a visitor"}`);
    const body = encodeURIComponent(
      `${values.message}\n\n— ${values.name} (${values.email})`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section id="contact" className="py-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="09 — Contact"
          title="Let's build something"
          description="Open to internships, collaborations, and AI/ML opportunities."
        />

        <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-8">
          <Reveal className="space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 rounded-xl border border-line bg-panel p-4 hover:border-signal/50 transition"
            >
              <Mail size={18} className="text-signal" />
              <span className="text-sm text-foam">{profile.email}</span>
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 rounded-xl border border-line bg-panel p-4 hover:border-signal/50 transition"
            >
              <Phone size={18} className="text-signal" />
              <span className="text-sm text-foam">{profile.phone}</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-line bg-panel p-4 hover:border-signal/50 transition"
            >
              <LinkedinIcon size={18} className="text-signal" />
              <span className="text-sm text-foam">linkedin.com/in/shubham-londhe555</span>
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="rounded-2xl border border-line bg-panel p-6 sm:p-8 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  required
                  placeholder="Your name"
                  value={values.name}
                  onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                  className="rounded-lg bg-panel-2 border border-line px-4 py-3 text-sm text-foam placeholder:text-mist focus:outline-none focus:border-signal"
                />
                <input
                  required
                  type="email"
                  placeholder="Your email"
                  value={values.email}
                  onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                  className="rounded-lg bg-panel-2 border border-line px-4 py-3 text-sm text-foam placeholder:text-mist focus:outline-none focus:border-signal"
                />
              </div>
              <textarea
                required
                rows={4}
                placeholder="Your message"
                value={values.message}
                onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                className="w-full rounded-lg bg-panel-2 border border-line px-4 py-3 text-sm text-foam placeholder:text-mist focus:outline-none focus:border-signal resize-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-signal text-ink px-6 py-3 text-sm font-medium hover:brightness-110 transition"
              >
                <Send size={16} /> Send Message
              </button>
              {sent && (
                <p className="text-xs font-data text-signal">
                  Opening your email app with this message ready to send.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
