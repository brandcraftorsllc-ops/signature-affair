import Image, { type StaticImageData } from "next/image";

/**
 * Fills its positioned parent with an object-cover image, mirroring the
 * Base44 image wrapper (relative span > absolute img).
 */
export function Photo({
  src,
  alt,
  sizes,
  priority = false,
  contain = false,
  position,
}: {
  src: string | StaticImageData;
  alt: string;
  sizes: string;
  priority?: boolean;
  contain?: boolean;
  /** object-position, e.g. "50% 20%". */
  position?: string;
}) {
  return (
    <span className="relative block h-full w-full overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        quality={82}
        className={contain ? "object-contain" : "object-cover"}
        style={position ? { objectPosition: position } : undefined}
      />
    </span>
  );
}
