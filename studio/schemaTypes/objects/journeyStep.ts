import {defineField, defineType} from 'sanity'

export const journeyStep = defineType({
  name: 'journeyStep',
  title: 'Journey step',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Step label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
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
      name: 'app',
      title: 'App',
      type: 'string',
      options: {
        list: [
          {title: 'YPark app', value: 'ypark'},
          {title: 'YPartner', value: 'ypartner'},
          {title: 'YAdmin', value: 'yadmin'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'label'},
  },
})
