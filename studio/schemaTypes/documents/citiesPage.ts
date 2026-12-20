import {defineField, defineType} from 'sanity'
import {draftNoteField} from '../fields/draftNote'

export const citiesPage = defineType({
  name: 'citiesPage',
  title: 'Cities page (YAdmin)',
  type: 'document',
  fields: [
    draftNoteField,
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'heroBlock',
      description: 'The status pill comes from Site settings. Keep the waitlist CTA here.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'problem',
      title: 'The problem',
      type: 'textSection',
      description: 'Plain words only. No statistics until they are sourced.',
    }),
    defineField({
      name: 'whatItShows',
      title: 'What YAdmin will show',
      type: 'listSection',
      description: 'Use "will" language. Zones overview, activity, revenue transparency.',
    }),
    defineField({
      name: 'roadmap',
      title: 'Roadmap',
      type: 'listSection',
      description:
        'Permits, zonal pricing, forecasting. Set the label to "Planned" only if the Owner confirms the wording.',
    }),
    defineField({
      name: 'talkToUs',
      title: 'Talk to us',
      type: 'textSection',
      description: 'Introduces the sales form for municipal bodies, authorities and enterprises.',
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
    prepare: ({title}) => ({title: title || 'Cities page'}),
  },
})
