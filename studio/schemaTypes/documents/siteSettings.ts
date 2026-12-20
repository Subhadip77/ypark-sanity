import {defineField, defineType} from 'sanity'
import {draftNoteField} from '../fields/draftNote'
import {statusFields} from '../objects/statusPill'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    draftNoteField,
    defineField({
      name: 'siteName',
      title: 'Site name',
      type: 'string',
      initialValue: 'YPark',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      initialValue: 'One platform. Every parking journey.',
      validation: (rule) => rule.required().max(70),
    }),
    defineField({
      name: 'contact',
      title: 'Contact',
      type: 'object',
      fields: [
        defineField({
          name: 'email',
          title: 'Email',
          type: 'email',
          initialValue: 'sales@prothomai.com',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'city',
          title: 'City',
          type: 'string',
          initialValue: 'Kolkata, West Bengal, India',
        }),
        defineField({
          name: 'phone',
          title: 'Phone',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'productStatus',
      title: 'Product status',
      type: 'object',
      description: 'Drives every status pill and CTA on the site. Change it here, not in code.',
      fields: [
        defineField({
          name: 'ypartner',
          title: 'YPartner',
          type: 'object',
          fields: [
            ...statusFields,
            defineField({
              name: 'playStoreUrl',
              title: 'Google Play link',
              type: 'url',
              description: 'Required when live.',
              validation: (rule) =>
                rule.uri({scheme: ['https']}).custom((value, context) => {
                  const parent = context.parent as {status?: string} | undefined
                  return parent?.status === 'live' && !value
                    ? 'Required when YPartner is live.'
                    : true
                }),
            }),
          ],
        }),
        defineField({
          name: 'yadmin',
          title: 'YAdmin',
          type: 'object',
          fields: [
            ...statusFields,
            defineField({
              name: 'waitlistOpen',
              title: 'Waitlist open',
              type: 'boolean',
              initialValue: true,
            }),
          ],
        }),
        defineField({
          name: 'yparkApp',
          title: 'YPark app',
          type: 'object',
          fields: [
            ...statusFields,
            defineField({
              name: 'playStoreUrl',
              title: 'Google Play link',
              type: 'url',
              description: 'Required when live.',
              validation: (rule) =>
                rule.uri({scheme: ['https']}).custom((value, context) => {
                  const parent = context.parent as {status?: string} | undefined
                  return parent?.status === 'live' && !value
                    ? 'Required when the YPark app is live.'
                    : true
                }),
            }),
            defineField({
              name: 'appStoreUrl',
              title: 'App Store link',
              type: 'url',
              validation: (rule) => rule.uri({scheme: ['https']}),
            }),
            defineField({
              name: 'waitlistOpen',
              title: 'Waitlist open',
              type: 'boolean',
              initialValue: true,
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'primaryCta',
      title: 'Primary button',
      type: 'object',
      fields: [
        defineField({
          name: 'label',
          title: 'Label',
          type: 'string',
          initialValue: 'Get YPartner',
          validation: (rule) => rule.required().max(40),
        }),
        defineField({
          name: 'target',
          title: 'Target',
          type: 'string',
          initialValue: 'product:ypartner',
          options: {
            list: [
              {title: 'YPartner (product status)', value: 'product:ypartner'},
              {title: 'Contact page', value: 'contact'},
            ],
          },
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'secondaryCta',
      title: 'Secondary button',
      type: 'object',
      fields: [
        defineField({
          name: 'label',
          title: 'Label',
          type: 'string',
          initialValue: 'Talk to us',
          validation: (rule) => rule.required().max(40),
        }),
        defineField({
          name: 'href',
          title: 'Link',
          type: 'string',
          initialValue: '/contact/',
          validation: (rule) => rule.required().regex(/^\//, {name: 'path'}),
        }),
      ],
    }),
    defineField({
      name: 'navigation',
      title: 'Navigation',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'navItem',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'href',
              title: 'Link',
              type: 'string',
              validation: (r) => r.required(),
            }),
          ],
          preview: {select: {title: 'label', subtitle: 'href'}},
        },
      ],
    }),
    defineField({
      name: 'solutions',
      title: 'Solutions menu',
      type: 'array',
      description: 'Product entries in the Solutions menu. Status comes from Product status above.',
      of: [
        {
          type: 'object',
          name: 'solutionItem',
          fields: [
            defineField({
              name: 'product',
              title: 'Product',
              type: 'string',
              options: {
                list: [
                  {title: 'YPartner', value: 'ypartner'},
                  {title: 'YAdmin', value: 'yadmin'},
                  {title: 'YPark app', value: 'yparkApp'},
                ],
              },
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'oneLine',
              title: 'One-line description',
              type: 'string',
              validation: (r) => r.required().max(120),
            }),
          ],
          preview: {select: {title: 'product', subtitle: 'oneLine'}},
        },
      ],
    }),
    defineField({
      name: 'footer',
      title: 'Footer',
      type: 'object',
      fields: [
        defineField({
          name: 'columns',
          title: 'Link columns',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'footerColumn',
              fields: [
                defineField({
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                  validation: (r) => r.required(),
                }),
                defineField({
                  name: 'links',
                  title: 'Links',
                  type: 'array',
                  of: [
                    {
                      type: 'object',
                      name: 'footerLink',
                      fields: [
                        defineField({
                          name: 'label',
                          title: 'Label',
                          type: 'string',
                          validation: (r) => r.required(),
                        }),
                        defineField({
                          name: 'href',
                          title: 'Link',
                          type: 'string',
                          validation: (r) => r.required(),
                        }),
                      ],
                      preview: {select: {title: 'label', subtitle: 'href'}},
                    },
                  ],
                }),
              ],
              preview: {select: {title: 'title'}},
            },
          ],
        }),
        defineField({
          name: 'legalLine',
          title: 'Legal line',
          type: 'string',
          initialValue: 'A product of Prothom Analytica India',
        }),
      ],
    }),
    defineField({
      name: 'announcement',
      title: 'Announcement bar',
      type: 'object',
      fields: [
        defineField({
          name: 'enabled',
          title: 'Show announcement',
          type: 'boolean',
          initialValue: false,
        }),
        defineField({name: 'text', title: 'Text', type: 'string', validation: (r) => r.max(160)}),
        defineField({name: 'linkLabel', title: 'Link label', type: 'string'}),
        defineField({name: 'linkHref', title: 'Link', type: 'string'}),
        defineField({
          name: 'expiresAt',
          title: 'Hide after',
          type: 'datetime',
          description: 'The bar stops showing after this time.',
        }),
      ],
    }),
    defineField({
      name: 'defaultSeo',
      title: 'Default SEO',
      type: 'seo',
    }),
    defineField({
      name: 'social',
      title: 'Social profiles',
      type: 'object',
      description: 'Only confirmed, real profiles.',
      fields: [
        defineField({
          name: 'linkedin',
          title: 'LinkedIn',
          type: 'url',
          validation: (r) => r.uri({scheme: ['https']}),
        }),
        defineField({
          name: 'x',
          title: 'X',
          type: 'url',
          validation: (r) => r.uri({scheme: ['https']}),
        }),
        defineField({
          name: 'youtube',
          title: 'YouTube',
          type: 'url',
          validation: (r) => r.uri({scheme: ['https']}),
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'siteName'},
  },
})
