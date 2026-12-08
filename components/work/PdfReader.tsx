"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Palette } from "lucide-react";
import { pdfjs } from "react-pdf";
import type {
  PDFDocumentProxy,
  PDFPageProxy,
} from "pdfjs-dist/types/src/display/api";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

interface PdfReaderProps {
  title: string;
  url: string;
}

interface PdfPageSize {
  width: number;
  height: number;
}

interface PdfPageCanvasProps {
  document: PDFDocumentProxy;
  pageNumber: number;
  pageSize: PdfPageSize;
  width: number;
}

function removeWhitePageBackground(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not create a canvas for the PDF page.");

  const { width, height } = canvas;
  const image = context.getImageData(0, 0, width, height);
  const pixels = image.data;
  const queue = new Uint32Array(width * height);
  let head = 0;
  let tail = 0;

  function enqueueWhitePixel(pixel: number) {
    const offset = pixel * 4;
    if (
      pixels[offset + 3] !== 0 &&
      pixels[offset] >= 250 &&
      pixels[offset + 1] >= 250 &&
      pixels[offset + 2] >= 250
    ) {
      pixels[offset + 3] = 0;
      queue[tail] = pixel;
      tail += 1;
    }
  }

  for (let x = 0; x < width; x += 1) {
    enqueueWhitePixel(x);
    enqueueWhitePixel((height - 1) * width + x);
  }
  for (let y = 0; y < height; y += 1) {
    enqueueWhitePixel(y * width);
    enqueueWhitePixel(y * width + width - 1);
  }

  while (head < tail) {
    const pixel = queue[head];
    head += 1;
    const x = pixel % width;
    const y = Math.floor(pixel / width);
    if (x > 0) enqueueWhitePixel(pixel - 1);
    if (x + 1 < width) enqueueWhitePixel(pixel + 1);
    if (y > 0) enqueueWhitePixel(pixel - width);
    if (y + 1 < height) enqueueWhitePixel(pixel + width);
  }

  context.putImageData(image, 0, 0);
}

function renderPage(
  page: PDFPageProxy,
  canvas: HTMLCanvasElement,
  width: number,
) {
  const baseViewport = page.getViewport({ scale: 1 });
  const scale = Math.min(width, 920) / baseViewport.width;
  const resolutionScale = Math.min(
    Math.max(window.devicePixelRatio || 1, 1.5),
    2,
  );
  const viewport = page.getViewport({
    scale: scale * resolutionScale,
  });
  const context = canvas.getContext("2d", {
    alpha: true,
  });
  if (!context) throw new Error("Could not create a canvas for the PDF page.");

  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);
  canvas.style.width = `${Math.ceil(baseViewport.width * scale)}px`;
  canvas.style.height = `${Math.ceil(baseViewport.height * scale)}px`;

  return {
    viewport,
    task: page.render({
      canvasContext: context,
      viewport,
      background: "rgba(0, 0, 0, 0)",
    }),
  };
}

function PdfPageCanvas({
  document,
  pageNumber,
  pageSize,
  width,
}: PdfPageCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [renderError, setRenderError] = useState(false);
  const displayWidth = Math.min(width, 920);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "1000px 0px" },
    );
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isNearViewport || displayWidth <= 0) return;

    let cancelled = false;
    let renderTask: ReturnType<PDFPageProxy["render"]> | undefined;

    async function render() {
      try {
        const page = await document.getPage(pageNumber);
        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;

        const rendered = renderPage(page, canvas, displayWidth);
        renderTask = rendered.task;
        await renderTask.promise;
        if (cancelled) return;
        removeWhitePageBackground(canvas);
      } catch (error) {
        if (cancelled) return;
        console.error(`Could not render PDF page ${pageNumber}`, error);
        setRenderError(true);
      }
    }

    void render();
    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [document, displayWidth, isNearViewport, pageNumber]);

  return (
    <div
      ref={wrapperRef}
      className="mx-auto w-full max-w-[920px] text-text-primary"
      style={{
        aspectRatio: `${pageSize.width} / ${pageSize.height}`,
        maxHeight: `${(displayWidth * pageSize.height) / pageSize.width}px`,
      }}
      aria-label={`Document page ${pageNumber}`}
    >
      {renderError ? (
        <p className="py-8 text-center text-sm text-text-secondary" role="status">
          This page couldn&apos;t be displayed.
        </p>
      ) : (
        <canvas
          ref={canvasRef}
          className="mx-auto block h-auto max-w-full"
          role="img"
          aria-label={`Page ${pageNumber} of the document`}
        />
      )}
    </div>
  );
}

export default function PdfReader({ title, url }: PdfReaderProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentWidth, setContentWidth] = useState(0);
  const [pdfDocument, setPdfDocument] = useState<PDFDocumentProxy | null>(null);
  const [pageSizes, setPageSizes] = useState<PdfPageSize[]>([]);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const container = contentRef.current;
    if (!container) return;

    const observer = new ResizeObserver(([entry]) => {
      setContentWidth(entry.contentRect.width);
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [pdfDocument]);

  useEffect(() => {
    let cancelled = false;
    setPdfDocument(null);
    setPageSizes([]);
    setLoadError(false);
    const loadingTask = pdfjs.getDocument(url);

    async function loadDocument() {
      try {
        const document = await loadingTask.promise;
        const sizes: PdfPageSize[] = [];

        for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
          const page = await document.getPage(pageNumber);
          const viewport = page.getViewport({ scale: 1 });
          sizes.push({ width: viewport.width, height: viewport.height });
        }

        if (!cancelled) {
          setPdfDocument(document);
          setPageSizes(sizes);
        }
      } catch (error) {
        if (cancelled) return;
        console.error("Could not load PDF document", error);
        setLoadError(true);
      }
    }

    void loadDocument();
    return () => {
      cancelled = true;
      void loadingTask.destroy();
    };
  }, [url]);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-glass pb-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-muted text-accent">
            <Palette size={17} />
          </span>
          <div>
            <p className="text-sm font-semibold text-text-primary">Case study</p>
            <p className="max-w-[min(60vw,36rem)] truncate text-xs text-text-secondary">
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

      {pdfDocument && (
        <div ref={contentRef} className="space-y-10 text-text-primary">
          {pageSizes.map((pageSize, index) => (
            <PdfPageCanvas
              key={index + 1}
              document={pdfDocument}
              pageNumber={index + 1}
              pageSize={pageSize}
              width={contentWidth}
            />
          ))}
        </div>
      )}

      {!pdfDocument && !loadError && (
        <p className="py-12 text-center text-sm text-text-secondary" role="status">
          Preparing document…
        </p>
      )}

      {loadError && (
        <div className="space-y-3 rounded-2xl border border-border-glass bg-surface/60 p-6 text-center">
          <p className="text-sm text-text-primary">
            This document couldn&apos;t be displayed on the webpage.
          </p>
          <a
            href={`${url}?download=1`}
            download
            className="text-sm font-semibold text-accent hover:underline"
          >
            Download the PDF instead
          </a>
        </div>
      )}
    </section>
  );
}
