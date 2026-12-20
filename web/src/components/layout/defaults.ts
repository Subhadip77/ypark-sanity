import type { ProductStatus } from "@/components/ui/StatusPill";

export type ProductItem = {
  id: string;
  name: string;
  status: ProductStatus;
  promise: string;
  href: string;
};

export type NavLink = {
  label: string;
  href: string;
};

export type LinkColumn = {
  title: string;
  links: NavLink[];
};

/* Fixed UI strings and doc 01 site map used as typed defaults in P1.
   From P2 these values come from siteSettings in Sanity (same shape). */
export const defaultProducts: ProductItem[] = [
  {
    id: "ypartner",
    name: "YPartner",
    status: "live",
    promise: "Run your lot from your phone.",
    href: "/parking-owners/",
  },
  {
    id: "yadmin",
    name: "YAdmin",
    status: "coming-soon",
    promise: "Every zone. One dashboard.",
    href: "/cities-and-enterprises/",
  },
  {
    id: "ypark-app",
    name: "YPark app",
    status: "coming-soon",
    promise: "Know before you go.",
    href: "/drivers/",
  },
];

export const defaultNavLinks: NavLink[] = [
  { label: "How it works", href: "/how-it-works/" },
  { label: "Blog", href: "/blog/" },
  { label: "About", href: "/about/" },
];

export const defaultPrimaryCta: NavLink = {
  label: "Get YPartner",
  href: "/parking-owners/",
};
export const defaultSecondaryCta: NavLink = {
  label: "Talk to us",
  href: "/contact/",
};

export const defaultFooterColumns: LinkColumn[] = [
  {
    title: "Products",
    links: [
      { label: "YPartner", href: "/parking-owners/" },
      { label: "YAdmin", href: "/cities-and-enterprises/" },
      { label: "YPark app", href: "/drivers/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "How it works", href: "/how-it-works/" },
      { label: "Blog", href: "/blog/" },
      { label: "About", href: "/about/" },
      { label: "Contact", href: "/contact/" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy/" },
      { label: "Terms", href: "/terms/" },
      { label: "Cookie policy", href: "/cookie-policy/" },
    ],
  },
];

export const defaultTagline = "One platform. Every parking journey.";
export const defaultContactEmail = "sales@prothomai.com";
export const defaultContactCity = "Kolkata, West Bengal";
