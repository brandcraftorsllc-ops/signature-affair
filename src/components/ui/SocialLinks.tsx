import { Music2 } from "lucide-react";
import { CONTACT } from "@/lib/content";
import { FacebookIcon, InstagramIcon } from "@/components/ui/icons";

const cls =
  "flex h-11 w-11 items-center justify-center rounded-full border border-copper/30 text-copper-light transition-colors hover:border-copper hover:text-ivory";

/** Instagram, TikTok and Facebook icon buttons, styled like the footer's. */
export function SocialLinks({ className = "" }: { className?: string }) {
  const links = [
    { href: CONTACT.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: CONTACT.tiktok, label: "TikTok", Icon: Music2 },
    { href: CONTACT.facebook, label: "Facebook", Icon: FacebookIcon },
  ];
  return (
    <div className={`flex gap-3 ${className}`}>
      {links.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`The Signature Affair on ${label} (opens in a new tab)`}
          className={cls}
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}
