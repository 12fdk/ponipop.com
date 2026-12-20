import type { ImageMetadata } from "astro";

/**
 * Slot name → image, for MediaSlot. Only files imported here end up in the build, so the
 * masters in src/assets/media/ (docs/media.md) cost nothing until a slot uses them.
 * Wire a slot:  import hero from "../assets/media/screen-stable-day.webp";  then  hero,
 * Slot names: docs/architecture.md §7.
 */
export const media: Record<string, ImageMetadata> = {};
