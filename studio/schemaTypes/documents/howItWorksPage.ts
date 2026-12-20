import {defineField, defineType} from 'sanity'

export const howItWorksPage = defineType({
  name: 'howItWorksPage',
  title: 'How it works page',
  type: 'document',
  fields: [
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
    }),
    defineField({
      name: 'faqs',
      title: 'FAQs',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'faq'}]}],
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
