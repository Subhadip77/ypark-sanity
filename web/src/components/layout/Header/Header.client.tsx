"use client";

import dynamic from "next/dynamic";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { ChevronDown, Close, Menu } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/layout/Wordmark";
import type { NavLink, ProductItem } from "@/components/layout/defaults";
import { cn } from "@/lib/utils/cn";

// Menus are only mounted after first open, so their Motion code stays out of the first load.
const SolutionsMenu = dynamic(
  () =>
    import("@/components/layout/SolutionsMenu").then(
      (mod) => mod.SolutionsMenu,
    ),
  { ssr: false },
);
const MobileNav = dynamic(
  () => import("@/components/layout/MobileNav").then((mod) => mod.MobileNav),
  { ssr: false },
);

export type HeaderProps = {
  products: ProductItem[];
  navLinks: NavLink[];
  primaryCta: NavLink;
  secondaryCta: NavLink;
  /** True when the page opens on a dark hero: header is transparent until 8 px of scroll. */
  overDark?: boolean;
  /** Suffix for menu ids so several headers can coexist on the style guide page. */
  idPrefix?: string;
  className?: string;
};

/* M4: transparent over a dark hero, then ink-900/70 with 14 px blur and a hairline after 8 px of
   scroll, toggled by an IntersectionObserver sentinel (no scroll listener). Light pages stay
   white/80 with blur. Also owns the Solutions menu and mobile sheet state. */
export function HeaderBar({
  products,
  navLinks,
  primaryCta,
  secondaryCta,
  overDark = false,
  idPrefix = "",
  className,
}: HeaderProps) {
  const solutionsId = `${idPrefix}solutions-menu`;
  const mobileId = `${idPrefix}mobile-nav`;
  const [scrolled, setScrolled] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [solutionsLoaded, setSolutionsLoaded] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileLoaded, setMobileLoaded] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  const closeSolutions = useCallback(() => setSolutionsOpen(false), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const onDark = overDark;
  const surfaceClass = overDark
    ? scrolled
      ? "border-white/10 bg-ink-900/70 text-white backdrop-blur-md"
      : "border-transparent bg-transparent text-white"
    : "border-(--hairline) bg-white/80 text-ink-900 backdrop-blur-md";

  function onSolutionsTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSolutionsLoaded(true);
      setSolutionsOpen(true);
    }
  }

  return (
    <>
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 h-2 w-full"
      />
      <header
        className={cn(
          "sticky top-0 z-50 h-(--header-h) border-b transition-[background-color,border-color,color] duration-200 ease-standard",
          surfaceClass,
          className,
        )}
      >
        <Container className="flex h-full items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Wordmark className={onDark ? "text-white" : "text-ink-900"} />
            <nav
              aria-label="Primary"
              className="relative hidden items-center gap-1 lg:flex"
            >
              <button
                ref={triggerRef}
                type="button"
                aria-expanded={solutionsOpen}
                aria-controls={solutionsOpen ? solutionsId : undefined}
                onClick={() => {
                  setSolutionsLoaded(true);
                  setSolutionsOpen((open) => !open);
                }}
                onKeyDown={onSolutionsTriggerKeyDown}
                className={cn(
                  "inline-flex h-11 items-center gap-1 rounded-xs px-3 text-small font-medium transition-colors duration-(--duration-fast) ease-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500",
                  onDark
                    ? "text-white/80 hover:text-white"
                    : "text-slate-500 hover:text-ink-900",
                )}
              >
                Solutions
                <ChevronDown
                  size={20}
                  className={cn(
                    "transition-transform duration-(--duration-base) ease-standard",
                    solutionsOpen && "rotate-180",
                  )}
                />
              </button>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "inline-flex h-11 items-center rounded-xs px-3 text-small font-medium transition-colors duration-(--duration-fast) ease-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500",
                    onDark
                      ? "text-white/80 hover:text-white"
                      : "text-slate-500 hover:text-ink-900",
                  )}
                >
                  {link.label}
                </a>
              ))}
              {solutionsLoaded ? (
                <SolutionsMenu
                  open={solutionsOpen}
                  onClose={closeSolutions}
                  products={products}
                  triggerRef={triggerRef}
                  panelId={solutionsId}
                />
              ) : null}
            </nav>
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <Button
              href={secondaryCta.href}
              variant="secondary"
              onDark={onDark}
            >
              {secondaryCta.label}
            </Button>
            <Button href={primaryCta.href} variant="primary" onDark={onDark}>
              {primaryCta.label}
            </Button>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? mobileId : undefined}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => {
              setMobileLoaded(true);
              setMobileOpen((open) => !open);
            }}
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 lg:hidden",
              onDark ? "text-white" : "text-ink-900",
            )}
          >
            {mobileOpen ? <Close size={24} /> : <Menu size={24} />}
          </button>
        </Container>
      </header>
      {mobileLoaded ? (
        <MobileNav
          open={mobileOpen}
          onClose={closeMobile}
          products={products}
          navLinks={navLinks}
          primaryCta={primaryCta}
          secondaryCta={secondaryCta}
          triggerRef={menuButtonRef}
          id={mobileId}
        />
      ) : null}
    </>
  );
}
