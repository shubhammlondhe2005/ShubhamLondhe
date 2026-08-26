import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Resume | Shubham Londhe",
  description: "View or download Shubham Londhe's resume.",
};

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-ink text-foam">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/#resume"
            className="inline-flex items-center gap-2 text-sm text-mist hover:text-signal transition"
          >
            <ArrowLeft size={16} /> Back to portfolio
          </Link>
          <a
            href={profile.resumePath}
            download
            className="inline-flex items-center gap-2 rounded-full bg-signal text-ink px-5 py-2.5 text-sm font-medium hover:brightness-110 transition"
          >
            <Download size={16} /> Download PDF
          </a>
        </div>

        <div className="rounded-2xl border border-line overflow-hidden bg-panel" style={{ height: "82vh" }}>
          <object
            data={profile.resumePath}
            type="application/pdf"
            className="w-full h-full"
          >
            <div className="p-8 text-center text-mist text-sm">
              Your browser can&apos;t preview PDFs inline.{" "}
              <a href={profile.resumePath} className="text-signal underline" download>
                Download the resume
              </a>{" "}
              instead.
            </div>
          </object>
        </div>
      </div>
    </main>
  );
}
