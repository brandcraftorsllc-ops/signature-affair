import { Music2 } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/sections/PageHero";
import { Portfolio } from "@/components/sections/Portfolio";
import { LocationBand } from "@/components/sections/LocationBand";
import { ButtonLink } from "@/components/ui/buttons";
import { Reveal } from "@/components/ui/Reveal";
import { InstagramIcon } from "@/components/ui/icons";
import { CONTACT, CONTACT_EVENT, IMG } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Portfolio | Room Reveals by The Signature Affair",
  description:
    "Weddings, corporate events and milestone celebrations designed by The Signature Affair. Serving Georgia & Surrounding Areas, with destination and international events welcome.",
  path: "/portfolio",
  image: IMG.weddings,
  imageAlt: "Newlyweds in front of their head table with sparklers at an event by The Signature Affair",
});

const socialCls =
  "inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full border border-copper/60 px-8 text-[11.5px] uppercase tracking-[0.2em] text-copper-light transition-all duration-300 hover:-translate-y-0.5 hover:border-copper hover:text-ivory";

export default function PortfolioPage() {
  return (
    <SiteShell>
      <PageHero
        img={IMG.weddings}
        alt="Newlyweds in front of their head table with sparklers"
        eyebrow="Portfolio"
        lead="Room"
        accent="reveals."
        intro="Weddings, corporate events and milestone celebrations, designed across Georgia and beyond."
        actions={
          <>
            <ButtonLink href={CONTACT_EVENT}>Plan My Event</ButtonLink>
            <ButtonLink href={CONTACT.instagram} variant="outline">
              Follow on Instagram
            </ButtonLink>
          </>
        }
      />

      <Portfolio mode="full" />

      <section className="relative overflow-hidden border-t border-copper/20 bg-champagne px-5 pb-24 pt-4 sm:px-8">
        <Reveal className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
          <h2 className="font-display text-[clamp(1.7rem,3.2vw,2.4rem)] font-medium leading-tight text-ink">
            Behind every <span className="italic text-copper-deep">room reveal.</span>
          </h2>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`See more on Instagram ${CONTACT.instagramHandle} (opens in a new tab)`}
              className={`${socialCls} bg-ink`}
            >
              <InstagramIcon className="h-4 w-4" />
              See more on Instagram
            </a>
            <a
              href={CONTACT.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watch The Signature Affair on TikTok (opens in a new tab)"
              className={`${socialCls} bg-ink`}
            >
              <Music2 className="h-4 w-4" aria-hidden="true" />
              Watch on TikTok
            </a>
          </div>
        </Reveal>
      </section>

      <LocationBand
        showPhone
        heading={
          <h2 className="font-display text-[clamp(1.7rem,3.2vw,2.4rem)] font-medium leading-tight text-ivory">
            Ready to <span className="text-copper-grad italic">begin?</span>
          </h2>
        }
        action={<ButtonLink href={CONTACT_EVENT}>Plan My Event</ButtonLink>}
      />
    </SiteShell>
  );
}
