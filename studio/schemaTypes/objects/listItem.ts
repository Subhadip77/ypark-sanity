import {defineField, defineType} from 'sanity'

export const listItem = defineType({
  name: 'listItem',
  title: 'List item',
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
      name: 'label',
      title: 'Label',
      type: 'string',
      description:
        'Optional badge, for example "Planned". Use a label only when the Owner has confirmed the wording.',
    }),
    defineField({
      name: 'claimId',
      title: 'Claim ID',
      type: 'string',
      placeholder: 'C-004',
      description: 'The claims register entry that backs this item, for example C-004.',
      validation: (rule) =>
        rule
          .regex(/^C-\d{3}$/, {name: 'claim ID', invert: false})
          .warning('Use the format C-000, for example C-004.'),
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'label'},
  },
})
