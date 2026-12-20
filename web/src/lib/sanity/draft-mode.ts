/** Only same-site relative paths may be used as a redirect target after draft mode changes. */
export function safeRedirectPath(value: string | null): string {
  if (
    !value ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.startsWith("/\\")
  ) {
    return "/";
  }
  return value;
}

export const DRAFT_MODE_COOKIE = "__prerender_bypass";
