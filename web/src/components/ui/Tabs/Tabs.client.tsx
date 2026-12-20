"use client";

import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { tabPanelVariants } from "@/lib/motion/variants";
import { cn } from "@/lib/utils/cn";

export type TabItem = {
  id: string;
  label: string;
  content: ReactNode;
};

export type TabsProps = {
  items: TabItem[];
  defaultId?: string;
  /** Accessible name for the tablist. */
  label?: string;
  className?: string;
};

/* M6: tablist with arrow keys, Home and End; active indicator slides with a soft spring;
   panel cross-fades with an 8 px shift. Motion is disabled by MotionConfig under reduced motion. */
export function Tabs({
  items,
  defaultId,
  label = "Tabs",
  className,
}: TabsProps) {
  const baseId = useId();
  const [activeId, setActiveId] = useState(defaultId ?? items[0]?.id ?? "");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = items.find((item) => item.id === activeId) ?? items[0];

  function select(index: number) {
    const item = items[index];
    if (!item) return;
    setActiveId(item.id);
    tabRefs.current[index]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const current = items.findIndex((item) => item.id === active?.id);
    if (event.key === "ArrowRight") {
      event.preventDefault();
      select((current + 1) % items.length);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      select((current - 1 + items.length) % items.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      select(0);
    } else if (event.key === "End") {
      event.preventDefault();
      select(items.length - 1);
    }
  }

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="relative inline-flex gap-1 rounded-sm bg-(--hairline) p-1"
      >
        {items.map((item, index) => {
          const selected = item.id === active?.id;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={cn(
                "relative min-h-11 rounded-xs px-4 text-small font-medium transition-colors duration-(--duration-fast) ease-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500",
                selected
                  ? "text-(--fg)"
                  : "text-(--fg-muted) hover:text-(--fg)",
              )}
            >
              {selected ? (
                <motion.span
                  layoutId={`${baseId}-tab-indicator`}
                  transition={{
                    type: "spring",
                    stiffness: 220,
                    damping: 26,
                    mass: 1,
                  }}
                  className="absolute inset-0 rounded-xs bg-(--surface) shadow-(--surface-ring)"
                  aria-hidden="true"
                />
              ) : null}
              <span className="relative">{item.label}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {active ? (
            <motion.div
              key={active.id}
              role="tabpanel"
              id={`${baseId}-panel-${active.id}`}
              aria-labelledby={`${baseId}-tab-${active.id}`}
              variants={tabPanelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {active.content}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
