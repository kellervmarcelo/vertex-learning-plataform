import {PlayIcon} from '@sanity/icons/Play'
import {defineArrayMember, defineField, defineType} from 'sanity'

/** Internal lookup for search, written only by the ingestion pipeline. */
export const video = defineType({
  name: 'video',
  title: 'Video (generated)',
  type: 'document',
  icon: PlayIcon,
  readOnly: true,
  fields: [
    defineField({
      name: 'videoId',
      title: 'Video ID',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
      validation: (rule) => rule.required().uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'chapters',
      title: 'Chapters',
      type: 'array',
      of: [defineArrayMember({type: 'chapter'})],
    }),
    defineField({
      name: 'chunks',
      title: 'Transcript chunks',
      type: 'array',
      of: [defineArrayMember({type: 'transcriptChunk'})],
    }),
  ],
  preview: {select: {title: 'videoId', subtitle: 'url'}},
})
