import {defineField, defineType} from 'sanity'
import {draftNoteField} from '../fields/draftNote'
import {richTextBlock} from '../objects/portableText'

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About page',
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
      name: 'story',
      title: 'Story',
      type: 'array',
      of: [richTextBlock],
      description: 'Why parking, in plain words. Kolkata base.',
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
      description: 'Only with Owner-supplied photos and bios.',
    }),
    defineField({
      name: 'prothomAi',
      title: 'Prothom Analytica India',
      type: 'text',
      rows: 3,
      description: 'The parent company line.',
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
    }),
  ],
  preview: {
    select: {title: 'hero.headline'},
    prepare: ({title}) => ({title: title || 'About page'}),
  },
})
