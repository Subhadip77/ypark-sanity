import {defineField, defineType} from 'sanity'
import {draftNoteField} from '../fields/draftNote'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  fields: [
    draftNoteField,
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'heroBlock',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'audienceTabs',
      title: 'Audience tabs',
      type: 'array',
      of: [{type: 'audienceTab'}],
      description: 'Exactly 3: Owners, Cities, Drivers.',
      validation: (rule) =>
        rule.length(3).custom((items) => {
          const keys = (items ?? []).map((item) => (item as {key?: string}).key)
          return new Set(keys).size === keys.length ? true : 'Each audience can appear only once.'
        }),
    }),
    defineField({
      name: 'journey',
      title: 'Journey',
      type: 'journey',
    }),
    defineField({
      name: 'bento',
      title: 'Feature grid',
      type: 'object',
      fields: [
        defineField({name: 'title', title: 'Title', type: 'string'}),
        defineField({
          name: 'tiles',
          title: 'Tiles',
          type: 'array',
          of: [{type: 'featureTile'}],
          description: '6 to 8 tiles.',
          validation: (rule) => rule.min(6).max(8),
        }),
      ],
    }),
    defineField({
      name: 'beforeAfter',
      title: 'Before and after timeline',
      type: 'object',
      description: 'Optional. Always labelled illustrative on the site.',
      fields: [
        defineField({name: 'title', title: 'Title', type: 'string'}),
        defineField({
          name: 'pairs',
          title: 'Pairs',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'timePair',
              fields: [
                defineField({
                  name: 'time',
                  title: 'Time of day',
                  type: 'string',
                  validation: (r) => r.required(),
                }),
                defineField({name: 'before', title: 'Before', type: 'string'}),
                defineField({name: 'after', title: 'After', type: 'string'}),
              ],
              preview: {select: {title: 'time', subtitle: 'after'}},
            },
          ],
        }),
      ],
    }),
    defineField({
      name: 'faqs',
      title: 'FAQs',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'faq'}]}],
    }),
    defineField({
      name: 'finalCta',
      title: 'Final call to action',
      type: 'object',
      fields: [
        defineField({
          name: 'headline',
          title: 'Headline',
          type: 'string',
          validation: (r) => r.required(),
        }),
        defineField({name: 'body', title: 'Body', type: 'text', rows: 3}),
        defineField({
          name: 'kind',
          title: 'Form kind',
          type: 'string',
          initialValue: 'default',
        }),
      ],
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
    }),
  ],
  preview: {
    select: {title: 'hero.headline'},
    prepare: ({title}) => ({title: title || 'Home page'}),
  },
})
