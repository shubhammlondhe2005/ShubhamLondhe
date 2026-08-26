import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-ink text-foam flex items-center justify-center px-6 bg-grid">
      <div className="text-center">
        <p className="font-data text-signal text-sm mb-4">error: 404</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold mb-4">
          Route not found
        </h1>
        <p className="text-mist mb-8 max-w-md mx-auto">
          This page doesn&apos;t exist — the model returned an empty response.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-signal text-ink px-6 py-3 text-sm font-medium hover:brightness-110 transition"
        >
          Back to portfolio
        </Link>
      </div>
    </main>
  );
}
