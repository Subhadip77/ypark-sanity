/* Keyboard users reach the main content before the header (WCAG 2.2 AA). */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-sm focus:bg-white focus:px-4 focus:py-2.5 focus:text-small focus:font-medium focus:text-ink-900 focus:shadow-md"
    >
      Skip to content
    </a>
  );
}
