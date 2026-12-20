import {defineField, defineType} from 'sanity'

export const roleColumn = defineType({
  name: 'roleColumn',
  title: 'Role column',
  type: 'object',
  fields: [
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      options: {
        list: [
          {title: 'Owner', value: 'owner'},
          {title: 'Driver', value: 'driver'},
          {title: 'City', value: 'city'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Heading',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'points',
      title: 'Points',
      type: 'array',
      of: [{type: 'string'}],
      validation: (rule) => rule.min(1).max(5),
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'role'},
  },
})
