import { TESTIMONIAL_ROWS } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

type Row = (typeof TESTIMONIAL_ROWS)[number];

/** Client reviews only; the Academy page passes its own student rows. */
const CLIENT_ROWS = TESTIMONIAL_ROWS.filter((row) => row.every((t) => t.tag !== "Academy"));

/** Defaults render the homepage version; inner pages pass only the rows that fit them. */
export function Testimonials({
  rows = CLIENT_ROWS,
  lead = "What clients",
  accent = "say.",
}: {
  rows?: readonly Row[];
  lead?: string;
  accent?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-champagne py-24 lg:py-32">
      <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-blush/50 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="label-caps text-copper-deep">Kind words</p>
          <h2 className="mt-4 font-display text-[clamp(2.1rem,4.6vw,3.5rem)] font-medium leading-[1.08] text-ink">
            {lead} <span className="italic text-copper-deep">{accent}</span>
          </h2>
          {rows.some((row) => row.some((t) => t.who.startsWith("Sample"))) && (
            <p className="mt-4 text-[12px] uppercase tracking-[0.14em] text-ink/40">
              Sample testimonials shown until real client reviews are provided.
            </p>
          )}
        </Reveal>
      </div>

      <div
        className={`relative mx-auto mt-12 grid max-w-7xl gap-5 px-5 sm:grid-cols-2 sm:px-8 ${
          Math.max(...rows.map((row) => row.length)) >= 3 ? "lg:grid-cols-3" : ""
        }`}
      >
        {rows.map((row) =>
            row.map((t, i) => (
              <Reveal key={t.quote} delay={i * 100} className="h-full">
                <article className="glass-light flex h-full flex-col justify-between rounded-[28px] p-7 sm:p-8">
                  <div>
                    <span className="inline-flex rounded-full bg-copper/15 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-copper-deep">
                      {t.tag}
                    </span>
                    <p className="mt-5 font-display text-[17px] leading-relaxed text-ink/90">
                      “{t.quote}”
                    </p>
                  </div>
                  <p className="mt-6 text-[10.5px] uppercase tracking-[0.16em] text-ink/35">{t.who}</p>
                </article>
              </Reveal>
            )),
        )}
      </div>
    </section>
  );
}
