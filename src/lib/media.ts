import type { ImageMetadata } from "astro";
import stableDay from "../assets/media/screen-stable-day.webp";
import girlBrush from "../assets/media/screen-girl-brush.webp";
import evening from "../assets/media/screen-evening.webp";
import shop from "../assets/media/screen-shop.webp";
import apples from "../assets/media/art-apples.webp";
import brush from "../assets/media/art-brush.webp";
import saddle from "../assets/media/art-saddle.webp";
import horse from "../assets/media/art-horse.webp";
import girlRiding from "../assets/media/crop-girl-riding.webp";
import mila from "../assets/media/art-mila.webp";
import ida from "../assets/media/art-ida.webp";
import rosette from "../assets/media/art-rosette.webp";
import coin from "../assets/media/crop-coin.webp";
import box from "../assets/media/crop-box.webp";
import placeStable from "../assets/media/art-place-stable.webp";
import placeYard from "../assets/media/art-place-yard.webp";
import placeBarn from "../assets/media/art-place-barn.webp";
import placePaddock from "../assets/media/art-place-paddock.webp";
import placeMeadow from "../assets/media/art-place-meadow.webp";
import noor from "../assets/media/art-noor.webp";
import zoe from "../assets/media/art-zoe.webp";
import dog from "../assets/media/art-dog.webp";
import pony from "../assets/media/art-pony.webp";
import sceneBarn from "../assets/media/scene-barn.webp";
import sceneMeadow from "../assets/media/scene-meadow.webp";
import scenePaddock from "../assets/media/scene-paddock.webp";
import sceneYard from "../assets/media/scene-yard.webp";
import og from "../assets/media/og-image.png";

/**
 * Slot name → image, for MediaSlot. Only files imported here end up in the build (masters and
 * sources: docs/media.md). kind "screen": a landscape iPad screenshot, shown in a rounded frame;
 * kind "scene": a 4:3 picture composed from the app's art, a placeholder until a real screenshot exists;
 * kind "art": a cut-out with alpha, shown whole and never larger than its own size.
 * Alt text is written for parents: what the picture shows.
 */
export interface Media {
  src: ImageMetadata;
  alt: string;
  kind: "screen" | "scene" | "art";
}

export const media: Record<string, Media> = {
  hero: { src: stableDay, kind: "screen", alt: "The Ponipop stable by day: a chestnut horse in its open stall, two girls beside it, a hay bale and a water bucket." },
  alive: { src: girlBrush, kind: "screen", alt: "Grooming time: a girl holds a pink brush and a bucket beside the chestnut horse, her friend in a pink jacket next to her." },
  stories: { src: evening, kind: "screen", alt: "The stable in warm evening light: the chestnut horse steps out of its stall, one girl stands by a hay bale with a riding helmet, the other holds a bucket." },
  price: { src: shop, kind: "screen", alt: "The play shop open over the stable: apples, a sack of feed, a box and a bucket, each priced in pretend coins." },
  "play-feed": { src: apples, kind: "art", alt: "A basket of red and green apples." },
  "play-groom": { src: brush, kind: "art", alt: "A pink grooming brush." },
  "play-dress": { src: saddle, kind: "art", alt: "A brown saddle." },
  "play-ride": { src: girlRiding, kind: "art", alt: "A girl rides a saddled chestnut horse in the stable; her friend stands beside it." },
  "place-stable": { src: placeStable, kind: "art", alt: "The red stable with a golden horseshoe on its roof." },
  "place-yard": { src: placeYard, kind: "art", alt: "The stable yard with its wash place." },
  "place-barn": { src: placeBarn, kind: "art", alt: "The barn with a hen on its roof." },
  "place-paddock": { src: placePaddock, kind: "art", alt: "The fenced paddock with an apple tree." },
  "place-meadow": { src: placeMeadow, kind: "art", alt: "The meadow with a pond and a little hut." },
  "girl-ida": { src: ida, kind: "art", alt: "Ida has long blonde hair with small plaits and holds a riding helmet." },
  "girl-mila": { src: mila, kind: "art", alt: "Mila has curly blonde hair and a pink hoodie." },
  "girl-noor": { src: noor, kind: "art", alt: "Noor has curly dark hair in two puffs and a red riding jacket." },
  "girl-zoe": { src: zoe, kind: "art", alt: "Zoe has a black bob and round glasses, and sits in her lavender wheelchair." },
  creator: { src: scenePaddock, kind: "scene", alt: "A tall chestnut horse and a small dun pony with a dark mane in the paddock, with Zoe in her wheelchair beside them." },
  barn: { src: sceneBarn, kind: "scene", alt: "In the barn: a brown and white cow, her calf, a goat, a hen with two chicks, and Mila on the straw." },
  "page-about": { src: pony, kind: "art", alt: "A small dun pony with a dark mane." },
  "page-guides": { src: dog, kind: "art", alt: "The stable dog, a black and white collie." },
  "guide-horse-games": { src: sceneYard, kind: "scene", alt: "Ida and Mila with a dun pony at the wash place in the stable yard." },
  "guide-no-ads": { src: sceneBarn, kind: "scene", alt: "Mila in the barn with a cow, a calf, a goat and a hen." },
  "guide-offline": { src: sceneMeadow, kind: "scene", alt: "Noor and a pony by the duck pond in the meadow, a dog on the other side." },
  "lost-horse": { src: horse, kind: "art", alt: "A chestnut horse with a white blaze and a pale mane." },
  "page-parents": { src: mila, kind: "art", alt: "Mila, a smiling girl with curly hair, a pink hoodie and a horse on her T-shirt." },
  "page-privacy": { src: ida, kind: "art", alt: "Ida, a smiling girl with long plaits, holding her riding helmet." },
  "page-support": { src: rosette, kind: "art", alt: "A yellow rosette with long ribbons." },
  "price-1": { src: horse, kind: "art", alt: "A chestnut horse with a white blaze and a pale mane." },
  "price-2": { src: coin, kind: "art", alt: "A gold play coin with a white star." },
  "price-3": { src: box, kind: "art", alt: "An open cardboard box full of sugar cubes." },
};

/** The share image (1200×630) of every page: og:image and twitter:image. */
export const ogImage = og;
