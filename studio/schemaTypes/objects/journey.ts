import {defineField, defineType} from 'sanity'

export const journey = defineType({
  name: 'journey',
  title: 'Journey',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'intro',
      title: 'Intro',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'steps',
      title: 'Steps',
      type: 'array',
      of: [{type: 'journeyStep'}],
      description: 'Exactly 5 steps.',
      validation: (rule) => rule.length(5),
    }),
  ],
})
