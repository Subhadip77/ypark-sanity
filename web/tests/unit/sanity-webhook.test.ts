import { createHmac } from "node:crypto";
import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";
import { handleRevalidate, tagsForWebhook } from "@/lib/sanity/revalidate";

const secret = "test-revalidate-secret";

function sign(body: string, key: string, timestamp = Date.now()): string {
  const v1 = createHmac("sha256", key)
    .update(`${timestamp}.${body}`)
    .digest("base64url");
  return `t=${timestamp},v1=${v1}`;
}

function webhookRequest(body: string, signature: string | null): NextRequest {
  const headers: Record<string, string> = {
    "content-type": "application/json",
  };
  if (signature) headers["sanity-webhook-signature"] = signature;
  return new NextRequest("https://www.example.test/api/revalidate", {
    method: "POST",
    body,
    headers,
  });
}

describe("POST /api/revalidate signature check", () => {
  const body = JSON.stringify({ _type: "homePage", slug: null });

  it("accepts a body signed with the shared secret and expires the page tag", async () => {
    const revalidate = vi.fn();
    const response = await handleRevalidate(
      webhookRequest(body, sign(body, secret)),
      {
        secret,
        revalidate,
      },
    );

    expect(response.status).toBe(200);
    expect(revalidate).toHaveBeenCalledWith("page:homePage");
    expect(await response.json()).toEqual({ revalidated: ["page:homePage"] });
  });

  it("rejects a body signed with a different secret and expires nothing", async () => {
    const revalidate = vi.fn();
    const response = await handleRevalidate(
      webhookRequest(body, sign(body, "wrong-secret")),
      { secret, revalidate },
    );

    expect(response.status).toBe(401);
    expect(revalidate).not.toHaveBeenCalled();
  });

  it("rejects a valid signature on a body that was changed afterwards", async () => {
    const revalidate = vi.fn();
    const tampered = JSON.stringify({ _type: "siteSettings" });
    const response = await handleRevalidate(
      webhookRequest(tampered, sign(body, secret)),
      { secret, revalidate },
    );

    expect(response.status).toBe(401);
    expect(revalidate).not.toHaveBeenCalled();
  });

  it("rejects a request with no signature header", async () => {
    const revalidate = vi.fn();
    const response = await handleRevalidate(webhookRequest(body, null), {
      secret,
      revalidate,
    });

    expect(response.status).toBe(401);
    expect(revalidate).not.toHaveBeenCalled();
  });

  it("fails closed when the secret is not configured", async () => {
    const revalidate = vi.fn();
    const response = await handleRevalidate(
      webhookRequest(body, sign(body, secret)),
      {
        secret: undefined,
        revalidate,
      },
    );

    expect(response.status).toBe(500);
    expect(revalidate).not.toHaveBeenCalled();
  });
});

describe("tagsForWebhook", () => {
  it("maps singletons, faqs, redirects and posts to the agreed tags", () => {
    expect(tagsForWebhook({ _type: "siteSettings" })).toEqual(["settings"]);
    expect(tagsForWebhook({ _type: "aboutPage" })).toEqual(["page:aboutPage"]);
    expect(tagsForWebhook({ _type: "faq" })).toEqual(["faqs"]);
    expect(tagsForWebhook({ _type: "redirect" })).toEqual(["redirects"]);
    expect(
      tagsForWebhook({ _type: "post", slug: { current: "how-it-works" } }),
    ).toEqual(["post:how-it-works", "posts"]);
    expect(tagsForWebhook({ _type: "category", slug: "guides" })).toEqual([
      "category:guides",
    ]);
    expect(tagsForWebhook({ _type: "legalPage", slug: "privacy" })).toEqual([
      "legal:privacy",
    ]);
  });

  it("expires nothing for types the site does not render", () => {
    expect(tagsForWebhook({ _type: "unknownType" })).toEqual([]);
  });
});
