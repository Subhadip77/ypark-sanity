import { HeaderBar, type HeaderProps } from "./Header.client";
import {
  defaultNavLinks,
  defaultPrimaryCta,
  defaultProducts,
  defaultSecondaryCta,
} from "@/components/layout/defaults";

export type { HeaderProps };

/* Server entry for the header. P1 passes the fixed UI defaults; P2 feeds the same props from
   siteSettings in Sanity. */
export function Header({
  products = defaultProducts,
  navLinks = defaultNavLinks,
  primaryCta = defaultPrimaryCta,
  secondaryCta = defaultSecondaryCta,
  overDark = false,
  idPrefix,
  className,
}: Partial<HeaderProps> = {}) {
  return (
    <HeaderBar
      products={products}
      navLinks={navLinks}
      primaryCta={primaryCta}
      secondaryCta={secondaryCta}
      overDark={overDark}
      idPrefix={idPrefix}
      className={className}
    />
  );
}
