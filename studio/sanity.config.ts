import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {deskStructure} from './structure/deskStructure'
import {documentActions, newDocumentOptions} from './actions/documentActions'

export default defineConfig({
  name: 'default',
  title: 'YPark Studio',

  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? '6oojj91i',
  dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',

  plugins: [structureTool({structure: deskStructure}), visionTool()],

  document: {
    actions: documentActions,
    newDocumentOptions,
  },

  schema: {
    types: schemaTypes,
  },
})
