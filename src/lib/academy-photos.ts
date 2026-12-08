import type { StaticImageData } from "next/image";
import headTable from "@/assets/academy/academy-head-table.webp";
import eventInAction from "@/assets/academy/academy-event-in-action.webp";
import cakeDetail from "@/assets/academy/academy-cake-detail.webp";
import tableNumber from "@/assets/academy/academy-table-number.webp";
import portrait from "@/assets/academy/academy-portrait.webp";

export type AcademyPhoto = { src: StaticImageData; alt: string; position: string };

/** Client photos used on the Academy page (src/assets/academy). */
export const ACADEMY_PHOTOS = {
  hero: {
    src: headTable,
    alt: "Head table with a gold hoop centerpiece, lavender florals and candles under soft violet uplighting",
    position: "50% 50%",
  },
  portrait: {
    src: portrait,
    alt: "Portrait in a black and pink sequined halter dress with a flowing magenta satin train",
    position: "50% 20%",
  },
} satisfies Record<string, AcademyPhoto>;

/**
 * One thumbnail per class card, keyed by class id. The Day-of Coordinator photo is only
 * 640x360, so cards cap thumbnails at a small width to keep it sharp.
 */
export const CLASS_PHOTOS: Record<string, AcademyPhoto> = {
  "day-of-coordinator": {
    src: eventInAction,
    alt: "Guests in gold and jewel-toned gowns dancing at a reception while the host sings into a microphone",
    position: "50% 40%",
  },
  "event-planning-business": {
    src: cakeDetail,
    alt: "Lavender celebration cake with a gold \"Golden Era 50\" topper, a mirrored D and gold and lavender spheres",
    position: "50% 55%",
  },
  "event-design-decor": {
    src: tableNumber,
    alt: "Gold mirrored arch table number 4 beside lavender florals, a champagne flute and a pillar candle",
    position: "62% 50%",
  },
};
