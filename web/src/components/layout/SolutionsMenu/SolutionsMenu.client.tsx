"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BayGrid } from "@/components/motion/BayGrid";
import { StatusPill } from "@/components/ui/StatusPill";
import type { ProductItem } from "@/components/layout/defaults";
import { panelVariants } from "@/lib/motion/variants";
import { cn } from "@/lib/utils/cn";

export type SolutionsMenuProps = {
  open: boolean;
  onClose: () => void;
  products: ProductItem[];
  /** Element that opened the menu; outside clicks there are ignored and Escape returns focus to it. */
  triggerRef: RefObject<HTMLButtonElement | null>;
  panelId: string;
  className?: string;
};

/* M5: panel fades and rises 6 px in 180 ms; a highlight rectangle slides between rows following
   hover and focus (layoutId); arrow keys move focus; close on Escape and outside click. */
export function SolutionsMenu({
  open,
  onClose,
  products,
  triggerRef,
  panelId,
  className,
}: SolutionsMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (
        panelRef.current?.contains(target) ||
        triggerRef.current?.contains(target)
      )
        return;
      onClose();
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose, triggerRef]);

  useEffect(() => {
    if (!open) return;
    // Focusing the first row also sets activeIndex through its onFocus handler.
    itemRefs.current[0]?.focus();
  }, [open]);

  function focusItem(index: number) {
    const next = (index + products.length) % products.length;
    setActiveIndex(next);
    itemRefs.current[next]?.focus();
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          id={panelId}
          role="region"
          aria-label="Solutions"
          variants={panelVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              focusItem(activeIndex + 1);
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              focusItem(activeIndex - 1);
            }
          }}
          className={cn(
            "absolute top-full left-0 z-50 mt-3 w-[min(680px,calc(100vw-32px))] rounded-lg bg-white p-2 text-ink-900 shadow-lg ring-1 ring-ink-900/[0.08]",
            className,
          )}
        >
          <ul className="flex flex-col">
            {products.map((product, index) => (
              <li key={product.id} className="relative">
                {index === activeIndex ? (
                  <motion.span
                    layoutId="solutions-highlight"
                    transition={{
                      type: "spring",
                      stiffness: 220,
                      damping: 26,
                      mass: 1,
                    }}
                    className="absolute inset-0 rounded-md bg-mist"
                    aria-hidden="true"
                  />
                ) : null}
                <a
                  ref={(node) => {
                    itemRefs.current[index] = node;
                  }}
                  href={product.href}
                  data-solutions-item
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  className="relative flex items-center justify-between gap-4 rounded-md px-3 py-3 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-500"
                >
                  <span className="flex flex-col gap-1">
                    <span className="flex items-center gap-2 text-body font-medium text-ink-900">
                      {product.name}
                      <StatusPill status={product.status} />
                    </span>
                    <span className="text-small text-slate-500">
                      {product.promise}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden h-14 w-24 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-ink-900 text-white sm:flex"
                  >
                    <BayGrid rows={1} cols={2} seed={index + 3} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
