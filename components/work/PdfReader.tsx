"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Minus,
  Palette,
  Plus,
} from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

interface PdfReaderProps {
  title: string;
  url: string;
}

export default function PdfReader({ title, url }: PdfReaderProps) {
  const viewerRef = useRef<HTMLDivElement>(null);
  const [viewerWidth, setViewerWidth] = useState(0);
  const [pageCount, setPageCount] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1);
  const [matchWebsite, setMatchWebsite] = useState(true);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    const observer = new ResizeObserver(([entry]) => {
      setViewerWidth(entry.contentRect.width);
    });
    observer.observe(viewer);

    return () => observer.disconnect();
  }, []);

  const pageWidth = Math.max(240, Math.min(viewerWidth - 48, 920) * scale);
  const toolbarTheme = matchWebsite
    ? "border-border-glass bg-bg-secondary/80 text-text-primary"
    : "border-slate-300 bg-slate-100 text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100";
  const stageTheme = matchWebsite
    ? "bg-bg-tertiary/50"
    : "bg-slate-200 dark:bg-slate-950";

  function reportPdfError(error: Error) {
    console.error("Could not render PDF document", error);
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-border-glass bg-surface shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-glass px-4 py-3">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-muted text-accent">
            <Palette size={16} />
          </span>
          <div>
            <p>Read the full document</p>
            <p className="max-w-[min(60vw,28rem)] truncate text-xs font-normal text-text-secondary">
              {title}
            </p>
          </div>
        </div>
        <a
          href={`${url}?download=1`}
          download
          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-border-glass px-3 py-2 text-xs font-semibold text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text-primary"
        >
          <Download size={14} />
          Download PDF
        </a>
      </div>

      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-b px-3 py-2 ${toolbarTheme}`}
      >
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPageNumber((current) => Math.max(1, current - 1))}
            disabled={pageNumber <= 1}
            aria-label="Previous page"
            className="rounded-lg p-2 transition-colors hover:bg-accent-muted disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="min-w-20 text-center text-xs font-medium tabular-nums">
            {pageCount ? `${pageNumber} / ${pageCount}` : "— / —"}
          </span>
          <button
            type="button"
            onClick={() =>
              setPageNumber((current) => Math.min(pageCount, current + 1))
            }
            disabled={!pageCount || pageNumber >= pageCount}
            aria-label="Next page"
            className="rounded-lg p-2 transition-colors hover:bg-accent-muted disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setScale((current) => Math.max(0.7, current - 0.1))}
            disabled={scale <= 0.7}
            aria-label="Zoom out"
            className="rounded-lg p-2 transition-colors hover:bg-accent-muted disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Minus size={16} />
          </button>
          <span className="min-w-12 text-center text-xs font-medium tabular-nums">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setScale((current) => Math.min(1.6, current + 0.1))}
            disabled={scale >= 1.6}
            aria-label="Zoom in"
            className="rounded-lg p-2 transition-colors hover:bg-accent-muted disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus size={16} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMatchWebsite((current) => !current)}
          aria-pressed={matchWebsite}
          className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
            matchWebsite
              ? "bg-accent-muted text-accent"
              : "text-text-secondary hover:bg-bg-tertiary hover:text-text-primary"
          }`}
        >
          {matchWebsite ? "Using site colors" : "Match site colors"}
        </button>
      </div>

      <div
        ref={viewerRef}
        className={`max-h-[78vh] min-h-96 overflow-auto p-4 transition-colors sm:p-6 ${stageTheme}`}
      >
        <Document
          file={url}
          onLoadSuccess={({ numPages }) => {
            setPageCount(numPages);
            setPageNumber((current) => Math.min(current, numPages));
          }}
          onLoadError={reportPdfError}
          onSourceError={reportPdfError}
          loading={
            <p className="py-16 text-center text-sm text-text-secondary" role="status">
              Loading document…
            </p>
          }
          error={
            <div className="space-y-3 py-16 text-center">
              <p className="text-sm text-text-secondary">
                This document couldn&apos;t be displayed.
              </p>
              <a
                href={`${url}?download=1`}
                download
                className="text-sm font-semibold text-accent hover:underline"
              >
                Download the PDF instead
              </a>
            </div>
          }
          className="mx-auto w-max min-w-full"
        >
          <Page
            pageNumber={pageNumber}
            width={pageWidth}
            renderAnnotationLayer
            renderTextLayer
            loading={
              <p className="py-16 text-center text-sm text-text-secondary" role="status">
                Rendering page…
              </p>
            }
            onRenderError={reportPdfError}
            className="rounded-sm shadow-xl"
          />
        </Document>
      </div>
    </section>
  );
}
