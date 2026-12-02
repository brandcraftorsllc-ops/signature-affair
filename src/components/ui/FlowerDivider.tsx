/* eslint-disable @next/next/no-img-element -- tiny decorative SVG; next/image adds nothing here */

/** Decorative divider: thin copper line, the magnolia from Dee's logo, thin copper line. */
export function FlowerDivider({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-copper/70 sm:w-14" />
      <img src="/icons/flower-ornament.svg" alt="" width={26} height={22} className="h-[22px] w-[26px] shrink-0" />
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-copper/70 sm:w-14" />
    </span>
  );
}
