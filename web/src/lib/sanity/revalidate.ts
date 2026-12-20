import { parseBody } from "next-sanity/webhook";
import type { NextRequest } from "next/server";
import { tags } from "./tags";

export type WebhookPayload = {
  _type?: string;
  slug?: string | { current?: string | null } | null;
};

const pageTypes = new Set([
  "homePage",
  "ownersPage",
  "citiesPage",
  "driversPage",
  "howItWorksPage",
  "aboutPage",
  "contactPage",
]);

function slugOf(payload: WebhookPayload): string | undefined {
  if (typeof payload.slug === "string") return payload.slug;
  return payload.slug?.current ?? undefined;
}

/** Maps a changed document to the cache tags that must be expired. */
export function tagsForWebhook(payload: WebhookPayload): string[] {
  const type = payload._type;
  const slug = slugOf(payload);

  if (type === "siteSettings") return [tags.settings];
  if (type && pageTypes.has(type)) return [tags.page(type)];
  if (type === "faq") return [tags.faqs];
  if (type === "redirect") return [tags.redirects];
  if (type === "post")
    return slug ? [tags.post(slug), tags.posts] : [tags.posts];
  if (type === "author") return [tags.posts];
  if (type === "category") return slug ? [tags.category(slug)] : [];
  if (type === "legalPage") return slug ? [tags.legal(slug)] : [];
  return [];
}

export type RevalidateOptions = {
  secret: string | undefined;
  revalidate: (tag: string) => void;
};

/**
 * Verifies the Sanity webhook signature (Sanity's documented HMAC scheme, checked by
 * next-sanity's parseBody) and expires the matching cache tags.
 */
export async function handleRevalidate(
  request: NextRequest,
  { secret, revalidate }: RevalidateOptions,
): Promise<Response> {
  if (!secret) {
    return Response.json(
      { message: "Revalidation is not configured" },
      { status: 500 },
    );
  }

  // Passing false skips parseBody's three-second wait for Content Lake consistency,
  // so the webhook responds promptly. Staleness is handled by expiring the tags below.
  const { body, isValidSignature } = await parseBody<WebhookPayload>(
    request,
    secret,
    false,
  );
  if (isValidSignature !== true) {
    return Response.json({ message: "Invalid signature" }, { status: 401 });
  }

  const revalidated = body ? tagsForWebhook(body) : [];
  for (const tag of revalidated) revalidate(tag);
  return Response.json({ revalidated });
}
