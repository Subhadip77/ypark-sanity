import {defineField, defineType} from 'sanity'
import {draftNoteField} from '../fields/draftNote'

export const ownersPage = defineType({
  name: 'ownersPage',
  title: 'Owners page (YPartner)',
  type: 'document',
  fields: [
    draftNoteField,
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'heroBlock',
      description: 'The status pill and the default CTA come from Site settings.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'capabilities',
      title: 'What you can do',
      type: 'featureGrid',
      description: 'Only shipped features.',
    }),
    defineField({
      name: 'howYouStart',
      title: 'How you start',
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          title: 'Title',
          type: 'string',
          validation: (r) => r.required(),
        }),
        defineField({name: 'intro', title: 'Intro', type: 'text', rows: 2}),
        defineField({
          name: 'steps',
          title: 'Steps',
          type: 'array',
          of: [{type: 'startStep'}],
          description: 'Up to 3 steps, in the true order.',
          validation: (rule) => rule.max(3),
        }),
      ],
    }),
    defineField({
      name: 'audiences',
      title: 'Who it is for',
      type: 'listSection',
      description: 'Lot owners, malls and offices, housing societies, event venues.',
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
    prepare: ({title}) => ({title: title || 'Owners page'}),
  },
})
