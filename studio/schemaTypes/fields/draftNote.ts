import {defineField} from 'sanity'

export const DRAFT_NOTE_VALUE = 'DRAFT copy, needs approval'

export const draftNoteField = defineField({
  name: 'draftNote',
  title: 'Draft note',
  type: 'string',
  description:
    'Seeded copy carries "DRAFT copy, needs approval" until the Owner approves it. Clear this field once the text is final.',
})
