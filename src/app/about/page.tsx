import { SiteShell } from "@/components/layout/SiteShell";
import { About } from "@/components/sections/About";
import { HowIWork, WhatIDo, AcademyTeaser } from "@/components/about/AboutSections";
import { SignatureStatement } from "@/components/sections/SignatureStatement";
import { Testimonials } from "@/components/sections/Testimonials";
import { LocationBand } from "@/components/sections/LocationBand";
import { ButtonLink } from "@/components/ui/buttons";
import { IMG } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Dee | Founder & Lead Designer of The Signature Affair",
  description:
    "For more than 15 years Dee has designed weddings, corporate events and celebrations, over 500 experiences and counting. Every detail deserves a signature.",
  path: "/about",
  image: IMG.dee,
  imageAlt: "Dee, founder and lead designer of The Signature Affair",
});

export default function AboutPage() {
  return (
    <SiteShell>
      <About id="about" eyebrow="About Dee" cta={null} asPageHero />
      <HowIWork />
      <WhatIDo />
      <AcademyTeaser />
      <SignatureStatement />
      <Testimonials />
      <LocationBand
        heading={
          <h2 className="font-display text-[clamp(1.7rem,3.2vw,2.4rem)] font-medium leading-tight text-ivory">
            Let&apos;s create <span className="text-copper-grad italic">your signature affair.</span>
          </h2>
        }
        action={<ButtonLink href="/contact">Work with Dee</ButtonLink>}
      />
    </SiteShell>
  );
}
