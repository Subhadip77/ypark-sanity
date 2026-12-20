"use client";

import { useEffect, useRef, type RefObject } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Close } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { StatusPill } from "@/components/ui/StatusPill";
import { Button } from "@/components/ui/Button";
import type { NavLink, ProductItem } from "@/components/layout/defaults";
import { Wordmark } from "@/components/layout/Wordmark";

export type MobileNavProps = {
  open: boolean;
  onClose: () => void;
  products: ProductItem[];
  navLinks: NavLink[];
  primaryCta: NavLink;
  secondaryCta: NavLink;
  /** Menu button that opened the sheet; focus returns to it on close. */
  triggerRef?: RefObject<HTMLButtonElement | null>;
  /** Keeps ids unique when several demo headers render on the style guide page. */
  id?: string;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/* Full-height sheet with large tap targets (44 px+), products listed with status pills.
   While open the rest of the page is inert and Tab cycles inside the dialog; closing restores
   focus to the menu button. */
export function MobileNav({
  open,
  onClose,
  products,
  navLinks,
  primaryCta,
  secondaryCta,
  triggerRef,
  id = "mobile-nav",
}: MobileNavProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;
    const trigger = triggerRef?.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Inert every top-level layer except the sheet's own so Tab and clicks stay inside it.
    let topLayer: HTMLElement = panel;
    while (topLayer.parentElement && topLayer.parentElement !== document.body) {
      topLayer = topLayer.parentElement;
    }
    const inerted: Array<{ el: HTMLElement; wasInert: boolean }> = [];
    for (const child of Array.from(document.body.children)) {
      if (
        child === topLayer ||
        child.tagName === "SCRIPT" ||
        child.tagName === "STYLE"
      )
        continue;
      const el = child as HTMLElement;
      inerted.push({ el, wasInert: el.inert });
      el.inert = true;
    }

    function focusableItems() {
      if (!panel) return [];
      return Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusableItems();
      if (items.length === 0) {
        event.preventDefault();
        panel?.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const inside = active instanceof Node && panel?.contains(active);
      if (event.shiftKey) {
        if (!inside || active === first || active === panel) {
          event.preventDefault();
          last.focus();
        }
      } else if (!inside || active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    panel.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      for (const { el, wasInert } of inerted) el.inert = wasInert;
      trigger?.focus();
    };
  }, [open, onClose, triggerRef]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          id={id}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 top-(--header-h) bottom-0 z-40 overflow-y-auto bg-white text-ink-900 outline-none lg:hidden"
        >
          <Container className="flex min-h-full flex-col gap-8 py-6">
            <div className="flex items-center justify-between">
              <Wordmark />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="-mr-2 inline-flex size-11 items-center justify-center rounded-xs text-ink-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
              >
                <Close size={24} />
              </button>
            </div>
            <div>
              <p className="text-small font-medium text-slate-500">Solutions</p>
              <ul className="mt-3 flex flex-col gap-2">
                {products.map((product) => (
                  <li key={product.id}>
                    <a
                      href={product.href}
                      onClick={onClose}
                      className="flex min-h-12 flex-col justify-center gap-1 rounded-md bg-mist px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
                    >
                      <span className="flex items-center gap-2 text-body font-medium text-ink-900">
                        {product.name}
                        <StatusPill status={product.status} />
                      </span>
                      <span className="text-small text-slate-500">
                        {product.promise}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <nav aria-label="Primary">
              <ul className="flex flex-col divide-y divide-(--hairline) border-y border-(--hairline)">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={onClose}
                      className="flex min-h-12 items-center text-body text-ink-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto flex flex-col gap-3">
              <Button href={primaryCta.href} size="lg" onClick={onClose}>
                {primaryCta.label}
              </Button>
              <Button
                href={secondaryCta.href}
                variant="secondary"
                size="lg"
                onClick={onClose}
              >
                {secondaryCta.label}
              </Button>
            </div>
          </Container>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
