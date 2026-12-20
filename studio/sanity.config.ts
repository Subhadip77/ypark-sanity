import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {defineDocuments, defineLocations, presentationTool} from 'sanity/presentation'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {deskStructure} from './structure/deskStructure'
import {documentActions, newDocumentOptions} from './actions/documentActions'

const pageLocation = (title: string, href: string) =>
  defineLocations({
    select: {headline: 'hero.headline'},
    resolve: () => ({locations: [{title, href}]}),
  })

export default defineConfig({
  name: 'default',
  title: 'YPark Studio',

  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? '6oojj91i',
  dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',

  plugins: [
    structureTool({structure: deskStructure}),
    presentationTool({
      previewUrl: {
        initial: process.env.SANITY_STUDIO_PREVIEW_ORIGIN ?? 'http://localhost:3000',
        previewMode: {enable: '/api/draft-mode/enable'},
      },
      resolve: {
        mainDocuments: defineDocuments([
          {route: '/', filter: '_type == "homePage" && _id == "homePage"'},
          {route: '/parking-owners', filter: '_type == "ownersPage" && _id == "ownersPage"'},
          {
            route: '/cities-and-enterprises',
            filter: '_type == "citiesPage" && _id == "citiesPage"',
          },
          {route: '/drivers', filter: '_type == "driversPage" && _id == "driversPage"'},
          {route: '/how-it-works', filter: '_type == "howItWorksPage" && _id == "howItWorksPage"'},
          {route: '/about', filter: '_type == "aboutPage" && _id == "aboutPage"'},
          {route: '/contact', filter: '_type == "contactPage" && _id == "contactPage"'},
        ]),
        locations: {
          homePage: pageLocation('Home', '/'),
          ownersPage: pageLocation('Parking owners', '/parking-owners/'),
          citiesPage: pageLocation('Cities and enterprises', '/cities-and-enterprises/'),
          driversPage: pageLocation('Drivers', '/drivers/'),
          howItWorksPage: pageLocation('How it works', '/how-it-works/'),
          aboutPage: pageLocation('About', '/about/'),
          contactPage: pageLocation('Contact', '/contact/'),
        },
      },
    }),
    visionTool(),
  ],

  document: {
    actions: documentActions,
    newDocumentOptions,
  },

  schema: {
    types: schemaTypes,
  },
})
