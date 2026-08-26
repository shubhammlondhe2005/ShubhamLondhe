"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => !!el
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <motion.div
        className="h-[2px] bg-signal origin-left"
        style={{ scaleX: progress }}
      />
      <nav
        className={`transition-colors duration-300 ${
          scrolled ? "bg-ink/85 backdrop-blur-md border-b border-line" : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 flex items-center justify-between h-16">
          <a
            href="#top"
            className="font-display font-semibold tracking-tight text-foam text-lg"
          >
            SL<span className="text-signal">.</span>
          </a>

          <ul className="hidden md:flex items-center gap-7 font-data text-xs uppercase tracking-wider">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`relative py-1 transition-colors ${
                    active === l.href ? "text-signal" : "text-mist hover:text-foam"
                  }`}
                >
                  {l.label}
                  {active === l.href && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute -bottom-0.5 left-0 right-0 h-px bg-signal"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="/resume/Shubham_Londhe_Resume.pdf"
            download
            className="hidden md:inline-flex items-center gap-2 rounded-full border border-signal/40 px-4 py-1.5 text-xs font-data uppercase tracking-wider text-signal hover:bg-signal hover:text-ink transition-colors"
          >
            Resume
          </a>

          <button
            aria-label="Toggle menu"
            className="md:hidden text-foam"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden border-t border-line bg-ink/95 backdrop-blur-md px-5 py-4 flex flex-col gap-4">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`font-data text-sm uppercase tracking-wider ${
                  active === l.href ? "text-signal" : "text-mist"
                }`}
              >
                {l.label}
              </a>
            ))}
            <a
              href="/resume/Shubham_Londhe_Resume.pdf"
              download
              className="mt-1 inline-flex w-fit items-center gap-2 rounded-full border border-signal/40 px-4 py-1.5 text-xs font-data uppercase tracking-wider text-signal"
            >
              Download Resume
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
