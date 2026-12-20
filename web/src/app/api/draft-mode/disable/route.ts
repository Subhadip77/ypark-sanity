import { safeRedirectPath } from "@/lib/sanity/draft-mode";
import { draftMode } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const target = safeRedirectPath(request.nextUrl.searchParams.get("redirect"));
  const draft = await draftMode();
  draft.disable();
  return NextResponse.redirect(new URL(target, request.url));
}
