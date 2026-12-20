import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import type { QueryParams } from "next-sanity";
import { draftClient, publishedClient } from "./client";

/**
 * Cached Sanity fetch. Entries carry the given cache tags so the webhook can expire
 * them with revalidateTag. In draft mode the cached scope re-runs on every request and
 * nothing is stored, so editors always see the draft.
 */
export async function sanityFetch<T>(
  query: string,
  params: QueryParams,
  tags: readonly string[],
): Promise<T> {
  "use cache";
  cacheLife("max");
  cacheTag(...tags);
  const { isEnabled } = await draftMode();
  const client = isEnabled ? draftClient() : publishedClient();
  return client.fetch<T>(query, params);
}
