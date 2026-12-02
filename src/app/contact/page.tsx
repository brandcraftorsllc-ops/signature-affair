import { Mail, MapPin, Phone, Plane } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/sections/PageHero";
import { Inquire } from "@/components/sections/Inquire";
import { EventProcess } from "@/components/events/EventProcess";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { CONTACT, IMG } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact | Plan Your Event or Join the Academy | The Signature Affair",
  description:
    "Start your signature affair. Call (762) 235-4905, email or send an inquiry to plan your event or join the Academy. Serving Georgia & Surrounding Areas.",
  path: "/contact",
  image: IMG.inquireBackdrop,
  imageAlt: "Ivory flower wall behind a gold sweetheart table",
});

const NEXT_STEPS = [
  { title: "We review your inquiry", body: "We read every detail you share about your event or your goals." },
  { title: "We schedule a consultation", body: "We set a time to talk through your vision, priorities and questions." },
  { title: "We start designing", body: "Design, planning and every detail begin to come together." },
];

const rowCls = "flex items-start gap-4 border-b border-copper/15 py-5 last:border-b-0";
const iconCls = "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-copper/40 text-copper-light";

export default function ContactPage() {
  return (
    <SiteShell>
      <PageHero
        img={IMG.inquireBackdrop}
        alt="Ivory flower wall behind a gold sweetheart table"
        eyebrow="Contact"
        lead="Let's begin your"
        accent="signature affair."
        intro="Planning an event or ready to learn? Share a few details below, or call or email, and we will take it from there."
      />

      <section className="relative bg-signature px-5 pb-4 sm:px-8">
        <Reveal className="relative mx-auto max-w-3xl">
          <div className="glass-dark rounded-[28px] px-6 py-3 sm:px-10">
            <h2 className="sr-only">Contact details</h2>
            <ul>
              <li className={rowCls}>
                <span className={iconCls}>
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="label-caps text-copper/80">Phone</p>
                  <a href={CONTACT.phoneHref} className="mt-1 block font-display text-[1.35rem] text-ivory transition-colors hover:text-copper-light">
                    {CONTACT.phone}
                  </a>
                </div>
              </li>
              <li className={rowCls}>
                <span className={iconCls}>
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="label-caps text-copper/80">Email</p>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="mt-1 block break-words font-display text-[1.2rem] text-ivory transition-colors hover:text-copper-light"
                  >
                    {CONTACT.email}
                  </a>
                </div>
              </li>
              <li className={rowCls}>
                <span className={iconCls}>
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="label-caps text-copper/80">Location</p>
                  <p className="mt-1 text-[15.5px] text-ivory/85">Serving {CONTACT.area}</p>
                  <p className="mt-2 flex items-start gap-2 text-[14px] leading-snug text-copper-light">
                    <Plane className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {CONTACT.travel}
                  </p>
                </div>
              </li>
              <li className={`${rowCls} items-center justify-between`}>
                <p className="label-caps text-copper/80">Follow along</p>
                <SocialLinks />
              </li>
            </ul>
          </div>
        </Reveal>
      </section>

      <Inquire readQuery showHeading={false} />

      <EventProcess steps={NEXT_STEPS} eyebrow="What happens next" lead="Three simple" accent="steps." />
    </SiteShell>
  );
}
