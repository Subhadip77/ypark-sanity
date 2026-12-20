"use client";

import { useId, useState, type ReactNode } from "react";
import { Plus } from "@/components/icons";
import { cn } from "@/lib/utils/cn";

export type AccordionItem = {
  id: string;
  title: string;
  content: ReactNode;
};

export type AccordionProps = {
  items: AccordionItem[];
  /** Allow several panels open at once; default is one at a time (doc 04). */
  multiple?: boolean;
  defaultOpenId?: string;
  className?: string;
};

/* FAQ disclosure: real buttons with aria-expanded/aria-controls, hairline separators,
   panel height animated through grid rows in 240 ms (M13), instant under reduced motion. */
export function Accordion({
  items,
  multiple = false,
  defaultOpenId,
  className,
}: AccordionProps) {
  const baseId = useId();
  const [openIds, setOpenIds] = useState<string[]>(
    defaultOpenId ? [defaultOpenId] : [],
  );

  function toggle(id: string) {
    setOpenIds((current) => {
      if (current.includes(id))
        return current.filter((openId) => openId !== id);
      return multiple ? [...current, id] : [id];
    });
  }

  return (
    <div
      className={cn(
        "divide-y divide-(--hairline) border-y border-(--hairline)",
        className,
      )}
    >
      {items.map((item) => {
        const open = openIds.includes(item.id);
        const panelId = `${baseId}-${item.id}-panel`;
        const buttonId = `${baseId}-${item.id}-button`;
        return (
          <div key={item.id}>
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="flex min-h-11 w-full items-center justify-between gap-4 py-4 text-left text-body font-medium text-(--fg) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
              >
                <span>{item.title}</span>
                <Plus
                  size={20}
                  className={cn(
                    "shrink-0 text-(--fg-muted) transition-transform duration-(--duration-base) ease-standard",
                    open && "rotate-45",
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!open}
              inert={!open ? true : undefined}
              className={cn(
                "grid transition-[grid-template-rows] duration-(--duration-base) ease-standard",
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <div className="pb-4 text-(--fg-muted)">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
