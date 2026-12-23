import {defineField} from 'sanity'

/** Slug generated from another field of the same document. */
export const slugField = (source: string) =>
  defineField({
    name: 'slug',
    title: 'Slug',
    type: 'slug',
    options: {source, maxLength: 96},
    validation: (rule) =>
      rule.required().custom((slug) => {
        if (!slug?.current) return true
        return (
          /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug.current) ||
          'Use only lowercase letters, numbers and single hyphens'
        )
      }),
  })

/** Image with hotspot and required alternative text. */
export const imageField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'image',
    options: {hotspot: true},
    fields: [
      defineField({
        name: 'alt',
        title: 'Alternative text',
        type: 'string',
        validation: (rule) => rule.required(),
      }),
    ],
    validation: (rule) => rule.required().assetRequired(),
  })

export const studentCountField = defineField({
  name: 'studentCount',
  title: 'Student count',
  description: 'For display only.',
  type: 'number',
  validation: (rule) => rule.integer().min(0),
})
