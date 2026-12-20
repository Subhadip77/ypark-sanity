import type {
  ABOUT_PAGE_QUERY_RESULT,
  CITIES_PAGE_QUERY_RESULT,
  CONTACT_PAGE_QUERY_RESULT,
  DRIVERS_PAGE_QUERY_RESULT,
  FAQS_QUERY_RESULT,
  HOME_PAGE_QUERY_RESULT,
  HOW_IT_WORKS_PAGE_QUERY_RESULT,
  OWNERS_PAGE_QUERY_RESULT,
  REDIRECTS_QUERY_RESULT,
  SITE_SETTINGS_QUERY_RESULT,
} from "@/types/sanity.types";
import {
  ABOUT_PAGE_QUERY,
  CITIES_PAGE_QUERY,
  CONTACT_PAGE_QUERY,
  DRIVERS_PAGE_QUERY,
  FAQS_QUERY,
  HOME_PAGE_QUERY,
  HOW_IT_WORKS_PAGE_QUERY,
  OWNERS_PAGE_QUERY,
  REDIRECTS_QUERY,
  SITE_SETTINGS_QUERY,
} from "./queries";
import { sanityFetch } from "./fetch";
import { tags } from "./tags";

const withSettings = (...extra: string[]) => [tags.settings, ...extra];

export const getSiteSettings = () =>
  sanityFetch<SITE_SETTINGS_QUERY_RESULT>(SITE_SETTINGS_QUERY, {}, [
    tags.settings,
  ]);

export const getHomePage = () =>
  sanityFetch<HOME_PAGE_QUERY_RESULT>(
    HOME_PAGE_QUERY,
    {},
    withSettings(tags.page("homePage"), tags.faqs),
  );

export const getOwnersPage = () =>
  sanityFetch<OWNERS_PAGE_QUERY_RESULT>(
    OWNERS_PAGE_QUERY,
    {},
    withSettings(tags.page("ownersPage"), tags.faqs),
  );

export const getCitiesPage = () =>
  sanityFetch<CITIES_PAGE_QUERY_RESULT>(
    CITIES_PAGE_QUERY,
    {},
    withSettings(tags.page("citiesPage"), tags.faqs),
  );

export const getDriversPage = () =>
  sanityFetch<DRIVERS_PAGE_QUERY_RESULT>(
    DRIVERS_PAGE_QUERY,
    {},
    withSettings(tags.page("driversPage"), tags.faqs),
  );

export const getHowItWorksPage = () =>
  sanityFetch<HOW_IT_WORKS_PAGE_QUERY_RESULT>(
    HOW_IT_WORKS_PAGE_QUERY,
    {},
    withSettings(tags.page("howItWorksPage"), tags.faqs),
  );

export const getAboutPage = () =>
  sanityFetch<ABOUT_PAGE_QUERY_RESULT>(
    ABOUT_PAGE_QUERY,
    {},
    withSettings(tags.page("aboutPage")),
  );

export const getContactPage = () =>
  sanityFetch<CONTACT_PAGE_QUERY_RESULT>(
    CONTACT_PAGE_QUERY,
    {},
    withSettings(tags.page("contactPage")),
  );

export const getFaqs = () =>
  sanityFetch<FAQS_QUERY_RESULT>(FAQS_QUERY, {}, [tags.faqs]);

export const getRedirects = () =>
  sanityFetch<REDIRECTS_QUERY_RESULT>(REDIRECTS_QUERY, {}, [tags.redirects]);
