"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, Download, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import SignalLog from "./SignalLog";
import LinkedinIcon from "./icons/LinkedinIcon";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.12 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center bg-grid pt-28 pb-20 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] w-[560px] h-[560px] rounded-full blur-3xl opacity-20"
        style={{ background: "radial-gradient(circle, var(--signal), transparent 65%)" }}
      />
      <div className="relative mx-auto max-w-6xl w-full px-5 sm:px-8 grid md:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
        <div>
          <motion.p
            custom={0}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="font-data text-xs uppercase tracking-[0.25em] text-signal mb-5"
          >
            ● status: currently building
          </motion.p>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-foam"
          >
            Hi, I&apos;m {profile.name}.
            <br />
            <span className="text-signal text-glow">{profile.title}.</span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-6 max-w-xl text-mist text-base sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-signal text-ink font-medium px-6 py-3 text-sm hover:brightness-110 transition"
            >
              View My Work
            </a>
            <a
              href={profile.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm text-foam hover:border-signal hover:text-signal transition"
            >
              <Download size={16} /> Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-2 py-3 text-sm text-mist hover:text-foam transition"
            >
              Contact Me <ArrowDown size={14} />
            </a>
          </motion.div>

          <motion.div
            custom={4}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-8 flex items-center gap-5"
          >
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-mist hover:text-signal transition"
            >
              <LinkedinIcon size={20} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="text-mist hover:text-signal transition"
            >
              <Mail size={20} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-6"
        >
          <div className="relative">
            <div
              className="absolute -inset-3 rounded-full opacity-60 blur-2xl"
              style={{ background: "radial-gradient(circle, var(--signal), transparent 70%)" }}
            />
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full p-[3px] bg-gradient-to-br from-signal via-signal-dim to-transparent">
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-ink bg-panel">
                <Image
                  src={profile.profileImage}
                  alt={profile.name}
                  width={256}
                  height={256}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="w-full rounded-xl border border-line bg-panel/70 backdrop-blur-sm p-4 min-h-[150px]">
            <SignalLog />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
