import {defineField, defineType} from 'sanity'
import {draftNoteField} from '../fields/draftNote'

export const redirect = defineType({
  name: 'redirect',
  title: 'Redirect',
  type: 'document',
  fields: [
    draftNoteField,
    defineField({
      name: 'source',
      title: 'From',
      type: 'string',
      description: 'The old path, starting with /. Example: /old-page/',
      validation: (rule) =>
        rule
          .required()
          .custom((value) =>
            value && value.startsWith('/') && !value.includes(' ')
              ? true
              : 'Start with / and do not include spaces.',
          ),
    }),
    defineField({
      name: 'destination',
      title: 'To',
      type: 'string',
      description: 'A path on this site (starting with /) or a full https:// address.',
      validation: (rule) =>
        rule
          .required()
          .custom((value) =>
            value && (value.startsWith('/') || value.startsWith('https://'))
              ? true
              : 'Start with / for a page on this site, or https:// for another site.',
          ),
    }),
    defineField({
      name: 'permanent',
      title: 'Permanent (301)',
      type: 'boolean',
      initialValue: true,
      description: 'Untick for a temporary (302) redirect.',
    }),
    defineField({
      name: 'note',
      title: 'Note',
      type: 'string',
      description: 'Internal note, for example the reason for the redirect.',
    }),
  ],
  preview: {
    select: {title: 'source', subtitle: 'destination'},
  },
})
