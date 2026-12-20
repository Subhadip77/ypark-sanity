import {defineField, defineType} from 'sanity'

const CLAIM_WARNING_PATTERN = /\b(UPI|QR|no hardware|24 hours)\b/i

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
      validation: (rule) =>
        rule.custom((value, context) => {
          if (value) {
            return /^C-\d{3}$/.test(value) ? true : 'Use the format C-000, for example C-005.'
          }
          const title = (context.parent as {title?: string} | undefined)?.title ?? ''
          if (!CLAIM_WARNING_PATTERN.test(title)) return true
          return {
            message:
              'This tile mentions UPI, QR, "no hardware" or "24 hours". Add its claim ID from the claims register.',
            level: 'warning',
          }
        }),
    }),
  ],
  preview: {
    select: {title: 'title', size: 'size'},
    prepare: ({title, size}) => ({title, subtitle: size ? `Size ${size}` : undefined}),
  },
})
