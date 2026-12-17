import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Josh's Product Lab",
  description: "Occasional notes from Josh.",
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-bg text-text-primary">
      <header className="sticky top-0 z-20 border-b border-border-glass bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-text-secondary transition-colors hover:text-text-primary"
          >
            <ArrowLeft size={16} />
            Back home
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-xs font-mono font-bold uppercase tracking-[0.18em] text-accent">
            Journal
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">
            Journal
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-secondary">
            Short notes on my projects and product work.
          </p>
        </div>

        <div className="rounded-2xl border border-border-glass bg-surface px-6 py-12 text-center">
          <h2 className="font-display text-2xl font-bold">No journal posts yet</h2>
          <p className="mt-2 text-sm text-text-secondary">
            I&apos;ll add a post here when I have something to share.
          </p>
        </div>
      </section>
    </main>
  );
}
