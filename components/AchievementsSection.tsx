"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  ImageOff,
  MapPin,
  Users,
  X,
} from "lucide-react";

type TimelineGalleryImage = {
  src: string;
  alt: string;
  kind: "logo" | "photo";
};

type TimelineItem = {
  id: string;
  date: string;
  title: string;
  org: string;
  location?: string;
  description: string;
  highlights: string[];
  type: "experience" | "achievement" | "career";
  gallery: TimelineGalleryImage[];
};

const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: "btech-cse",
    date: "2024",
    title: "Began B.Tech in Computer Science & Engineering",
    org: "SRM Institute of Science and Technology",
    location: "Chennai",
    description: "Where the builder in me started. Now in my third year, balancing engineering depth with a growing pull toward business, operations and product.",
    highlights: [
      "Third-year CSE student, batch of 2028",
      "Full-stack foundation: React, Node.js, Express, MongoDB",
    ],
    type: "career",
    gallery: [
      { src: "/images/timeline/btech-cse/1.jpg", alt: "SRM campus and student life photo 1", kind: "photo" },
      { src: "/images/timeline/btech-cse/2.jpg", alt: "SRM campus and student life photo 2", kind: "photo" },
      { src: "/images/timeline/btech-cse/3.jpg", alt: "SRM campus and student life photo 3", kind: "photo" },
      { src: "/images/timeline/btech-cse/4.jpg", alt: "SRM campus and student life photo 4", kind: "photo" },
    ],
  },
  {
    id: "product-pivot",
    date: "Mar 2025 - Dec 2025 (est.)",
    title: "The Product Pivot",
    org: "Self-directed learning",
    description: "Got deeply curious about how products are built, managed and shipped, and who they are built for. Spent 9-10 months going in depth on product discovery, user research, prioritisation, experimentation and metrics, alongside my club work.",
    highlights: [
      "Product School certifications (AI, Prioritization, Experimentation)",
      "GeeksforGeeks Product Management",
      "Independent teardowns and PRDs: PandaProbe, Spotify onboarding, JioHotstar retention concept",
    ],
    type: "career",
    gallery: [],
    // TODO: confirm date
  },
  {
    id: "founders-operations",
    date: "Aug 2025",
    title: "Operations & Marketing Member",
    org: "Founders Club, SRMIST",
    location: "Chennai",
    description: "Always curious about business and entrepreneurship, I joined the Founders Club to get hands-on with how events and communities actually run. I gravitated straight to operations and execution.",
    highlights: [
      "Owned registrations and participant check-in",
      "Planned digital campaigns with mentors, partners and student teams",
    ],
    type: "experience",
    gallery: [
      { src: "/images/timeline/founders-operations/1.jpg", alt: "Founders Club operations event photo 1", kind: "photo" },
      { src: "/images/timeline/founders-operations/2.jpg", alt: "Founders Club operations event photo 2", kind: "photo" },
      { src: "/images/timeline/founders-operations/3.jpg", alt: "Founders Club operations event photo 3", kind: "photo" },
    ],
  },
  {
    id: "lifeline-pr",
    date: "Oct 2025 (est.)",
    title: "Public Relations Officer (Community Service)",
    org: "Lifeline Multispeciality Hospital",
    description: "Placed on the front line of a live hospital environment as part of my college community service. Managed the flow of emergency admissions and kept coordination running between patients, families and clinical staff.",
    highlights: [
      "Handled emergency room intake and incoming ambulances",
      "Coordinated room allocation and triage handoffs",
      "Managed the day-to-day workflow between departments",
    ],
    type: "experience",
    gallery: [
      { src: "/images/timeline/lifeline-pr/1.jpg", alt: "Lifeline PR community service photo 1", kind: "photo" },
      { src: "/images/timeline/lifeline-pr/2.jpg", alt: "Lifeline PR community service photo 2", kind: "photo" },
      { src: "/images/timeline/lifeline-pr/3.jpg", alt: "Lifeline PR community service photo 3", kind: "photo" },
      { src: "/images/timeline/lifeline-pr/4.jpg", alt: "Lifeline PR community service photo 4", kind: "photo" },
      { src: "/images/timeline/lifeline-pr/5.jpg", alt: "Lifeline PR community service photo 5", kind: "photo" },
      { src: "/images/timeline/lifeline-pr/6.jpg", alt: "Lifeline PR community service photo 6", kind: "photo" },
    ],
    // TODO: confirm date
  },
  {
    id: "alienhouse-pm",
    date: "Dec 2025 - Apr 2026",
    title: "Product Manager Intern",
    org: "AlienHouse Networks",
    location: "Remote",
    description: "Landed a product management internship and applied the learning on a real problem: replacing scattered spreadsheets and chat handoffs with an internal client-management system for the team.",
    highlights: [
      "Specified and drove the system, cutting client onboarding from ~45 to ~15 minutes",
      "Audited workflows across marketing, hiring and technology into a 20-item RICE-prioritised backlog; scoped release one to six features",
      "Introduced a shared client status tracker used by ~6 people weekly",
    ],
    type: "experience",
    gallery: [],
  },
  {
    id: "founders-associate-lead",
    date: "Jan 2026 (est.)",
    title: "Promoted to Associate Lead, Operations & Quality Control",
    org: "Founders Club, SRMIST",
    location: "Chennai",
    description: "Stepped up to lead the operations and quality side of the club's technical events, running execution end to end across a full semester calendar.",
    highlights: [
      "Co-coordinated the SRM Innovation Hackathon (~150 participants)",
      "Supported Foundathon 3.0, a three-day, 10-track hackathon",
      "Ran operations across ~4 events per semester reaching ~500 students",
    ],
    type: "achievement",
    gallery: [
      { src: "/images/timeline/founders-associate-lead/1.jpg", alt: "Founders Club associate lead event photo 1", kind: "photo" },
      { src: "/images/timeline/founders-associate-lead/2.jpg", alt: "Founders Club associate lead event photo 2", kind: "photo" },
      { src: "/images/timeline/founders-associate-lead/3.jpg", alt: "Founders Club associate lead event photo 3", kind: "photo" },
      { src: "/images/timeline/founders-associate-lead/4.jpg", alt: "Founders Club associate lead event photo 4", kind: "photo" },
    ],
    // TODO: confirm date
  },
  {
    id: "founders-lead",
    date: "Apr 2026 - Present",
    title: "Lead, Operations & Quality (HRM & Quality Control Head)",
    org: "Founders Club, SRMIST",
    location: "Chennai",
    description: "Now own execution quality and people operations for the club: how events get prepared, how volunteers are coordinated, and how the team learns from every event.",
    highlights: [
      "Introduced pre-event QC checklists, improving on-time readiness from ~60% to ~90%",
      "Introduced post-event retrospectives and a feedback form (~35% response) across a ~10-volunteer team",
      "Standardised check-in and event workflows",
    ],
    type: "achievement",
    gallery: [
      { src: "/images/timeline/founders-lead/1.jpg", alt: "Founders Club HRM and operations photo 1", kind: "photo" },
      { src: "/images/timeline/founders-lead/2.jpg", alt: "Founders Club HRM and operations photo 2", kind: "photo" },
      { src: "/images/timeline/founders-lead/3.jpg", alt: "Founders Club HRM and operations photo 3", kind: "photo" },
      { src: "/images/timeline/founders-lead/4.jpg", alt: "Founders Club HRM and operations photo 4", kind: "photo" },
    ],
  },
  {
    id: "learning-building",
    date: "Apr 2026 - Present",
    title: "Learning, Building, Shipping",
    org: "Independent",
    description: "After the internship I moved on to keep learning and building, turning product thinking into working prototypes.",
    highlights: [
      "Onboarding Friction Score: LLM + Docker sandbox that finds where open-source onboarding breaks (in progress)",
      "RootSignal: Slack-integrated incident root-cause workflow (in progress)",
      "Zenos: browser-based deep work workspace built with React + Vite",
    ],
    type: "career",
    gallery: [],
  },
];

