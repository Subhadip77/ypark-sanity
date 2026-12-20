export const tags = {
  settings: "settings",
  page: (type: string) => `page:${type}`,
  post: (slug: string) => `post:${slug}`,
  posts: "posts",
  category: (slug: string) => `category:${slug}`,
  faqs: "faqs",
  legal: (slug: string) => `legal:${slug}`,
  redirects: "redirects",
} as const;
