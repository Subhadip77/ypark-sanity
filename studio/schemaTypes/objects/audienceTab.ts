import {defineField, defineType} from 'sanity'

export const audienceTab = defineType({
  name: 'audienceTab',
  title: 'Audience tab',
  type: 'object',
  fields: [
    defineField({
      name: 'key',
      title: 'Audience',
      type: 'string',
      options: {
        list: [
          {title: 'Owners (YPartner)', value: 'owners'},
          {title: 'Cities (YAdmin)', value: 'cities'},
          {title: 'Drivers (YPark app)', value: 'drivers'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'promise',
      title: 'Promise',
      type: 'string',
      description: 'One approved line. Check the claims register before publishing.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'bullets',
      title: 'Bullets',
      type: 'array',
      of: [{type: 'string'}],
      description: '3 to 4 short points.',
      validation: (rule) => rule.length(3).max(4),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'imageWithAlt',
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'key'},
  },
})
