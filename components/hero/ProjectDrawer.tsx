"use client";

import { useCallback, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bot,
  Building2,
  Rocket,
  Search,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import Link from "next/link";
import type { FolderData, FolderColor } from "./DesktopFolder";

interface ProjectDrawerProps {
  folder: FolderData | null;
  allFolders: FolderData[];
  onClose: () => void;
  onSelectFolder: (folder: FolderData) => void;
}

const THEME_ACCENTS: Record<
  FolderColor,
  { bg: string; border: string; text: string; glow: string }
> = {
  teal: {
    bg: "bg-teal-500/10 dark:bg-teal-400/15",
    border: "border-teal-500/30 dark:border-teal-400/40",
    text: "text-teal-700 dark:text-teal-300",
    glow: "rgba(20, 184, 166, 0.2)",
  },
  violet: {
    bg: "bg-violet-500/10 dark:bg-violet-400/15",
    border: "border-violet-500/30 dark:border-violet-400/40",
    text: "text-violet-700 dark:text-violet-300",
    glow: "rgba(139, 92, 246, 0.2)",
  },
  mint: {
    bg: "bg-emerald-500/10 dark:bg-emerald-400/15",
    border: "border-emerald-500/30 dark:border-emerald-400/40",
    text: "text-emerald-700 dark:text-emerald-300",
    glow: "rgba(16, 185, 129, 0.2)",
  },
  sky: {
    bg: "bg-sky-500/10 dark:bg-sky-400/15",
    border: "border-sky-500/30 dark:border-sky-400/40",
    text: "text-sky-700 dark:text-sky-300",
    glow: "rgba(14, 165, 233, 0.2)",
  },
  coral: {
    bg: "bg-rose-500/10 dark:bg-rose-400/15",
    border: "border-rose-500/30 dark:border-rose-400/40",
    text: "text-rose-700 dark:text-rose-300",
    glow: "rgba(244, 63, 94, 0.2)",
  },
  amber: {
    bg: "bg-amber-500/10 dark:bg-amber-400/15",
    border: "border-amber-500/30 dark:border-amber-400/40",
    text: "text-amber-700 dark:text-amber-300",
    glow: "rgba(245, 158, 11, 0.2)",
  },
};

function renderIcon(name: FolderData["iconName"], className: string, size = 24) {
  switch (name) {
    case "BarChart3":
      return <BarChart3 size={size} className={className} />;
    case "Zap":
      return <Zap size={size} className={className} />;
    case "Bot":
      return <Bot size={size} className={className} />;
    case "Building2":
      return <Building2 size={size} className={className} />;
    case "Rocket":
      return <Rocket size={size} className={className} />;
    case "Search":
      return <Search size={size} className={className} />;
    default:
      return <Sparkles size={size} className={className} />;
  }
}

export default function ProjectDrawer({
  folder,
  allFolders,
  onClose,
  onSelectFolder,
}: ProjectDrawerProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const currentIndex = folder
    ? allFolders.findIndex((item) => item.id === folder.id)
    : -1;

  const handleNext = useCallback(() => {
    if (currentIndex < 0 || allFolders.length < 2) return;
    onSelectFolder(allFolders[(currentIndex + 1) % allFolders.length]);
  }, [currentIndex, allFolders, onSelectFolder]);

  const handlePrev = useCallback(() => {
    if (currentIndex < 0 || allFolders.length < 2) return;
    onSelectFolder(
      allFolders[(currentIndex - 1 + allFolders.length) % allFolders.length],
    );
  }, [currentIndex, allFolders, onSelectFolder]);

  useEffect(() => {
    const previousActiveElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previousActiveElement?.focus();
    };
  }, []);

  useEffect(() => {
    if (!folder) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const focusableElements = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (
          event.shiftKey &&
          (document.activeElement === firstElement ||
            !dialog.contains(document.activeElement))
        ) {
          event.preventDefault();
          lastElement?.focus();
        } else if (
          !event.shiftKey &&
          (document.activeElement === lastElement ||
            !dialog.contains(document.activeElement))
        ) {
          event.preventDefault();
          firstElement?.focus();
        }
      } else if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") handleNext();
      else if (event.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [folder, onClose, handleNext, handlePrev]);

  if (!folder) return null;

  const theme = THEME_ACCENTS[folder.color] || THEME_ACCENTS.teal;
  const currentNumber = String(Math.max(currentIndex + 1, 1)).padStart(2, "0");
  const totalNumber = String(allFolders.length).padStart(2, "0");
  const previousFolder =
    currentIndex > 0
      ? allFolders[currentIndex - 1]
      : allFolders[allFolders.length - 1];
  const nextFolder =
    currentIndex >= 0
      ? allFolders[(currentIndex + 1) % allFolders.length]
      : null;
  const description = folder.kind === "Project" ? folder.outcome : "";
  const secondaryLabel =
    folder.metric && folder.metric !== folder.kind ? folder.metric : "";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-black/65 backdrop-blur-sm"
        aria-label="Close project preview"
        tabIndex={-1}
      />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-[1.75rem] border border-border-glass bg-bg shadow-2xl md:grid-cols-[0.95fr_1.05fr]"
        style={{ maxHeight: "min(88dvh, 48rem)" }}
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-preview-title"
      >
        <div className="relative min-h-56 overflow-hidden bg-bg-secondary sm:min-h-72 md:min-h-[34rem]">
          {folder.coverUrl ? (
            <>
              <img
                src={folder.coverUrl}
                alt=""
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
              />
              <motion.img
                key={folder.coverUrl}
                src={folder.coverUrl}
                alt=""
                initial={{ scale: 1.04, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.45 }}
                className="absolute inset-0 h-full w-full object-contain p-6 sm:p-8"
              />
            </>
          ) : (
            <div
              className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-bg-secondary via-surface to-bg ${theme.text}`}
            >
              <div
                className={`flex h-36 w-36 items-center justify-center rounded-[2rem] border ${theme.border} ${theme.bg}`}
                style={{ boxShadow: `0 24px 80px ${theme.glow}` }}
              >
                {folder.customIconUrl ? (
                  <img
                    src={folder.customIconUrl}
                    alt=""
                    className="h-20 w-20 object-contain"
                  />
                ) : (
                  renderIcon(folder.iconName, "", 72)
                )}
              </div>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/60" />
          <div className="absolute left-6 right-6 top-6 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/85">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Selected work
            </div>
            <span className="rounded-full border border-white/20 bg-black/25 px-2.5 py-1 font-mono text-[11px] text-white/85 backdrop-blur-sm">
              {currentNumber} / {totalNumber}
            </span>
          </div>
        </div>

        <div className="flex min-h-0 flex-col overflow-y-auto">
          <header className="flex items-center justify-between px-6 pt-5 sm:px-9 sm:pt-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-tertiary">
              Josh&apos;s Product Lab
            </p>
            <button
              ref={closeButtonRef}
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border-glass text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text-primary"
              aria-label="Close project preview"
            >
              <X size={18} />
            </button>
          </header>

          <div className="flex flex-1 flex-col justify-center px-6 py-8 sm:px-9 sm:py-10">
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full border ${theme.border} ${theme.bg} px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] ${theme.text}`}
              >
                {folder.kind}
              </span>
              {secondaryLabel && (
                <span className="text-xs text-text-tertiary">
                  {secondaryLabel}
                </span>
              )}
            </div>

            <h2
              id="project-preview-title"
              className="max-w-xl font-display text-3xl font-bold leading-[1.08] tracking-tight text-text-primary sm:text-4xl lg:text-[2.75rem]"
            >
              {folder.label}
            </h2>

            {description && (
              <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary">
                {description}
              </p>
            )}

            {folder.author !== "Project" && (
              <p className="mt-6 text-sm text-text-tertiary">
                <span className="text-text-secondary">By</span> {folder.author}
              </p>
            )}
          </div>

          <footer className="border-t border-border-glass px-6 py-5 sm:px-9 sm:py-6">
            {allFolders.length > 1 && (
              <div className="mb-5 flex items-center justify-between gap-3">
                <button
                  onClick={handlePrev}
                  className="group flex min-w-0 items-center gap-2 text-left text-text-secondary transition-colors hover:text-text-primary"
                  aria-label={`Previous project: ${previousFolder.label}`}
                >
                  <ArrowLeft
                    size={16}
                    className="shrink-0 transition-transform group-hover:-translate-x-1"
                  />
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-text-tertiary">
                      Previous
                    </span>
                    <span className="block max-w-36 truncate text-xs font-medium">
                      {previousFolder.label}
                    </span>
                  </span>
                </button>

                <button
                  onClick={handleNext}
                  className="group flex min-w-0 items-center gap-2 text-right text-text-secondary transition-colors hover:text-text-primary"
                  aria-label={`Next project: ${nextFolder?.label ?? "project"}`}
                >
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-text-tertiary">
                      Next
                    </span>
                    <span className="block max-w-36 truncate text-xs font-medium">
                      {nextFolder?.label}
                    </span>
                  </span>
                  <ArrowRight
                    size={16}
                    className="shrink-0 transition-transform group-hover:translate-x-1"
                  />
                </button>
              </div>
            )}

            <Link
              href={`/work/${folder.slug}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-semibold text-text-inverted transition-colors hover:bg-accent-hover"
            >
              Explore this work
              <ArrowRight size={15} />
            </Link>
            <p className="mt-3 text-center text-[11px] text-text-tertiary">
              Use the arrow keys to browse
            </p>
          </footer>
        </div>
      </motion.div>
    </div>
  );
}
