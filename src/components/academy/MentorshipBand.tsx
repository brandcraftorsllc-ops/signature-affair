import Image from "next/image";
import { ACADEMY_PHOTOS } from "@/lib/academy-photos";
import { Reveal } from "@/components/ui/Reveal";
import { InquiryButton } from "@/components/ui/InquiryButton";

const { portrait } = ACADEMY_PHOTOS;

export function MentorshipBand() {
  return (
    <section
      id="private-mentorship"
      className="relative scroll-mt-20 overflow-hidden bg-signature px-5 py-20 sm:px-8 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(29,63,143,0.45), rgba(29,63,143,0) 70%)" }}
      />
      <Reveal className="relative mx-auto max-w-5xl">
        <div className="glass-dark grid items-center gap-8 rounded-[28px] p-6 sm:p-10 md:grid-cols-12 md:gap-10 lg:p-12">
          <div className="md:col-span-5">
            {/* Shown 1.35x larger (uniform zoom, no distortion) to frame her face and upper body. */}
            <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-[28px] border border-copper/30 md:max-w-none">
              <Image
                src={portrait.src}
                alt={portrait.alt}
                width={portrait.src.width}
                height={portrait.src.height}
                sizes="(min-width: 1024px) 520px, (min-width: 768px) 52vw, 440px"
                quality={82}
                loading="lazy"
                className="absolute inset-0 h-full w-full scale-[1.35] object-cover"
                style={{ objectPosition: portrait.position, transformOrigin: portrait.position }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-signature/35 via-transparent to-transparent" />
            </div>
          </div>
          <div className="md:col-span-7">
            <p className="label-caps flex items-center gap-3 text-copper">
              Private mentorship
              <span className="rounded-full bg-ivory/10 px-3 py-1 text-[10px] tracking-[0.18em] text-ivory/80">Virtual</span>
            </p>
            <h2 className="mt-4 font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-tight text-ivory">
              Prefer one-on-one? <span className="text-copper-grad italic">Ask about private mentorship.</span>
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-ivory/70">
              Virtual one-on-one time with Dee, shaped around your goals and your pace. Inquire for availability.
            </p>
            <InquiryButton preset={{ tab: "academy", classChoice: "Private Mentorship" }} className="mt-8">
              Request Mentorship
            </InquiryButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
