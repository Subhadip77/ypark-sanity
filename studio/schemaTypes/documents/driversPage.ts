import {defineField, defineType} from 'sanity'
import {draftNoteField} from '../fields/draftNote'

export const driversPage = defineType({
  name: 'driversPage',
  title: 'Drivers page (YPark app)',
  type: 'document',
  fields: [
    draftNoteField,
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'heroBlock',
      description: 'The status pill comes from Site settings. The CTA opens the waitlist.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'whatItWillDo',
      title: 'What it will do',
      type: 'listSection',
      description: 'Use "will" language: search nearby, see what is free, book, pay.',
    }),
    defineField({
      name: 'waitlist',
      title: 'Waitlist panel',
      type: 'textSection',
      description:
        'Shown next to the email field. The consent line is written with the lawyer text.',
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
    prepare: ({title}) => ({title: title || 'Drivers page'}),
  },
})
