import { defineQuery } from "next-sanity";

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0]{
    siteName,
    tagline,
    contact,
    productStatus,
    primaryCta,
    secondaryCta,
    navigation,
    solutions,
    footer,
    announcement,
    social,
    "seo": defaultSeo
  }
`);

export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "homePage" && _id == "homePage"][0]{
    hero,
    audienceTabs[]{
      key,
      title,
      promise,
      bullets,
      image{
        alt,
        decorative,
        image{hotspot, crop, asset->{_id, url, metadata{lqip, dimensions}}}
      }
    },
    journey,
    bento,
    beforeAfter,
    "faqs": faqs[]->{_id, question, answer, appliesTo, order},
    finalCta,
    seo
  }
`);

export const OWNERS_PAGE_QUERY = defineQuery(`
  *[_type == "ownersPage" && _id == "ownersPage"][0]{
    hero,
    capabilities,
    howYouStart,
    audiences,
    "faqs": faqs[]->{_id, question, answer, appliesTo, order},
    finalCta,
    seo
  }
`);

export const CITIES_PAGE_QUERY = defineQuery(`
  *[_type == "citiesPage" && _id == "citiesPage"][0]{
    hero,
    problem,
    whatItShows,
    roadmap,
    talkToUs,
    "faqs": faqs[]->{_id, question, answer, appliesTo, order},
    finalCta,
    seo
  }
`);

export const DRIVERS_PAGE_QUERY = defineQuery(`
  *[_type == "driversPage" && _id == "driversPage"][0]{
    hero,
    whatItWillDo,
    waitlist,
    "faqs": faqs[]->{_id, question, answer, appliesTo, order},
    finalCta,
    seo
  }
`);

export const HOW_IT_WORKS_PAGE_QUERY = defineQuery(`
  *[_type == "howItWorksPage" && _id == "howItWorksPage"][0]{
    hero,
    journey,
    roles,
    "faqs": faqs[]->{_id, question, answer, appliesTo, order},
    finalCta,
    seo
  }
`);

export const ABOUT_PAGE_QUERY = defineQuery(`
  *[_type == "aboutPage" && _id == "aboutPage"][0]{
    hero,
    story,
    values,
    "team": team[]->{_id, name, role, bio, photo{alt, decorative, image{hotspot, crop, asset->{_id, url, metadata{lqip, dimensions}}}}},
    prothomAi,
    seo
  }
`);

export const CONTACT_PAGE_QUERY = defineQuery(`
  *[_type == "contactPage" && _id == "contactPage"][0]{
    hero,
    consentLine,
    replyTimeNote,
    seo
  }
`);

export const FAQS_QUERY = defineQuery(`
  *[_type == "faq"] | order(order asc){_id, question, answer, appliesTo, order}
`);

export const REDIRECTS_QUERY = defineQuery(`
  *[_type == "redirect"]{source, destination, permanent}
`);
