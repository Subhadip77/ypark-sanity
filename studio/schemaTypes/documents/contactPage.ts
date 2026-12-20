import {defineField, defineType} from 'sanity'
import {draftNoteField} from '../fields/draftNote'

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact page',
  type: 'document',
  fields: [
    draftNoteField,
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'heroBlock',
      description: 'The email, city and phone come from Site settings.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'consentLine',
      title: 'Consent line',
      type: 'text',
      rows: 2,
      description: 'Shown next to the form. Links to the privacy policy.',
    }),
    defineField({
      name: 'replyTimeNote',
      title: 'Reply time note',
      type: 'string',
      description: 'Leave empty until the Owner confirms a reply time. Do not promise a time.',
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
    }),
  ],
  preview: {
    select: {title: 'hero.headline'},
    prepare: ({title}) => ({title: title || 'Contact page'}),
  },
})
