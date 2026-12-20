import {defineField, defineType} from 'sanity'
import {draftNoteField} from '../fields/draftNote'

export const author = defineType({
  name: 'author',
  title: 'Author',
  type: 'document',
  fields: [
    draftNoteField,
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'imageWithAlt',
      description: 'Optional. Use only a photo the author has agreed to.',
    }),
    defineField({
      name: 'bio',
      title: 'Bio',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: {
    select: {title: 'name', subtitle: 'role'},
  },
})