const TYPE_LABELS: Record<TimelineItem["type"], string> = {
  experience: "Experience",
  achievement: "Achievement",
  career: "Career",
};

const TYPE_ICONS = {
  experience: BriefcaseBusiness,
  achievement: Users,
  career: GraduationCap,
};

function TimelineCollage({
  images,
  onOpen,
  active,
  reducedMotion,
  className = "",
}: {
  images: TimelineGalleryImage[];
  onOpen: (index: number) => void;
  active: boolean;
  reducedMotion: boolean;
  className?: string;
}) {
  return (
    <motion.div
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
      transition={{
        duration: reducedMotion ? 0 : 0.4,
        delay: reducedMotion ? 0 : 0.2,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`grid grid-cols-1 gap-2 sm:gap-3 md:gap-4 grid-auto-flow-dense sm:grid-cols-2 md:grid-cols-3 ${className} md:row-start-1`}
      style={{ gridAutoRows: "100px" }}
    >
      {images.map((image, imageIndex) => {
        const isMulti = images.length > 1;
        const isFirst = imageIndex === 0;
        const mdColSpan = isMulti && isFirst ? "md:col-span-2" : "";
        const mdRowSpan = isMulti
          ? imageIndex % 2 === 0
            ? "md:row-span-2"
            : "md:row-span-1"
          : "";

        return (
          <motion.button
            key={image.src}
            type="button"
            onClick={() => onOpen(imageIndex)}
            aria-label={`Open image ${imageIndex + 1}: ${image.alt}`}
            animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
            transition={{
              duration: reducedMotion ? 0 : 0.28,
              delay: reducedMotion ? 0 : 0.22 + imageIndex * 0.06,
            }}
            className={`flex ${mdColSpan} ${mdRowSpan} w-full items-center justify-center overflow-hidden rounded-xl border border-border-glass bg-bg-secondary transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent`}
          >
            <img
              src={image.src}
              alt={image.alt}
              width={600}
              height={600}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </motion.button>
        );
      })}
    </motion.div>
  );
}

function TimelineLightboxImage({
  image,
  title,
}: {
  image: TimelineGalleryImage;
  title: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [image.src]);

  return (
    <div className="flex min-h-0 flex-1 items-center justify-center">
      {failed ? (
        <div className="flex h-40 w-40 flex-col items-center justify-center rounded-2xl border border-border-glass bg-bg-secondary text-text-tertiary">
          <ImageOff size={28} aria-hidden="true" />
          <span className="mt-2 text-xs">Image unavailable</span>
        </div>
      ) : (
        <img
          src={image.src}
          alt={image.alt}
          width={800}
          height={600}
          loading="eager"
          onError={() => setFailed(true)}
          className={`max-h-[70vh] max-w-full rounded-xl object-contain ${
            image.kind === "logo" ? "bg-white p-3" : ""
          }`}
        />
      )}
      <span className="sr-only">{title}</span>
    </div>
  );
}

export default function AchievementsSection() {
  const trackRef = useRef<HTMLOListElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [activeCount, setActiveCount] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [lightbox, setLightbox] = useState<{
    title: string;
    gallery: TimelineGalleryImage[];
    index: number;
  } | null>(null);
  const isLightboxOpen = lightbox !== null;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusFrame = window.requestAnimationFrame(() => {
      dialogRef.current
        ?.querySelector<HTMLButtonElement>("[data-lightbox-close]")
        ?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightbox(null);
        return;
      }
      if (event.key === "ArrowLeft") {
        setLightbox((current) =>
          current
            ? {
                ...current,
                index:
                  (current.index - 1 + current.gallery.length) %
                  current.gallery.length,
              }
            : current
        );
        return;
      }
      if (event.key === "ArrowRight") {
        setLightbox((current) =>
          current
            ? {
                ...current,
                index: (current.index + 1) % current.gallery.length,
              }
            : current
        );
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            "button:not([disabled]), [href], [tabindex]:not([tabindex='-1'])"
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [isLightboxOpen]);

  useEffect(() => {
    if (reducedMotion) {
      setActiveCount(TIMELINE_ITEMS.length);
      return;
    }

    const updateTimeline = () => {
      rafRef.current = null;
      const track = trackRef.current;
      if (!track) return;

      const trackRect = track.getBoundingClientRect();
      const marker = window.innerHeight * 0.58;
      const usableHeight = Math.max(trackRect.height - 44, 1);
      const progress = Math.min(
        1,
        Math.max(0, (marker - (trackRect.top + 22)) / usableHeight)
      );

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(0, ${progress * usableHeight}px, 0)`;
      }
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${progress})`;
      }

      let reached = 0;
      nodeRefs.current.forEach((node, index) => {
        if (!node) return;
        const nodeRect = node.getBoundingClientRect();
        const nodeProgress =
          (nodeRect.top + nodeRect.height / 2 - (trackRect.top + 22)) /
          usableHeight;
        if (progress + 0.015 >= nodeProgress) reached = index + 1;
      });
      setActiveCount((current) => (current === reached ? current : reached));
    };

    const requestUpdate = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(updateTimeline);
    };

    updateTimeline();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      className="section-padding border-y border-border-glass bg-surface/30 [overflow-anchor:none]"
    >
      <div className="container-content">
        <div className="mb-10 md:mb-14">
          <p className="mb-3 text-xs font-mono font-bold uppercase tracking-[0.18em] text-accent">
            Experience
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Where I&apos;m building, learning, and leading.
          </h2>
        </div>

        <ol ref={trackRef} className="relative m-0 list-none p-0">
          {/* Dim rail and accent fill; transform-only animation keeps the scrub smooth. */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[21px] top-6 w-px -translate-x-1/2 bg-border-light md:left-1/2"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-[21px] top-6 w-px -translate-x-1/2 md:left-1/2"
          >
            <div
              ref={fillRef}
              className="h-full origin-top bg-accent shadow-[0_0_12px_var(--color-accent)]"
              style={{ transform: "scaleY(0)" }}
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[21px] top-6 z-20 h-3 w-3 -translate-y-1/2 md:left-1/2"
          >
            <div
              ref={dotRef}
              className="h-3 w-3 rounded-full border-2 border-bg bg-accent shadow-[0_0_16px_4px_var(--color-accent)]"
              style={{ transform: "translate3d(0, 0, 0)" }}
            />
          </div>

          {TIMELINE_ITEMS.map((item, index) => {
            const Icon = TYPE_ICONS[item.type];
            const active = reducedMotion || index < activeCount;
            const revealDelay = index * 0.04;

            return (
              <li
                key={item.id}
                className="relative grid min-h-[190px] grid-cols-[44px_minmax(0,1fr)] items-start gap-4 pb-10 last:pb-6 md:min-h-[260px] md:grid-cols-[minmax(0,1fr)_44px_minmax(0,1fr)] md:gap-6"
              >
                <div className="col-start-1 row-start-1 flex justify-center md:col-start-2">
                  <div
                    ref={(element) => {
                      nodeRefs.current[index] = element;
                    }}
                    className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full border transition-[transform,box-shadow,background-color,border-color] duration-300 ${
                      active
                        ? "scale-110 border-accent bg-accent text-text-inverted shadow-[0_0_20px_var(--color-accent)]"
                        : "scale-100 border-border-glass bg-bg text-text-tertiary"
                    }`}
                    aria-label={`${TYPE_LABELS[item.type]} node`}
                  >
                    <Icon size={20} />
                  </div>
                </div>

                <motion.article
                  animate={
                    active
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0.24, y: 18 }
                  }
                  transition={{
                    duration: reducedMotion ? 0 : 0.55,
                    delay: reducedMotion ? 0 : revealDelay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group col-start-2 row-start-1 rounded-2xl border border-border-glass bg-surface px-5 py-5 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-xl md:px-6 ${
                    index % 2 === 0 ? "md:col-start-1 md:row-start-1" : "md:col-start-3 md:row-start-1"
                  }`}
                >
                  <div className="grid min-w-0 items-start gap-4">
                    <div className="min-w-0">
                  <motion.div
                    animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                    transition={{ duration: reducedMotion ? 0 : 0.35, delay: reducedMotion ? 0 : 0.02 }}
                  >
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="inline-flex rounded-full border border-accent/20 bg-accent-muted px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-accent">
                        {TYPE_LABELS[item.type]}
                      </span>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-text-tertiary">
                        {item.date}
                      </span>
                    </div>
                  </motion.div>

                  <motion.h3
                    animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                    transition={{ duration: reducedMotion ? 0 : 0.38, delay: reducedMotion ? 0 : 0.08 }}
                    className="font-display text-xl font-bold sm:text-2xl"
                  >
                    {item.title}
                  </motion.h3>

                  <motion.p
                    animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                    transition={{ duration: reducedMotion ? 0 : 0.42, delay: reducedMotion ? 0 : 0.14 }}
                    className="mt-1.5 text-sm font-semibold text-accent"
                  >
                    {item.org}
                  </motion.p>

                  {item.location && (
                    <motion.p
                      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                      transition={{ duration: reducedMotion ? 0 : 0.42, delay: reducedMotion ? 0 : 0.16 }}
                      className="mt-1 flex items-center gap-1 text-xs text-text-tertiary"
                    >
                      <MapPin size={12} aria-hidden="true" />
                      {item.location}
                    </motion.p>
                  )}

                  <motion.p
                    animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                    transition={{ duration: reducedMotion ? 0 : 0.46, delay: reducedMotion ? 0 : 0.19 }}
                    className="mt-3 max-w-lg text-sm leading-relaxed text-text-secondary"
                  >
                    {item.description}
                  </motion.p>

                  <motion.ul
                    animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                    transition={{ duration: reducedMotion ? 0 : 0.48, delay: reducedMotion ? 0 : 0.24 }}
                    className="mt-4 space-y-2 text-sm leading-relaxed text-text-secondary"
                  >
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="grid grid-cols-[12px_1fr] gap-2">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </motion.ul>
                    </div>
                  </div>
                </motion.article>

                {item.gallery.length > 0 && (
                  <TimelineCollage
                    images={item.gallery}
                    onOpen={(imageIndex) =>
                      setLightbox({
                        title: item.title,
                        gallery: item.gallery,
                        index: imageIndex,
                      })
                    }
                    active={active}
                    reducedMotion={reducedMotion}
                    className={
                      index % 2 === 0
                        ? "md:col-start-3 md:row-start-1"
                        : "md:col-start-1 md:row-start-1"
                    }
                    aria-label={`${item.title} image gallery`}
                  />
                )}
              </li>
            );
          })}
        </ol>

        {lightbox && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="presentation"
            onMouseDown={(event) => {
              if (event.currentTarget === event.target) setLightbox(null);
            }}
          >
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="timeline-lightbox-caption"
              className="relative flex max-h-[calc(100vh-2rem)] w-full max-w-3xl flex-col rounded-2xl border border-border-glass bg-bg p-3 shadow-2xl sm:p-5"
            >
              <button
                type="button"
                data-lightbox-close
                onClick={() => setLightbox(null)}
                aria-label="Close image gallery"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-border-glass bg-bg text-text-primary transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X size={18} />
              </button>

              <TimelineLightboxImage
                image={lightbox.gallery[lightbox.index]}
                title={lightbox.title}
              />

              {lightbox.gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((current) =>
                        current
                          ? {
                              ...current,
                              index:
                                (current.index - 1 + current.gallery.length) %
                                current.gallery.length,
                            }
                          : current
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border-glass bg-bg text-text-primary hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((current) =>
                        current
                          ? {
                              ...current,
                              index: (current.index + 1) % current.gallery.length,
                            }
                          : current
                        )
                    }
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border-glass bg-bg text-text-primary hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}

              <p
                id="timeline-lightbox-caption"
                className="mt-3 px-10 text-center text-sm text-text-secondary"
              >
                {lightbox.gallery[lightbox.index].alt}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
