import {defineField, defineType} from 'sanity'
import {richTextBlock} from '../objects/portableText'

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About page',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'story',
      title: 'Story',
      type: 'array',
      of: [richTextBlock],
    }),
    defineField({
      name: 'values',
      title: 'Values',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'value',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({name: 'body', title: 'Body', type: 'text', rows: 3}),
          ],
          preview: {select: {title: 'title'}},
        },
      ],
    }),
    defineField({
      name: 'team',
      title: 'Team (optional)',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'author'}]}],
    }),
    defineField({
      name: 'prothomAi',
      title: 'Prothom Analytica India',
      type: 'text',
      rows: 3,
      description: 'Shown on this page as the parent company line.',
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
    }),
  ],
  preview: {
    select: {title: 'title'},
    prepare: ({title}) => ({title: title || 'About page'}),
  },
})
