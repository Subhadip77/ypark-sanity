import {defineField, defineType} from 'sanity'
import {draftNoteField} from '../fields/draftNote'

export const category = defineType({
  name: 'category',
  title: 'Category',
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
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 2,
    }),
  ],
  preview: {
    select: {title: 'title'},
  },
})
