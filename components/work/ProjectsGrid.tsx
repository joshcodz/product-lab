"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";

export interface WorkCardData {
  id: string;
  title: string;
  description: string;
  kind: string;
  href: string;
  coverUrl?: string;
}

const CATEGORIES = ["All", "Case Study", "PRD", "Teardown", "Project"];

export default function ProjectsGrid({ items }: { items: WorkCardData[] }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const filteredItems = useMemo(
    () => items.filter((item) => activeFilter === "All" || item.kind === activeFilter),
    [activeFilter, items]
  );

  return (
    <section id="projects" className="section-padding bg-bg">
      <div className="container-content">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-muted text-accent text-xs font-mono font-bold uppercase tracking-wider mb-4 border border-accent/20">
              <span>Work &amp; Writing</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-text-primary">
              Case studies, PRDs &amp; teardowns
            </h2>
            <p className="text-text-secondary text-base mt-2">
              Published work and product documents.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeFilter === category
                    ? "bg-accent text-text-inverted"
                    : "text-text-secondary glass hover:bg-surface/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-2xl glass border border-border-glass px-6 py-12 text-center">
            <FileText size={28} className="mx-auto mb-3 text-text-tertiary" />
            <p className="text-sm text-text-secondary">
              {items.length === 0
                ? "No work has been published yet."
                : "No items in this category yet."}
            </p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredItems.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  className="group rounded-2xl glass border border-border-glass overflow-hidden hover-lift shadow-xs hover:shadow-xl transition-all"
                >
                  <Link href={item.href} className="flex h-full flex-col">
                    <div className="relative h-48 overflow-hidden bg-bg-secondary">
                      {item.coverUrl ? (
                        <img
                          src={item.coverUrl}
                          alt={`Cover for ${item.title}`}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-accent">
                          <FileText size={36} />
                        </div>
                      )}
                      <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/60 px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-white backdrop-blur-md">
                        {item.kind}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="font-display text-xl font-bold text-text-primary transition-colors group-hover:text-accent">
                          {item.title}
                        </h3>
                        {item.description && (
                          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                            {item.description}
                          </p>
                        )}
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-border-glass pt-3 text-xs font-semibold text-accent">
                        <span>Open document</span>
                        <ArrowUpRight size={14} />
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
