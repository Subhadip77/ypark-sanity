import { draftClient } from "@/lib/sanity/client";
import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { connection } from "next/server";

// Runs per request only, so a missing token fails this route at runtime, not during the build.
export async function GET(request: Request) {
  await connection();
  const { GET: enable } = defineEnableDraftMode({ client: draftClient() });
  return enable(request);
}
