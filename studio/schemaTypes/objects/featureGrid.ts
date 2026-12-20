import {defineField, defineType} from 'sanity'

export const featureGrid = defineType({
  name: 'featureGrid',
  title: 'Feature grid',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tiles',
      title: 'Tiles',
      type: 'array',
      of: [{type: 'featureTile'}],
      description: 'Only shipped features on the owners page. 3 to 8 tiles.',
      validation: (rule) => rule.min(3).max(8),
    }),
  ],
  preview: {
    select: {title: 'title'},
  },
})
