import { Container } from "@/components/ui/Container";
import { StatusPill } from "@/components/ui/StatusPill";
import {
  defaultContactCity,
  defaultContactEmail,
  defaultFooterColumns,
  defaultProducts,
  defaultTagline,
  type LinkColumn,
  type ProductItem,
} from "@/components/layout/defaults";
import { Wordmark } from "@/components/layout/Wordmark";
import { cn } from "@/lib/utils/cn";

export type FooterProps = {
  columns?: LinkColumn[];
  products?: ProductItem[];
  tagline?: string;
  contactEmail?: string;
  contactCity?: string;
  className?: string;
};

/* Footer on ink-950 with a faint bay-grid pattern fading in from the bottom (doc 04).
   Parent company appears only in the footer, About page and legal pages. */
export function Footer({
  columns = defaultFooterColumns,
  products = defaultProducts,
  tagline = defaultTagline,
  contactEmail = defaultContactEmail,
  contactCity = defaultContactCity,
  className,
}: FooterProps) {
  return (
    <footer
      data-tone="dark"
      className={cn(
        "relative overflow-hidden bg-ink-950 text-white",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="bay-grid-bg pointer-events-none absolute inset-x-0 bottom-0 h-48 opacity-60"
      />
      <Container className="relative">
        <div className="grid gap-10 py-14 md:grid-cols-12">
          <div className="flex flex-col gap-4 md:col-span-5">
            <Wordmark className="text-white" />
            <p className="max-w-[34ch] text-small text-slate-300">{tagline}</p>
            <ul className="mt-2 flex flex-col gap-2 text-small">
              {products.map((product) => (
                <li key={product.id}>
                  <a
                    href={product.href}
                    className="link-underline inline-flex items-center gap-2 text-white"
                  >
                    {product.name}
                    <StatusPill status={product.status} onDark />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {columns.map((column) => (
            <nav
              key={column.title}
              aria-label={column.title}
              className="md:col-span-2"
            >
              <p className="text-small font-medium text-white">
                {column.title}
              </p>
              <ul className="mt-3 flex flex-col gap-2 text-small">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="link-underline text-slate-300 transition-colors duration-(--duration-fast) ease-standard hover:text-brand-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="flex flex-col gap-2 text-small text-slate-300 md:col-span-1">
            <p className="font-medium text-white">Contact</p>
            <a
              href={`mailto:${contactEmail}`}
              className="link-underline break-all text-slate-300 hover:text-brand-300"
            >
              {contactEmail}
            </a>
            <p>{contactCity}</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-small text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© YPark. A product of Prothom Analytica India.</p>
        </div>
      </Container>
    </footer>
  );
}
