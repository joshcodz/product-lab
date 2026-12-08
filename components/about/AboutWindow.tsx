"use client";

import { motion } from "framer-motion";
import { Terminal, Copy, Check, Sparkles } from "lucide-react";
import { useState } from "react";

interface AboutWindowProps {
  config?: Record<string, string>;
}

export default function AboutWindow({ config = {} }: AboutWindowProps) {
  const [copied, setCopied] = useState(false);

  const aboutText = config.about_text || "";

  const handleCopy = () => {
    navigator.clipboard.writeText(
      `${aboutText}${config.linkedin_url ? `\n\n${config.linkedin_url}` : ""}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="about" className="section-padding bg-bg-secondary/30 relative">
      <div className="container-content">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-muted text-accent text-xs font-mono font-bold uppercase tracking-wider mb-4 border border-accent/20">
            <span>The Human Behind the Code</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-text-primary">
            About Me
          </h2>
          <p className="text-text-secondary text-base sm:text-lg mt-2">
            {config.about_tagline || "A little about me."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Notepad / Text Editor Window */}
          <div className="lg:col-span-8 rounded-2xl glass-heavy border border-border-glass overflow-hidden shadow-2xl">
            {/* Window Chrome Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-surface/70 border-b border-border-glass">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="ml-3 font-mono text-xs text-text-secondary font-medium flex items-center gap-1.5">
                  <Terminal size={12} className="text-accent" />
                  about-me.txt — utf-8
                </span>
              </div>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-[11px] font-mono text-text-tertiary hover:text-text-primary px-2 py-1 rounded bg-surface/60 border border-border-glass transition-colors"
                aria-label="Copy about me text"
              >
                {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            {/* Window Body */}
            <div className="p-6 sm:p-8 font-mono text-sm leading-relaxed space-y-6 select-text">
              {aboutText ? (
                aboutText.split(/\n{2,}/).filter(Boolean).map((paragraph, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="whitespace-pre-line text-text-secondary"
                  >
                    {paragraph}
                  </motion.p>
                ))
              ) : (
                <p className="text-text-tertiary">Add your story from the admin panel.</p>
              )}
              {config.status_badge && (
                <div className="border-t border-border-glass pt-4 text-xs text-text-tertiary">
                  {config.status_badge}
                </div>
              )}
            </div>
          </div>

          {/* Photo Frame with Handwritten Sticker Note */}
          <div className="lg:col-span-4 relative flex flex-col items-center">
            {/* Sticker Annotation */}
            <div className="absolute -top-4 -right-2 z-20 bg-accent text-text-inverted px-3 py-1 rounded-full text-xs font-mono font-bold shadow-lg transform rotate-6 border border-white/20 flex items-center gap-1">
              <Sparkles size={12} />
              <span>&ldquo;Ship or iterate&rdquo;</span>
            </div>

            <div className="w-full max-w-sm rounded-3xl glass-heavy p-4 border border-border-glass shadow-xl relative group">
              <div className="relative aspect-4/5 rounded-2xl overflow-hidden bg-bg-secondary border border-border-glass">
                <img
                  src="/IMG_20251009_191941676_HDR_AE.jpg"
                  alt="Josh portrait"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-display font-bold text-lg">Josh</p>
                  <p className="text-xs text-white/80 font-mono mt-0.5">
                    {config.about_role}
                  </p>
                </div>
              </div>

              {/* Tape Effect at bottom */}
              <div className="mt-3 text-center">
                <span className="text-[11px] font-mono text-text-tertiary">
                  {config.about_location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
