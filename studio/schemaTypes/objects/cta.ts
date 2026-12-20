import {defineField, defineType} from 'sanity'

export const cta = defineType({
  name: 'cta',
  title: 'Button',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: 'href',
      title: 'Link',
      type: 'string',
      description: 'A path on this site (starting with /) or a full https:// address.',
      validation: (rule) =>
        rule.custom((value) => {
          if (!value) return true
          return value.startsWith('/') || value.startsWith('https://')
            ? true
            : 'Start with / for a page on this site, or https:// for another site.'
        }),
    }),
    defineField({
      name: 'target',
      title: 'Target',
      type: 'string',
      description: 'Use a product target so the button follows the product status.',
      options: {
        list: [
          {title: 'YPartner (product status)', value: 'product:ypartner'},
          {title: 'YAdmin (product status)', value: 'product:yadmin'},
          {title: 'YPark app (product status)', value: 'product:yparkApp'},
          {title: 'Contact page', value: 'contact'},
        ],
      },
    }),
  ],
})
