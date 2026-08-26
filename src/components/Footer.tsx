import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-data text-xs text-mist">
          © {new Date().getFullYear()} {profile.name}. Built with intent.
        </p>
        <p className="font-data text-xs text-mist">
          Next.js · TypeScript · Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
