import type { ImageMetadata } from "astro";
import stableDay from "../assets/media/screen-stable-day.webp";
import horseTack from "../assets/media/screen-horse-tack.webp";
import night from "../assets/media/screen-night.webp";
import shop from "../assets/media/screen-shop.webp";
import apples from "../assets/media/art-apples.webp";
import brush from "../assets/media/art-brush.webp";
import saddle from "../assets/media/art-saddle.webp";
import horse from "../assets/media/art-horse.webp";
import girlRiding from "../assets/media/crop-girl-riding.webp";
import mila from "../assets/media/art-mila.webp";
import ida from "../assets/media/art-ida.webp";
import rosette from "../assets/media/art-rosette.webp";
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
  alive: { src: horseTack, kind: "screen", alt: "A chestnut horse with a brown saddle and a pink bridle stands in the stable between two girls." },
  stories: { src: night, kind: "screen", alt: "The stable at night in soft colours: the horse rests behind its closed stall door, the girls stand nearby." },
  price: { src: shop, kind: "screen", alt: "The play shop open over the stable: apples, a sack of feed, a box and a bucket, each priced in pretend coins." },
  "play-feed": { src: apples, kind: "art", alt: "A basket of red and green apples." },
  "play-groom": { src: brush, kind: "art", alt: "A pink grooming brush." },
  "play-dress": { src: saddle, kind: "art", alt: "A brown saddle." },
  "play-ride": { src: girlRiding, kind: "art", alt: "A girl rides a saddled chestnut horse in the stable; her friend stands beside it." },
  "lost-horse": { src: horse, kind: "art", alt: "A chestnut horse with a white blaze and a pale mane." },
  "page-parents": { src: mila, kind: "art", alt: "Mila, a smiling girl with curly hair, a pink hoodie and a horse on her T-shirt." },
  "page-privacy": { src: ida, kind: "art", alt: "Ida, a smiling girl with long plaits, holding her riding helmet." },
  "page-support": { src: rosette, kind: "art", alt: "A yellow rosette with long ribbons." },
};

/** The share image (1200×630) of every page: og:image and twitter:image. */
export const ogImage = og;
