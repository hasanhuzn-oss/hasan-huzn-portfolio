import {defineType, defineField} from 'sanity'

export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required().min(2).max(120),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'name', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short description',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required().min(10).max(240),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 8,
      validation: (rule) => rule.required().min(20).max(10000),
    }),
    defineField({
      name: 'mainImage',
      title: 'Main image',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          validation: (rule) => rule.required().max(160),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'galleryImages',
      title: 'Gallery images',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            {
              name: 'alt',
              title: 'Alternative text',
              type: 'string',
              validation: (rule) => rule.required().max(160),
            },
          ],
        },
      ],
      validation: (rule) => rule.max(30),
    }),
    defineField({
      name: 'price',
      title: 'Price',
      type: 'number',
      description: 'Optional; enter a non-negative amount. Currency is not specified here.',
      validation: (rule) => rule.min(0),
    }),
    defineField({
      name: 'sizes',
      title: 'Sizes',
      type: 'array',
      of: [{type: 'string'}],
      validation: (rule) => rule.unique().max(50),
    }),
    defineField({
      name: 'availability',
      title: 'Availability',
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          {title: 'Available', value: 'available'},
          {title: 'Preorder', value: 'preorder'},
          {title: 'Sold out', value: 'soldOut'},
          {title: 'Archived', value: 'archived'},
        ],
      },
      initialValue: 'available',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'whatsappLink',
      title: 'WhatsApp link',
      type: 'url',
      description: 'Optional link to a WhatsApp conversation; no checkout or payment is provided.',
      validation: (rule) => rule.uri({scheme: ['https']}).custom((value) => {
        if (!value) return true
        try {
          const hostname = new URL(value).hostname.toLowerCase()
          return ['wa.me', 'www.wa.me', 'api.whatsapp.com', 'web.whatsapp.com'].includes(hostname)
            ? true
            : 'Use a wa.me or whatsapp.com link.'
        } catch {
          return 'Enter a valid WhatsApp URL.'
        }
      }),
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      initialValue: false,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'sortOrder',
      title: 'Sort order',
      type: 'number',
      initialValue: 0,
      validation: (rule) => rule.required().integer().min(0),
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'shortDescription',
      media: 'mainImage',
      availability: 'availability',
    },
    prepare({title, subtitle, media, availability}) {
      const readableAvailability = typeof availability === 'string'
        ? availability.replace(/([A-Z])/g, ' $1').replace(/^./, (letter) => letter.toUpperCase())
        : 'Availability not set'
      return {
        title: title || 'Untitled product',
        subtitle: [readableAvailability, subtitle].filter(Boolean).join(' · '),
        media,
      }
    },
  },
})
