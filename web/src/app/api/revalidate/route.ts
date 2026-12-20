import { handleRevalidate } from "@/lib/sanity/revalidate";
import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  return handleRevalidate(request, {
    secret: process.env.SANITY_REVALIDATE_SECRET,
    revalidate: (tag) => revalidateTag(tag, { expire: 0 }),
  });
}
