import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CalendarDays } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Josh's Product Lab",
  description: "Notes on products, building, life, and the journey.",
};

const POSTS = [
  {
    title: "What building in public taught me this month",
    date: "December 2026",
    category: "Building",
    excerpt: "A short note on momentum, honest progress updates, and sharing unfinished ideas before they feel ready.",
  },
  {
    title: "From messy interview notes to a real product problem",
    date: "November 2026",
    category: "Product",
    excerpt: "How I turned scattered customer conversations into an opportunity, a hypothesis, and a prototype.",
  },
  {
    title: "The third-year CS student product playbook",
    date: "October 2026",
    category: "Life",
    excerpt: "Balancing engineering, community work, internships, and the habit of shipping something every week.",
  },
];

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
            What&apos;s happening now.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-secondary">
            Updates on products I&apos;m building, lessons I&apos;m learning, and life outside the roadmap.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {POSTS.map((post, index) => (
            <article
              key={post.title}
              className={`group rounded-2xl border border-border-glass bg-surface p-6 transition-all hover:-translate-y-1 hover:border-accent/35 hover:shadow-xl ${
                index === 0 ? "lg:col-span-2 lg:min-h-72" : ""
              }`}
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="mb-8 flex items-center justify-between">
                    <span className="rounded-full border border-accent/20 bg-accent-muted px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-accent">
                      {post.category}
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-text-tertiary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                    />
                  </div>
                  <h2 className="font-display text-2xl font-bold leading-tight group-hover:text-accent">
                    {post.title}
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary">
                    {post.excerpt}
                  </p>
                </div>
                <p className="mt-8 flex items-center gap-2 text-xs font-mono text-text-tertiary">
                  <CalendarDays size={14} />
                  {post.date}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
