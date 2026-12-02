"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Maximize2, Play, X } from "lucide-react";
import { CONTACT, PORTFOLIO, PORTFOLIO_FILTERS, PORTFOLIO_INITIAL } from "@/lib/content";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Overlay } from "@/components/ui/Modal";
import { InstagramIcon } from "@/components/ui/icons";

type Filter = (typeof PORTFOLIO_FILTERS)[number];

/**
 * "Room reveals" gallery.
 * - home:   first nine pieces; "View more work" links to /portfolio.
 * - expand: first nine pieces; "View more work" reveals the rest in place (Events page).
 * - full:   every piece, no heading or Instagram link (the Portfolio page supplies its own).
 */
export function Portfolio({ mode = "home" }: { mode?: "home" | "expand" | "full" }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [expanded, setExpanded] = useState(mode === "full");
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [fading, setFading] = useState(false);
  const close = useCallback(() => setOpenIdx(null), []);

  const items = filter === "All" ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === filter);
  const visible = expanded ? items : items.slice(0, PORTFOLIO_INITIAL);
  const hidden = items.length - visible.length;
  const open = openIdx === null ? null : visible[openIdx];

  const step = useCallback(
    (d: number) => setOpenIdx((i) => (i === null ? i : (i + d + visible.length) % visible.length)),
    [visible.length],
  );

  // Smooth filter change: fade the grid out, swap the items, fade back in.
  const choose = (f: Filter) => {
    if (f === filter) return;
    setFading(true);
    window.setTimeout(() => {
      setFilter(f);
      if (mode !== "full") setExpanded(false);
      setFading(false);
    }, 220);
  };

  // Keep the open item in range if the visible list changes underneath the lightbox.
  useEffect(() => {
    if (openIdx !== null && openIdx >= visible.length) setOpenIdx(null);
  }, [openIdx, visible.length]);

  const onLightboxKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    },
    [step],
  );

  const navBtn =
    "absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-copper/40 bg-signature/60 text-ivory backdrop-blur-md transition-colors hover:border-copper hover:text-copper-light";

  return (
    <section id="portfolio" className="relative overflow-hidden bg-champagne px-5 py-24 sm:px-8 lg:py-32">
      <div className="pointer-events-none absolute -right-32 top-24 h-96 w-96 rounded-full bg-blush/40 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal
          className={`flex flex-col gap-8 lg:flex-row lg:items-end ${mode === "full" ? "lg:justify-center" : "lg:justify-between"}`}
        >
          {mode !== "full" && (
            <div>
              <p className="label-caps text-copper-deep">Portfolio</p>
              <h2 className="mt-4 font-display text-[clamp(2.1rem,4.6vw,3.5rem)] font-medium leading-[1.08] text-ink">
                Room <span className="italic text-copper-deep">reveals.</span>
              </h2>
            </div>
          )}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter portfolio">
            {PORTFOLIO_FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => choose(f)}
                className={`min-h-[42px] rounded-full border px-5 text-[11px] uppercase tracking-[0.18em] transition-all duration-300 ${
                  filter === f
                    ? "border-ink bg-ink text-champagne"
                    : "border-copper/40 text-ink/70 hover:border-copper hover:text-ink"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <div
          className={`mt-12 columns-2 gap-4 transition-opacity duration-200 motion-reduce:transition-none lg:columns-3 lg:gap-5 ${
            fading ? "opacity-0" : "opacity-100"
          }`}
        >
          {visible.map((p, i) => (
            <Reveal
              key={`${filter}-${p.src}`}
              delay={(i % PORTFOLIO_INITIAL) * 60}
              className="mb-4 break-inside-avoid lg:mb-5"
            >
              <button
                type="button"
                onClick={() => setOpenIdx(i)}
                aria-label={`${p.video ? "Play video" : "Open"}: ${p.alt}`}
                className="lit-card group relative block w-full overflow-hidden rounded-[28px] border border-copper/25 text-left"
              >
                <div
                  className={`relative w-full overflow-hidden transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04] ${
                    p.tall ? "h-[300px] sm:h-[440px]" : "h-[200px] sm:h-[300px]"
                  }`}
                >
                  <Photo src={p.src} alt={p.alt} sizes="(min-width: 1024px) 33vw, 50vw" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-signature/70 via-transparent to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-40" />
                {p.video ? (
                  <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/60 bg-signature/50 text-ivory backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>
                ) : (
                  <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/50 bg-signature/40 text-ivory opacity-0 backdrop-blur-md transition-opacity duration-500 group-hover:opacity-100">
                    <Maximize2 className="h-5 w-5" />
                  </span>
                )}
                <span className="label-caps absolute bottom-4 left-4 text-ivory/90">
                  {p.category}
                  {p.video && " · Video"}
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        {mode === "home" && (
          <div className="mt-8 text-center">
            <Link
              href="/portfolio"
              className="inline-flex min-h-[46px] items-center rounded-full border border-ink/80 px-7 text-[11px] uppercase tracking-[0.2em] text-ink transition-all duration-300 hover:bg-ink hover:text-champagne"
            >
              View more work{hidden > 0 ? ` (${hidden})` : ""}
            </Link>
          </div>
        )}

        {mode === "expand" && (hidden > 0 || expanded) && items.length > PORTFOLIO_INITIAL && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => {
                if (expanded) document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
                setExpanded((e) => !e);
              }}
              aria-expanded={expanded}
              className="min-h-[46px] rounded-full border border-ink/80 px-7 text-[11px] uppercase tracking-[0.2em] text-ink transition-all duration-300 hover:bg-ink hover:text-champagne"
            >
              {expanded ? "Show less" : `View more work (${hidden})`}
            </button>
          </div>
        )}

        {mode !== "full" && (
          <Reveal className="mt-12 text-center">
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`See more on Instagram ${CONTACT.instagramHandle} (opens in a new tab)`}
              className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] text-copper-deep transition-colors hover:text-ink"
            >
              <InstagramIcon className="h-4 w-4" />
              See more on Instagram {CONTACT.instagramHandle}
            </a>
          </Reveal>
        )}
      </div>

      {open && openIdx !== null && (
        <Overlay
          label={open.alt}
          onClose={close}
          onKeyDown={onLightboxKey}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-signature/92 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={close}
            aria-label={open.video ? "Close video" : "Close image"}
            className="absolute right-5 top-5 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-copper/40 text-ivory"
          >
            <X className="h-5 w-5" />
          </button>
          {visible.length > 1 && (
            <>
              <button type="button" onClick={() => step(-1)} aria-label="Previous" className={`${navBtn} left-3 sm:left-6`}>
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next" className={`${navBtn} right-3 sm:right-6`}>
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
          <figure className="w-full max-w-4xl px-12 sm:px-16">
            <div
              key={open.src}
              className="h-[62vh] w-full overflow-hidden rounded-[28px] border border-copper/30 bg-signature/60 sm:h-[72vh]"
              style={{ animation: "saf-uplight 350ms ease both" }}
            >
              {open.video ? (
                <video
                  src={open.video}
                  poster={open.src}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              ) : (
                <Photo src={open.src} alt={open.alt} sizes="(min-width: 896px) 896px, 100vw" contain />
              )}
            </div>
            <figcaption className="mt-4 text-center">
              <span className="label-caps text-copper-light">{open.category}</span>
              <p className="mt-2 text-[13.5px] text-ivory/60">{open.alt}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-ivory/35" aria-live="polite">
                {openIdx + 1} / {visible.length}
              </p>
            </figcaption>
          </figure>
        </Overlay>
      )}
    </section>
  );
}
