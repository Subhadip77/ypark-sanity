import {defineField, defineType} from 'sanity'

export const featureTile = defineType({
  name: 'featureTile',
  title: 'Feature tile',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'size',
      title: 'Size',
      type: 'string',
      options: {
        list: [
          {title: 'Small', value: 's'},
          {title: 'Medium', value: 'm'},
          {title: 'Large', value: 'l'},
        ],
        layout: 'radio',
      },
      initialValue: 'm',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'visual',
      title: 'Mini-visual key',
      type: 'string',
      description: 'Key of a coded mini-visual, set with the developer. Leave empty if none.',
    }),
    defineField({
      name: 'claimId',
      title: 'Claim ID',
      type: 'string',
      description: 'Optional. The claims register entry that backs this tile.',
    }),
  ],
  preview: {
    select: {title: 'title', size: 'size'},
    prepare: ({title, size}) => ({title, subtitle: size ? `Size ${size}` : undefined}),
  },
})
