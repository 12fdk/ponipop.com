import type { ImageMetadata } from "astro";
import stableDay from "../assets/media/screen-stable-day.webp";
import girlBrush from "../assets/media/screen-girl-brush.webp";
import girlRiding from "../assets/media/screen-girl-riding.webp";
import shop from "../assets/media/screen-shop.webp";
import apples from "../assets/media/art-apples.webp";
import brush from "../assets/media/art-brush.webp";
import saddle from "../assets/media/art-saddle.webp";
import horse from "../assets/media/art-horse.webp";
import og from "../assets/media/og-image.png";

/**
 * Slot name → image, for MediaSlot. Only files imported here end up in the build (masters and
 * sources: docs/media.md). kind "screen": a landscape iPad screenshot, shown in a rounded frame;
 * kind "art": a cut-out with alpha, shown whole and never larger than its own size.
 * Alt text is written for parents: what the picture shows.
 */
export interface Media {
  src: ImageMetadata;
  alt: string;
  kind: "screen" | "art";
}

export const media: Record<string, Media> = {
  hero: { src: stableDay, kind: "screen", alt: "The Ponipop stable by day: a chestnut horse in its open stall, two girls beside it, a hay bale and a water bucket." },
  alive: { src: girlBrush, kind: "screen", alt: "Grooming time: a girl holds a pink brush and a bucket beside the chestnut horse, her friend in a pink jacket next to her." },
  stories: { src: girlRiding, kind: "screen", alt: "A girl rides the saddled chestnut horse in its pink bridle while her friend stands beside them in the stable." },
  price: { src: shop, kind: "screen", alt: "The play shop open over the stable: apples, a sack of feed, a box and a bucket, each priced in pretend coins." },
  "play-feed": { src: apples, kind: "art", alt: "A basket of red and green apples." },
  "play-groom": { src: brush, kind: "art", alt: "A pink grooming brush." },
  "play-dress": { src: saddle, kind: "art", alt: "A brown saddle." },
  "play-ride": { src: horse, kind: "art", alt: "A chestnut horse with a white blaze and a pale mane." },
};

/** The share image (1200×630) of every page: og:image and twitter:image. */
export const ogImage = og;
