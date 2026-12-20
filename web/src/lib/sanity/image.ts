import createImageUrlBuilder, {
  type SanityImageSource,
} from "@sanity/image-url";
import { sanityConfig } from "./env";

export function urlFor(source: SanityImageSource) {
  const { projectId, dataset } = sanityConfig();
  return createImageUrlBuilder({ projectId, dataset }).image(source);
}

export function sanityImageUrl(
  source: SanityImageSource,
  width: number,
): string {
  return urlFor(source).width(width).auto("format").url();
}

/** LQIP from `asset->metadata.lqip`, used as the next/image blurDataURL. */
export function lqipPlaceholder(
  lqip: string | null | undefined,
): string | undefined {
  return lqip ?? undefined;
}
