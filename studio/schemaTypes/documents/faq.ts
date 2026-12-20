import {defineField, defineType} from 'sanity'
import {draftNoteField} from '../fields/draftNote'
import {simpleTextBlock} from '../objects/portableText'

export const faqAppliesToOptions = [
  {title: 'Owners', value: 'owners'},
  {title: 'Cities', value: 'cities'},
  {title: 'Drivers', value: 'drivers'},
  {title: 'General', value: 'general'},
]

export const faq = defineType({
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  fields: [
    draftNoteField,
    defineField({
      name: 'question',
      title: 'Question',
      type: 'string',
      validation: (rule) => rule.required().max(140),
    }),
    defineField({
      name: 'answer',
      title: 'Answer',
      type: 'array',
      of: [simpleTextBlock],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'appliesTo',
      title: 'Shown on',
      type: 'array',
      of: [{type: 'string', options: {list: faqAppliesToOptions}}],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'order',
      title: 'Order',
      type: 'number',
      description: 'Lower numbers appear first.',
    }),
  ],
  orderings: [
    {
      title: 'Display order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
  preview: {
    select: {title: 'question', subtitle: 'appliesTo'},
    prepare: ({title, subtitle}) => ({
      title,
      subtitle: Array.isArray(subtitle) ? subtitle.join(', ') : undefined,
    }),
  },
})
