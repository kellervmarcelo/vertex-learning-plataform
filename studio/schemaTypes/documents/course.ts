import {BookIcon} from '@sanity/icons/Book'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {imageField, slugField, studentCountField} from '../fields'

export const course = defineType({
  name: 'course',
  title: 'Course',
  type: 'document',
  icon: BookIcon,
  groups: [
    {name: 'main', title: 'Main', default: true},
    {name: 'content', title: 'Content'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'main',
      validation: (rule) => rule.required(),
    }),
    {...slugField('title'), group: 'main'},
    defineField({
      name: 'summary',
      title: 'Summary',
      type: 'text',
      rows: 3,
      group: 'main',
      validation: (rule) => rule.required(),
    }),
    {...imageField('coverImage', 'Cover image'), group: 'main'},
    defineField({
      name: 'level',
      title: 'Level',
      type: 'string',
      group: 'main',
      options: {
        list: [
          {title: 'Beginner', value: 'beginner'},
          {title: 'Intermediate', value: 'intermediate'},
          {title: 'Advanced', value: 'advanced'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Price (USD)',
      description: 'Use 0 for a free course.',
      type: 'number',
      group: 'main',
      validation: (rule) => rule.required().min(0).precision(2),
    }),
    defineField({
      name: 'popular',
      title: 'Popular',
      type: 'boolean',
      group: 'main',
      initialValue: false,
    }),
    {...studentCountField, group: 'main'},
    defineField({
      name: 'instructor',
      title: 'Instructor',
      type: 'reference',
      to: [{type: 'instructor'}],
      group: 'main',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{type: 'category'}],
      group: 'main',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'learningOutcomes',
      title: "What you'll learn",
      type: 'array',
      group: 'content',
      of: [defineArrayMember({type: 'learningOutcome'})],
    }),
    defineField({
      name: 'modules',
      title: 'Modules',
      description: 'Module numbers come from this order.',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({type: 'module'})],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {select: {title: 'title', subtitle: 'level', media: 'coverImage'}},
})
