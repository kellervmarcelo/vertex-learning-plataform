import {defineField, defineType} from 'sanity'

const startSeconds = defineField({
  name: 'startSeconds',
  title: 'Start (seconds)',
  type: 'number',
  validation: (rule) => rule.required().min(0),
})

export const chapter = defineType({
  name: 'chapter',
  title: 'Chapter',
  type: 'object',
  fields: [
    startSeconds,
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {select: {title: 'label', subtitle: 'startSeconds'}},
})

export const transcriptChunk = defineType({
  name: 'transcriptChunk',
  title: 'Transcript chunk',
  type: 'object',
  fields: [
    startSeconds,
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {select: {title: 'text', subtitle: 'startSeconds'}},
})
