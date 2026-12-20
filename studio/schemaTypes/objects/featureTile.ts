import {defineField, defineType} from 'sanity'
import {claimIdRule} from '../rules/claimId'

export const visualOptions = [
  {title: 'Entries and exits', value: 'entries-exits'},
  {title: 'Collections', value: 'collections'},
  {title: 'Vehicle types', value: 'vehicle-types'},
  {title: 'Payments', value: 'payments'},
  {title: 'Zones', value: 'zones'},
  {title: 'Booking', value: 'booking'},
]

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
      title: 'Mini-visual',
      type: 'string',
      options: {list: visualOptions},
      description: 'The coded mini-visual shown on the tile. Leave empty for none.',
    }),
    defineField({
      name: 'claimId',
      title: 'Claim ID',
      type: 'string',
      placeholder: 'C-005',
      description: 'The claims register entry that backs this tile, for example C-005.',
      validation: claimIdRule,
    }),
  ],
  preview: {
    select: {title: 'title', size: 'size'},
    prepare: ({title, size}) => ({title, subtitle: size ? `Size ${size}` : undefined}),
  },
})
