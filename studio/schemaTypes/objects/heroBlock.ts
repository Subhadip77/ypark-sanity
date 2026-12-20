import {defineField, defineType} from 'sanity'

export const heroBlock = defineType({
  name: 'heroBlock',
  title: 'Hero',
  type: 'object',
  fields: [
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      validation: (rule) => rule.required().max(70),
    }),
    defineField({
      name: 'subheadline',
      title: 'Subheadline',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(200),
    }),
    defineField({
      name: 'primaryCtaOverride',
      title: 'Primary button override',
      type: 'cta',
      description: 'Leave empty to use the site default from Site settings.',
    }),
    defineField({
      name: 'secondaryCtaOverride',
      title: 'Secondary button override',
      type: 'cta',
    }),
    defineField({
      name: 'trustLine',
      title: 'Trust line',
      type: 'string',
      description: 'Optional. Use only claims marked Approved in the claims register.',
    }),
  ],
})
