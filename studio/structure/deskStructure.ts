import type {StructureResolver} from 'sanity/structure'
import {singletonTypes} from './singletons'

const singletonItems: Record<(typeof singletonTypes)[number], string> = {
  siteSettings: 'Site settings',
  homePage: 'Home page',
  ownersPage: 'Owners (YPartner)',
  citiesPage: 'Cities (YAdmin)',
  driversPage: 'Drivers (YPark app)',
  howItWorksPage: 'How it works',
  aboutPage: 'About',
  contactPage: 'Contact',
}

export const deskStructure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      ...singletonTypes.map((type) =>
        S.listItem()
          .title(singletonItems[type])
          .id(type)
          .child(S.document().schemaType(type).documentId(type)),
      ),
      S.divider(),
      S.listItem()
        .title('Blog')
        .child(
          S.list()
            .title('Blog')
            .items([
              S.documentTypeListItem('post').title('Posts'),
              S.documentTypeListItem('category').title('Categories'),
              S.documentTypeListItem('author').title('Authors'),
            ]),
        ),
      S.documentTypeListItem('faq').title('FAQs'),
      S.documentTypeListItem('legalPage').title('Legal pages'),
      S.documentTypeListItem('redirect').title('Redirects'),
    ])
