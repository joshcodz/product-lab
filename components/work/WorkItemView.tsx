import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, FileText } from "lucide-react";

export interface WorkItemViewData {
  title: string;
  author: string;
  kind: string;
  description?: string;
  pdfUrl?: string;
  coverUrl?: string;
  externalUrl?: string | null;
}

export default function WorkItemView({ item }: { item: WorkItemViewData }) {
  return (
    <main className="min-h-screen bg-bg text-text-primary">
      <header className="sticky top-0 z-20 border-b border-border-glass bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center px-6">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-text-secondary transition-colors hover:text-text-primary"
          >
            <ArrowLeft size={16} />
            Back to all work
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-6xl space-y-8 px-6 py-10 sm:py-14">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_16rem] md:items-center">
          <div className="space-y-4">
            <span className="inline-flex rounded-full border border-accent/20 bg-accent-muted px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider text-accent">
              {item.kind}
            </span>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              {item.title}
            </h1>
            <p className="text-sm text-text-secondary">By {item.author}</p>
            {item.description && (
              <p className="max-w-3xl whitespace-pre-wrap text-base leading-relaxed text-text-secondary">
                {item.description}
              </p>
            )}
            {item.externalUrl && (
              <a
                href={item.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
              >
                Visit project <ExternalLink size={14} />
              </a>
            )}
          </div>
          {item.coverUrl && (
            <img
              src={item.coverUrl}
              alt={`Cover for ${item.title}`}
              className="max-h-64 w-full rounded-2xl border border-border-glass object-cover"
            />
          )}
        </div>

        {item.pdfUrl ? (
          <section className="overflow-hidden rounded-2xl border border-border-glass bg-surface">
            <div className="flex items-center justify-between gap-4 border-b border-border-glass px-4 py-3">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <FileText size={16} className="text-accent" />
                Read the full document
              </div>
              <a
                href={item.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-border-glass px-3 py-2 text-xs font-semibold text-text-secondary hover:text-text-primary"
              >
                <Download size={14} />
                Open PDF
              </a>
            </div>
            <iframe
              title={`${item.title} PDF`}
              src={`${item.pdfUrl}#view=FitH`}
              className="h-[75vh] min-h-[32rem] w-full bg-white"
            />
          </section>
        ) : (
          <div className="rounded-2xl border border-border-glass bg-surface p-6">
            <p className="text-sm leading-relaxed text-text-secondary">
              {item.description || "No project details have been added yet."}
            </p>
          </div>
        )}
      </article>
    </main>
  );
}
