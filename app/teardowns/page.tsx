import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { getAllContentItems } from "@/lib/db";
import type { ContentItem } from "@/lib/content";

export const revalidate = 0;

export default async function TeardownsPage() {
  let items: ContentItem[] = [];
  try {
    items = (await getAllContentItems()).filter((item) => item.kind === "Teardown");
  } catch (error) {
    console.error("Could not load teardowns", error);
  }

  return (
    <main className="min-h-screen bg-bg text-text-primary">
      <header className="sticky top-0 z-20 border-b border-border-glass bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center px-6">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-text-primary"
          >
            <ArrowLeft size={16} />
            Back to Josh&apos;s Product Lab
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl space-y-8 px-6 py-12">
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex rounded-full border border-accent/20 bg-accent-muted px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider text-accent">
            Product writing
          </span>
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Product Teardowns
          </h1>
          <p className="text-lg leading-relaxed text-text-secondary">
            PDF teardowns published from the admin library.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="rounded-2xl border border-border-glass bg-surface px-6 py-12 text-center">
            <FileText size={28} className="mx-auto mb-3 text-text-tertiary" />
            <p className="text-sm text-text-secondary">No teardowns published yet.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <Link
                key={item.id}
                href={`/work/${item.slug}`}
                className="group overflow-hidden rounded-2xl border border-border-glass bg-surface transition hover:border-accent/40 hover:shadow-xl"
              >
                <img
                  src={`/api/content/${item.slug}/cover?v=${item.cover_version}`}
                  alt={`Cover for ${item.title}`}
                  className="h-48 w-full object-cover"
                />
                <div className="space-y-2 p-5">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-accent">
                    {item.kind}
                  </span>
                  <h2 className="font-display text-xl font-bold group-hover:text-accent">
                    {item.title}
                  </h2>
                  <p className="text-xs text-text-secondary">By {item.author}</p>
                  <p className="pt-2 text-xs font-semibold text-accent">Open teardown PDF →</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
