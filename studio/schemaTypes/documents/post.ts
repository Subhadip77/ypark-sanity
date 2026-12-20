import {defineArrayMember, defineField, defineType} from 'sanity'
import {draftNoteField} from '../fields/draftNote'
import {richTextBlock} from '../objects/portableText'

export const post = defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'publishing', title: 'Publishing'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    draftNoteField,
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required().max(70),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      options: {source: 'title', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 3,
      group: 'content',
      description:
        'Used as the search description when no meta description is set. 120 to 160 characters.',
      validation: (rule) => rule.required().min(120).max(160),
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover image',
      type: 'imageWithAlt',
      group: 'content',
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      group: 'content',
      of: [
        richTextBlock,
        defineArrayMember({type: 'imageWithAlt'}),
        defineArrayMember({type: 'calloutBlock'}),
        defineArrayMember({type: 'tableBlock'}),
        defineArrayMember({type: 'ctaBlock'}),
        defineArrayMember({type: 'faqBlock'}),
        defineArrayMember({type: 'codeBlock'}),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'sources',
      title: 'Sources',
      type: 'array',
      group: 'content',
      description: 'Required when the body contains a statistic. Shown at the end of the post.',
      of: [
        {
          type: 'object',
          name: 'source',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'url',
              title: 'URL',
              type: 'url',
              validation: (r) => r.required().uri({scheme: ['https']}),
            }),
          ],
          preview: {select: {title: 'label', subtitle: 'url'}},
        },
      ],
    }),
    defineField({
      name: 'relatedPosts',
      title: 'Related posts',
      type: 'array',
      group: 'content',
      of: [{type: 'reference', to: [{type: 'post'}]}],
      validation: (rule) => rule.max(3),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      group: 'publishing',
      to: [{type: 'category'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      group: 'publishing',
      of: [{type: 'string'}],
      validation: (rule) => rule.max(5),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      group: 'publishing',
      to: [{type: 'author'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      group: 'publishing',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'updatedAt',
      title: 'Updated at',
      type: 'datetime',
      group: 'publishing',
      description: 'Shown as "Updated" on the post.',
    }),
    defineField({
      name: 'claimsReviewed',
      title: 'Claims reviewed',
      type: 'boolean',
      group: 'publishing',
      initialValue: false,
      description:
        'Tick only after every statistic has a recorded source and every product claim is in the claims register.',
      validation: (rule) =>
        rule.custom((value) =>
          value === true
            ? true
            : 'Tick "Claims reviewed" before publishing. Every statistic needs a source and every product claim must be in the claims register.',
        ),
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      group: 'seo',
    }),
  ],
  orderings: [
    {
      title: 'Published, newest first',
      name: 'publishedDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
  ],
  preview: {
    select: {title: 'title', subtitle: 'publishedAt', media: 'coverImage.image'},
  },
})
