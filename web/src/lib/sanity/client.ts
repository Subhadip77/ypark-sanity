import "server-only";
import { createClient } from "next-sanity";
import { sanityConfig } from "./env";

export function publishedClient() {
  return createClient({
    ...sanityConfig(),
    useCdn: true,
    perspective: "published",
  });
}

/**
 * Draft client for Presentation preview. The viewer token is read here, on the server,
 * and is only used when draft mode is on. It must never reach a client component.
 */
export function draftClient() {
  const token = process.env.SANITY_API_READ_TOKEN;
  if (!token)
    throw new Error("Missing environment variable SANITY_API_READ_TOKEN");
  const studioUrl = process.env.SANITY_STUDIO_ORIGIN;
  return createClient({
    ...sanityConfig(),
    token,
    useCdn: false,
    perspective: "drafts",
    ignoreBrowserTokenWarning: true,
    stega: studioUrl ? { enabled: true, studioUrl } : { enabled: false },
  });
}
