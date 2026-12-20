import {defineField, defineType} from 'sanity'
import {draftNoteField} from '../fields/draftNote'

export const howItWorksPage = defineType({
  name: 'howItWorksPage',
  title: 'How it works page',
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
      name: 'journey',
      title: 'Journey',
      type: 'journey',
      description: 'The full-page version of the home journey. Exactly 5 steps.',
    }),
    defineField({
      name: 'roles',
      title: 'Who does what',
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          title: 'Title',
          type: 'string',
          validation: (r) => r.required(),
        }),
        defineField({
          name: 'columns',
          title: 'Columns',
          type: 'array',
          of: [{type: 'roleColumn'}],
          description: 'Exactly 3 columns: owner, driver, city.',
          validation: (rule) =>
            rule.length(3).custom((items) => {
              const roles = (items ?? []).map((item) => (item as {role?: string}).role)
              return new Set(roles).size === roles.length ? true : 'Each role can appear only once.'
            }),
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
      type: 'ctaBlock',
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
    }),
  ],
  preview: {
    select: {title: 'hero.headline'},
    prepare: ({title}) => ({title: title || 'How it works page'}),
  },
})
