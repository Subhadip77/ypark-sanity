import {defineArrayMember, defineField, defineType} from 'sanity'

const linkAnnotation = defineType({
  name: 'link',
  title: 'Link',
  type: 'object',
  fields: [
    defineField({
      name: 'href',
      title: 'Link',
      type: 'string',
      description: 'A path on this site (starting with /) or a full https:// address.',
      validation: (rule) =>
        rule.required().custom((value) => {
          if (!value) return true
          return value.startsWith('/') ||
            value.startsWith('https://') ||
            value.startsWith('mailto:')
            ? true
            : 'Start with / for a page on this site, or https:// for another site.'
        }),
    }),
  ],
})

const marks = {
  decorators: [
    {title: 'Bold', value: 'strong'},
    {title: 'Italic', value: 'em'},
    {title: 'Code', value: 'code'},
  ],
  annotations: [linkAnnotation],
}

export const richTextBlock = defineArrayMember({
  type: 'block',
  styles: [
    {title: 'Normal', value: 'normal'},
    {title: 'Heading 2', value: 'h2'},
    {title: 'Heading 3', value: 'h3'},
    {title: 'Pull quote', value: 'blockquote'},
  ],
  lists: [
    {title: 'Bullet', value: 'bullet'},
    {title: 'Number', value: 'number'},
  ],
  marks,
})

export const simpleTextBlock = defineArrayMember({
  type: 'block',
  styles: [{title: 'Normal', value: 'normal'}],
  lists: [{title: 'Bullet', value: 'bullet'}],
  marks,
})
