import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ACADEMY_INTRO, EVENT_SERVICES } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { ButtonLink } from "@/components/ui/buttons";
import { FlowerDivider } from "@/components/ui/FlowerDivider";

/** Three principles, each body taken from copy already on the site. */
const PRINCIPLES = [
  {
    title: "Design with intention",
    body: "Florals, tablescapes, draping and full room transformations, designed around the way you want your guests to feel.",
  },
  {
    title: "Plan with grace",
    body: "Every detail handled from start to finish. You enjoy the day. We run the timeline.",
  },
  {
    title: "Every detail deserves a signature",
    body: "Every event carries a signature: intention, elegance and details people remember.",
  },
];

export function HowIWork() {
  return (
    <section className="relative overflow-hidden bg-champagne px-5 py-24 sm:px-8 lg:py-32">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-blush/50 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <SectionIntro tone="light" align="center" eyebrow="How I work" lead="Designed with intention." accent="Planned with grace." />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
              <div className="glass-light flex h-full flex-col items-center rounded-[28px] p-8 text-center">
                <FlowerDivider />
                <h3 className="mt-5 font-display text-[1.5rem] leading-tight text-ink">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/70">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Service order for the About page: planning first, then design. */
const ORDER = ["full-service-planning", "partial-planning", "day-of-coordination", "design-decor"];

export function WhatIDo() {
  const services = ORDER.map((id) => EVENT_SERVICES.find((s) => s.id === id)!).filter(Boolean);
  return (
    <section className="relative overflow-hidden bg-signature px-5 py-24 sm:px-8 lg:py-32">
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <SectionIntro eyebrow="What I do" lead="Signature" accent="services." />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 100}>
              <Link
                href={`/events#${s.id}`}
                className="glass-dark group flex h-full flex-col rounded-[28px] p-7 transition-colors duration-700 hover:border-copper/70"
              >
                <h3 className="font-display text-[1.4rem] leading-tight text-ivory">{s.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ivory/65">{s.body}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-copper transition-transform duration-500 group-hover:translate-x-1">
                  Learn more
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AcademyTeaser() {
  return (
    <section className="relative overflow-hidden bg-signature px-5 pb-24 sm:px-8 lg:pb-32">
      <div
        className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(29,63,143,0.45), rgba(29,63,143,0) 70%)" }}
      />
      <Reveal className="relative mx-auto max-w-5xl">
        <div className="glass-dark flex flex-col items-start gap-8 rounded-[28px] p-8 sm:p-12 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="label-caps text-copper">The Signature Affair Academy</p>
            <h2 className="mt-4 font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-tight text-ivory">
              Turn your passion <span className="text-copper-grad italic">into your profession.</span>
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-ivory/70">{ACADEMY_INTRO}</p>
          </div>
          <ButtonLink href="/academy" className="shrink-0">
            Join the Academy
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
