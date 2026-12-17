"use client";

import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type CaseImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

const FOUNDERS_IMAGES: CaseImage[] = [
  { src: "/images/projects/founders-club/IMG_20260804_140658606_HDR (1).jpg", alt: "Founders Club wide event photo", caption: "Founders Club event", width: 4096, height: 2304 },
  { src: "/images/projects/founders-club/IMG_20260309_115941487_HDR.jpg", alt: "Founders Club event photo", caption: "Founders Club event", width: 4096, height: 3072 },
  { src: "/images/projects/founders-club/IMG_20260305_175935655_HDR.jpg", alt: "Founders Club event photo", caption: "Founders Club event", width: 4096, height: 3072 },
  { src: "/images/projects/founders-club/IMG_20251007_175318746_HDR_AE.jpg", alt: "Founders Club operations photo", caption: "Operations at a Founders Club event", width: 4096, height: 3072 },
  { src: "/images/projects/founders-club/IMG_20260123_185603251_HDR~2.jpg", alt: "Founders Club student event photo", caption: "Students at a Founders Club event", width: 3280, height: 2460 },
  { src: "/images/projects/founders-club/IMG_20260123_185713699_HDR.jpg", alt: "Founders Club campus event photo", caption: "Founders Club campus event", width: 3280, height: 2460 },
  { src: "/images/projects/founders-club/IMG_20260817_090438189_HDR_PCT.jpg", alt: "Founders Club event photo", caption: "Founders Club event", width: 4096, height: 2304 },
  { src: "/images/projects/founders-club/IMG_20260831_172223187_HDR_PCT.jpg", alt: "Founders Club event photo", caption: "Founders Club event", width: 4096, height: 2304 },
  { src: "/images/projects/founders-club/WhatsApp Image 2026-12-15 at 6.57.54 PM.jpeg", alt: "Founders Club WhatsApp event photo", caption: "Founders Club event", width: 1280, height: 963 },
  { src: "/images/projects/founders-club/WhatsApp Image 2026-12-15 at 6.57.56 PM.jpeg", alt: "Founders Club WhatsApp event photo", caption: "Founders Club event", width: 1280, height: 960 },
  { src: "/images/projects/founders-club/WhatsApp Image 2026-12-15 at 6.57.57 PM.jpeg", alt: "Founders Club WhatsApp event photo", caption: "Founders Club event", width: 1280, height: 963 },
  { src: "/images/projects/founders-club/IMG-20260922-WA0052~2.jpg", alt: "Founders Club mobile event photo", caption: "Founders Club event", width: 623, height: 847 },
  { src: "/images/projects/founders-club/vfd.jpeg", alt: "Founders Club event photo", caption: "Founders Club event", width: 1280, height: 963 },
];

const TOC = [
  ["about", "About the club"],
  ["why", "Why I joined"],
  ["growth", "How my role grew"],
  ["problem", "The problem"],
  ["owned", "What I owned"],
  ["systems", "The systems I introduced"],
  ["events", "Flagship events"],
  ["results", "Results"],
  ["learned", "What I learned"],
];

