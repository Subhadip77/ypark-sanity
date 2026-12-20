import {defineField, defineType} from 'sanity'

export const productStatusOptions = [
  {title: 'Live', value: 'live'},
  {title: 'Coming soon', value: 'coming-soon'},
]

export const statusFields = [
  defineField({
    name: 'status',
    title: 'Status',
    type: 'string',
    options: {list: productStatusOptions, layout: 'radio'},
    initialValue: 'coming-soon',
    validation: (rule) => rule.required(),
  }),
]

export const statusPill = defineType({
  name: 'statusPill',
  title: 'Status pill',
  type: 'object',
  fields: statusFields,
})
