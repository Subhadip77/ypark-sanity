import {defineField, defineType} from 'sanity'

export const faqBlock = defineType({
  name: 'faqBlock',
  title: 'FAQ list',
  type: 'object',
  fields: [
    defineField({
      name: 'faqs',
      title: 'Questions',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'faq'}]}],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {
    prepare: () => ({title: 'FAQ list'}),
  },
})
