import {defineField, defineType} from 'sanity'
import {draftNoteField} from '../fields/draftNote'
import {richTextBlock} from '../objects/portableText'

export const legalPage = defineType({
  name: 'legalPage',
  title: 'Legal page',
  type: 'document',
  fields: [
    draftNoteField,
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'lastUpdated',
      title: 'Last updated',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [richTextBlock],
      description: 'Text must be reviewed by a lawyer before launch.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'lastUpdated'},
    prepare: ({title, subtitle}) => ({
      title,
      subtitle: subtitle ? `Updated ${subtitle}` : undefined,
    }),
  },
})