function CaseImageTile({
  image,
  index,
  onOpen,
  className = "",
}: {
  image: CaseImage;
  index: number;
  onOpen: (index: number) => void;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      className={`group relative overflow-hidden rounded-2xl border border-border-glass bg-bg-secondary text-left ${className}`}
      aria-label={`Open image: ${image.alt}`}
    >
      {failed ? (
        <div className="flex h-full min-h-48 items-center justify-center px-4 text-center text-sm text-text-tertiary">Photo unavailable</div>
      ) : (
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      )}
    </button>
  );
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, transform: "translateY(12px)" }}
      whileInView={reduceMotion ? undefined : { opacity: 1, transform: "translateY(0)" }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ImageFull({ image, index, onOpen }: { image: CaseImage; index: number; onOpen: (index: number) => void }) {
  return (
    <Reveal className="mx-auto w-[calc(100vw-2rem)] max-w-[1100px]">
      <figure>
        <CaseImageTile image={image} index={index} onOpen={onOpen} className="h-[220px] w-full sm:h-[420px] lg:h-[600px]" />
        <figcaption className="mt-3 text-center text-xs leading-relaxed text-text-tertiary">{image.caption}</figcaption>
      </figure>
    </Reveal>
  );
}

function ImagePair({ images, indexes, onOpen }: { images: CaseImage[]; indexes: number[]; onOpen: (index: number) => void }) {
  return (
    <Reveal className="mx-auto w-[calc(100vw-2rem)] max-w-[1100px]">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {images.map((image, position) => (
          <figure key={image.src}>
            <CaseImageTile image={image} index={indexes[position]} onOpen={onOpen} className="h-[260px] w-full sm:h-[360px]" />
            <figcaption className="mt-2 text-xs text-text-tertiary">{image.caption}</figcaption>
          </figure>
        ))}
      </div>
    </Reveal>
  );
}

function ImageCollage({ images, indexes, onOpen }: { images: CaseImage[]; indexes: number[]; onOpen: (index: number) => void }) {
  return (
    <Reveal className="mx-auto w-[calc(100vw-2rem)] max-w-[1100px]">
      <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-12 sm:grid-rows-2">
        {images.map((image, position) => (
          <CaseImageTile
            key={image.src}
            image={image}
            index={indexes[position]}
            onOpen={onOpen}
            className={
              images.length >= 3
                ? position === 0
                  ? "h-64 sm:col-span-7 sm:row-span-2 sm:h-[520px]"
                  : position === 1
                    ? "h-52 sm:col-span-5 sm:h-[255px]"
                    : "h-52 sm:col-span-5 sm:h-[255px]"
                : "h-64"
            }
          />
        ))}
      </div>
    </Reveal>
  );
}

export default function FoundersClubCaseStudy() {
  const [activeSection, setActiveSection] = useState("about");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0.05, 0.25, 0.5] }
    );
    TOC.forEach(([id]) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLButtonElement>("[data-lightbox-close]")?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowLeft") setLightboxIndex((current) => current === null ? null : (current - 1 + FOUNDERS_IMAGES.length) % FOUNDERS_IMAGES.length);
      if (event.key === "ArrowRight") setLightboxIndex((current) => current === null ? null : (current + 1) % FOUNDERS_IMAGES.length);
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled]), [href], [tabindex]:not([tabindex='-1'])"));
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [lightboxIndex]);

  const touchStart = useRef<number | null>(null);
  const currentImage = lightboxIndex === null ? null : FOUNDERS_IMAGES[lightboxIndex];

  return (
    <main className="min-h-screen bg-bg text-text-primary">
      <header className="sticky top-0 z-40 border-b border-border-glass bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center px-4 sm:px-6">
          <Link href="/#projects" className="inline-flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-accent">
            <ArrowLeft size={16} /> Back to portfolio
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14">
        <header className="mx-auto max-w-[720px]">
          <span className="inline-flex rounded-full border border-accent/20 bg-accent-muted px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider text-accent">Operations &amp; Leadership</span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">Founders Club SRMIST: Operations &amp; Quality Control</h1>
          <p className="mt-5 text-lg leading-relaxed text-text-secondary sm:text-xl">How I helped improve event readiness, check-in, and volunteer coordination at Founders Club.</p>
        </header>

        <aside className="mx-auto mt-8 max-w-[720px] rounded-2xl border border-border-glass bg-surface p-5 sm:p-6" aria-label="At a glance">
          <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-accent">At a glance</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div><dt className="text-xs text-text-tertiary">Role</dt><dd className="mt-1 text-sm leading-relaxed">Operations &amp; Marketing Member, then Associate Lead, now Lead of Operations &amp; Quality</dd></div>
            <div><dt className="text-xs text-text-tertiary">Organisation</dt><dd className="mt-1 text-sm leading-relaxed">Founders Club, SRM Institute of Science and Technology, Chennai</dd></div>
            <div><dt className="text-xs text-text-tertiary">Period</dt><dd className="mt-1 text-sm">Aug 2025 to Present</dd></div>
            <div><dt className="text-xs text-text-tertiary">Scope</dt><dd className="mt-1 text-sm leading-relaxed">Flagship hackathons, bootcamps and talks for hundreds of students</dd></div>
          </dl>
        </aside>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[150px_minmax(0,720px)_150px] lg:justify-center">
          <aside className="sticky top-20 hidden max-h-[calc(100vh-6rem)] overflow-y-auto lg:block" aria-label="Table of contents">
            <p className="mb-3 text-xs font-mono font-bold uppercase tracking-wider text-text-tertiary">In this case study</p>
            <nav className="space-y-1">
              {TOC.map(([id, label]) => (
                <a key={id} href={`#${id}`} className={`block border-l px-3 py-1.5 text-xs leading-relaxed transition-colors ${activeSection === id ? "border-accent text-accent" : "border-border-glass text-text-tertiary hover:text-text-primary"}`}>{label}</a>
              ))}
            </nav>
          </aside>

          <div className="min-w-0 space-y-14">
            <section id="about" className="mx-auto max-w-[720px] scroll-mt-24">
              <h2 className="font-display text-3xl font-bold text-accent">1. About the club</h2>
              <p className="mt-4 leading-7 text-text-secondary">Founders Club is SRMIST&apos;s student entrepreneurship community. It runs hackathons, workshops, bootcamps, tech talks, and startup events, often with support from the Directorate of Entrepreneurship and Innovation (DEI) at SRM.</p>
              <div className="mt-8"><ImageFull image={FOUNDERS_IMAGES[0]} index={0} onOpen={setLightboxIndex} /></div>
            </section>

            <section id="why" className="mx-auto max-w-[720px] scroll-mt-24">
              <h2 className="font-display text-3xl font-bold text-accent">2. Why I joined</h2>
              <p className="mt-4 leading-7 text-text-secondary">I have always been interested in business and entrepreneurship, and I enjoy organising events. I joined the operations and marketing team in August 2025 to learn how student events are planned and run.</p>
              <div className="mt-8"><ImagePair images={[FOUNDERS_IMAGES[1], FOUNDERS_IMAGES[2]]} indexes={[1, 2]} onOpen={setLightboxIndex} /></div>
            </section>

            <section id="growth" className="mx-auto max-w-[720px] scroll-mt-24">
              <h2 className="font-display text-3xl font-bold text-accent">3. How my role grew</h2>
              <ul className="mt-5 space-y-4 text-text-secondary">
                <li><strong className="text-text-primary">Aug 2025:</strong> Joined as an Operations &amp; Marketing Member. I handled registrations and participant check-in and helped plan digital campaigns with mentors and partners.</li>
                <li><strong className="text-text-primary">Associate Lead:</strong> Took on execution quality for the club&apos;s technical events.</li>
                <li><strong className="text-text-primary">Apr 2026 to present:</strong> Lead operations and quality, including event preparation and volunteer coordination.</li>
              </ul>
            </section>

            <section id="problem" className="mx-auto max-w-[720px] scroll-mt-24">
              <h2 className="font-display text-3xl font-bold text-accent">4. The problem</h2>
              <p className="mt-4 leading-7 text-text-secondary">Before we introduced shared processes, on-time readiness was about 60%. Registration, check-in, and day-of coordination often depended on which volunteers were available, and lessons from one event did not always carry over to the next.</p>
              <div className="mt-8"><ImageCollage images={[FOUNDERS_IMAGES[3], FOUNDERS_IMAGES[4], FOUNDERS_IMAGES[5]]} indexes={[3, 4, 5]} onOpen={setLightboxIndex} /></div>
            </section>

            <section id="owned" className="mx-auto max-w-[720px] scroll-mt-24">
              <h2 className="font-display text-3xl font-bold text-accent">5. What I owned</h2>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-text-secondary">
                <li>Registrations and participant check-in flows for large events</li><li>Digital campaigns and marketing coordination with mentors and partners</li><li>Pre-event readiness and quality control</li><li>Volunteer coordination across a team of about 10</li><li>Post-event review and feedback</li>
              </ul>
            </section>

            <section id="systems" className="mx-auto max-w-[720px] scroll-mt-24">
              <h2 className="font-display text-3xl font-bold text-accent">6. The systems I introduced</h2>
              <div className="mt-5 space-y-5 leading-7 text-text-secondary">
                <p><strong className="text-text-primary">Pre-event QC checklists.</strong> The shared checklist covered the venue, registration, check-in, volunteer roles, and communications. On-time readiness improved from about 60% to about 90%.</p>
                <p><strong className="text-text-primary">Check-in and event workflows.</strong> We used the same check-in flow and event playbook so volunteers could follow consistent steps at each event.</p>
                <p><strong className="text-text-primary">Post-event reviews and feedback.</strong> After events, the team discussed what worked and what to change. Our feedback form received responses from about 35% of a roughly 10-volunteer team.</p>
              </div>
            </section>

            <section id="events" className="mx-auto max-w-[720px] scroll-mt-24">
              <h2 className="font-display text-3xl font-bold text-accent">7. Flagship events</h2>
              <div className="mt-5 space-y-6 leading-7 text-text-secondary">
                <p><strong className="text-text-primary">SRM Innovation Hackathon.</strong> I co-coordinated this hackathon of about 150 participants, owning registrations and participant check-in.</p>
                <p><strong className="text-text-primary">Foundathon 3.0.</strong> I supported the club&apos;s 36-hour hackathon, held from 9 to 11 March 2026. More than 500 students took part across 10 tracks. I helped with registrations and participant check-in during the event.</p>
                <div className="pt-2"><ImageFull image={FOUNDERS_IMAGES[6]} index={6} onOpen={setLightboxIndex} /></div>
              </div>
              <div className="mt-8"><ImagePair images={[FOUNDERS_IMAGES[7], FOUNDERS_IMAGES[8]]} indexes={[7, 8]} onOpen={setLightboxIndex} /></div>
            </section>

            <section id="results" className="mx-auto max-w-[720px] scroll-mt-24">
              <h2 className="font-display text-3xl font-bold text-accent">8. Results</h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  ["~60% to ~90%", "on-time readiness"],
                  ["~500", "students reached"],
                  ["~10", "volunteers coordinated"],
                  ["~35%", "feedback response"],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-border-glass bg-surface p-5"><p className="font-display text-2xl font-bold text-accent">{value}</p><p className="mt-1 text-sm text-text-secondary">{label}</p></div>
                ))}
              </div>
            </section>

            <section id="learned" className="mx-auto max-w-[720px] scroll-mt-24">
              <h2 className="font-display text-3xl font-bold text-accent">9. What I learned</h2>
              <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-text-secondary">
                <li>The checklist helped volunteers catch missing details without relying on one person to remember everything.</li>
                <li>Registration and check-in shape how students experience an event. I started looking at those steps as flows that could be made clearer.</li>
                <li>The feedback form and post-event reviews gave us a practical way to decide what to change for the next event.</li>
                <li>I enjoyed seeing how changes to the event process affected participants. That experience helped draw me toward product management.</li>
              </ul>
            </section>

            <section className="mx-auto max-w-[720px]" aria-labelledby="more-events">
              <h2 id="more-events" className="font-display text-3xl font-bold text-accent">More from the events</h2>
              <div className="mt-6"><ImageCollage images={[FOUNDERS_IMAGES[9], FOUNDERS_IMAGES[10], FOUNDERS_IMAGES[11], FOUNDERS_IMAGES[12]]} indexes={[9, 10, 11, 12]} onOpen={setLightboxIndex} /></div>
            </section>
          </div>
          <div aria-hidden="true" />
        </div>
      </article>

      {currentImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => { if (event.currentTarget === event.target) setLightboxIndex(null); }}
          onTouchStart={(event) => { touchStart.current = event.changedTouches[0].clientX; }}
          onTouchEnd={(event) => {
            if (touchStart.current === null) return;
            const distance = event.changedTouches[0].clientX - touchStart.current;
            if (Math.abs(distance) > 50) setLightboxIndex((current) => current === null ? null : (current + (distance < 0 ? 1 : -1) + FOUNDERS_IMAGES.length) % FOUNDERS_IMAGES.length);
            touchStart.current = null;
          }}
        >
          <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="founders-lightbox-caption" className="relative flex max-h-[calc(100vh-1.5rem)] w-full max-w-5xl flex-col rounded-2xl border border-border-glass bg-bg p-3 shadow-2xl sm:p-5">
            <button type="button" data-lightbox-close onClick={() => setLightboxIndex(null)} aria-label="Close image gallery" className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-border-glass bg-bg text-text-primary hover:text-accent"><X size={18} /></button>
            <img src={currentImage.src} alt={currentImage.alt} width={currentImage.width} height={currentImage.height} decoding="async" className="max-h-[calc(100vh-8rem)] w-full rounded-xl object-contain" />
            <button type="button" onClick={() => setLightboxIndex((current) => current === null ? null : (current - 1 + FOUNDERS_IMAGES.length) % FOUNDERS_IMAGES.length)} aria-label="Previous image" className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border-glass bg-bg text-text-primary hover:text-accent"><ChevronLeft size={18} /></button>
            <button type="button" onClick={() => setLightboxIndex((current) => current === null ? null : (current + 1) % FOUNDERS_IMAGES.length)} aria-label="Next image" className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border-glass bg-bg text-text-primary hover:text-accent"><ChevronRight size={18} /></button>
            <p id="founders-lightbox-caption" className="mt-3 px-10 text-center text-sm text-text-secondary">{currentImage.caption}</p>
          </div>
        </div>
      )}
    </main>
  );
}
