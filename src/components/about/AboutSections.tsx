import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EVENT_SERVICES } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { FlowerDivider } from "@/components/ui/FlowerDivider";

/** Founder bio, as supplied by the client. */
const FOUNDER_BIO = [
  "Her entrepreneurial journey includes successfully owning and operating an award-winning event space in Cobb County, Georgia. Over the years, she and her talented team have curated countless memorable experiences, earned exceptional client testimonials, and built a reputation for creativity, professionalism, elegance, and excellence.",
  "Her passion extends beyond designing and executing beautiful events. As an accomplished entrepreneur, educator, and mentor, she is equally passionate about empowering aspiring event professionals to discover their potential, develop their talents, and turn their Passion into Profit.",
  "Through her academy, professional development classes, and personalized mentorship, she shares her industry knowledge, proven business strategies, and firsthand experience to help others confidently navigate the event industry. Whether you aspire to become an event planner, elevate your design skills, establish your own event space, or build a profitable business, she provides the education, guidance, and tools to help turn your vision into reality.",
  "The Signature Affair represents more than a return to the event industry. It represents an evolution of passion, purpose, creativity, and excellence, with a commitment to creating extraordinary experiences while inspiring the next generation of event professionals.",
  "Whether you are seeking a beautifully curated celebration, looking to expand your creative talents, or ready to embark on your entrepreneurial journey, allow The Signature Affair to be a part of your story.",
];

export function FounderStory() {
  return (
    <section className="relative overflow-hidden bg-champagne px-5 py-24 sm:px-8 lg:py-32">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-blush/50 blur-3xl" />
      <div className="relative mx-auto max-w-3xl">
        <Reveal>
          <SectionIntro
            tone="light"
            align="center"
            eyebrow="Meet our Founder & Creative Director"
            lead="An evolution of"
            accent="passion and purpose."
          />
        </Reveal>
        <Reveal delay={120}>
          <div className="mt-12 space-y-6 text-[16px] leading-relaxed text-ink/75">
            {FOUNDER_BIO.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={200}>
          <div className="mt-14 flex flex-col items-center text-center">
            <FlowerDivider />
            <p className="mt-6 text-balance font-display text-[clamp(1.3rem,2.4vw,1.7rem)] leading-snug text-ink">
              Create with Passion. Execute with Excellence.
              <br />
              Build with Purpose.
            </p>
            <p className="mt-3 font-display text-[clamp(1.2rem,2.2vw,1.5rem)] italic text-copper-deep">
              Because Every Event Deserves a Signature.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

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
