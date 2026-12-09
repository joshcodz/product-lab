import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";

export default function BlogShortcut() {
  return (
    <section className="border-b border-border-glass bg-bg py-8 sm:py-10">
      <div className="container-content">
        <Link
          href="/blog"
          className="group flex flex-col justify-between gap-6 rounded-2xl border border-border-glass bg-surface px-6 py-6 transition-all hover:border-accent/35 hover:shadow-xl sm:flex-row sm:items-center sm:px-8"
        >
          <div className="flex items-start gap-4">
            <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent-muted text-accent">
              <CalendarDays size={20} />
            </div>
            <div>
              <p className="mb-1 text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-accent">
                Journal update
              </p>
              <h2 className="font-display text-xl font-bold sm:text-2xl">
                What I&apos;m learning, building, and noticing lately
              </h2>
              <p className="mt-2 text-sm text-text-secondary">
                December 2026 — building in public, sharpening my product craft, and sharing the journey.
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-accent">
            Read the journal
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
        </Link>
      </div>
    </section>
  );
}
