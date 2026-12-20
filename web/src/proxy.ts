import { NextResponse, type NextRequest } from "next/server";
import { DRAFT_MODE_COOKIE } from "@/lib/sanity/draft-mode";

/**
 * In draft mode only, let the Studio origin frame the site so the Presentation tool
 * can show it. Normal visitors get no extra headers.
 */
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const studioOrigin = process.env.SANITY_STUDIO_ORIGIN;

  if (studioOrigin && request.cookies.has(DRAFT_MODE_COOKIE)) {
    response.headers.set(
      "Content-Security-Policy",
      `frame-ancestors ${new URL(studioOrigin).origin}`,
    );
  }
  return response;
}

export const config = {
  matcher: ["/((?!api/|_next/static|_next/image|favicon.ico|icon.svg).*)"],
};
