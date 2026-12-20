import {defineField, defineType} from 'sanity'

export const imageWithAlt = defineType({
  name: 'imageWithAlt',
  title: 'Image',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'decorative',
      title: 'Decorative only',
      type: 'boolean',
      description: 'Tick if the image adds no meaning. Screen readers will skip it.',
      initialValue: false,
    }),
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description: 'Describe what the image shows, for screen readers and search.',
      validation: (rule) =>
        rule.custom((value, context) => {
          const parent = context.parent as {decorative?: boolean} | undefined
          if (parent?.decorative) return true
          return value ? true : 'Alt text is required unless the image is decorative.'
        }),
    }),
  ],
  preview: {
    select: {media: 'image', alt: 'alt'},
    prepare: ({media, alt}) => ({title: alt || 'Image without alt text', media}),
  },
})
