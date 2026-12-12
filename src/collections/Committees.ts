import type { CollectionConfig } from 'payload'

import { publishedOrSuperadmin } from '@/access/content'
import { superadminOnly } from '@/access/users'

export const Committees: CollectionConfig = {
  slug: 'committees',
  access: {
    create: superadminOnly,
    delete: superadminOnly,
    read: publishedOrSuperadmin,
    update: superadminOnly,
  },
  admin: {
    defaultColumns: ['name', 'slug', '_status'],
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Name',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      index: true,
      required: true,
      unique: true,
    },
    { name: 'category', type: 'text' },
    { name: 'subtitle', type: 'textarea' },
    { name: 'legacyHeroImageUrl', type: 'text' },
    { name: 'heroImageAlt', type: 'text' },
    {
      name: 'metrics',
      type: 'array',
      fields: [
        { name: 'value', type: 'text', required: true },
        { name: 'label', type: 'text', required: true },
      ],
    },
    {
      name: 'referenceSections',
      type: 'array',
      fields: [
        { name: 'heading', type: 'text', required: true },
        { name: 'content', type: 'textarea', required: true },
      ],
    },
    {
      name: 'formDefinitions',
      dbName: 'committeeForms',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        {
          name: 'fields',
          dbName: 'committeeFormFields',
          type: 'array',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'inputType', type: 'text' },
            { name: 'required', type: 'checkbox', defaultValue: false },
            {
              name: 'options',
              dbName: 'committeeFieldOptions',
              type: 'array',
              fields: [{ name: 'label', type: 'text', required: true }],
            },
          ],
        },
      ],
    },
    {
      name: 'referenceProfile',
      type: 'json',
      admin: {
        description:
          'Complete imported reference page retained while its content is normalized into editable fields.',
      },
    },
    {
      name: 'members',
      type: 'array',
      fields: [
        {
          name: 'person',
          type: 'relationship',
          relationTo: 'people',
        },
        {
          name: 'name',
          type: 'text',
          label: 'Name or office',
          required: true,
        },
        {
          name: 'designation',
          type: 'text',
        },
        {
          name: 'committeeRole',
          type: 'text',
        },
        {
          name: 'phone',
          type: 'text',
        },
        {
          name: 'email',
          type: 'email',
        },
      ],
    },
    {
      name: 'links',
      type: 'array',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'sourceUrl',
      type: 'text',
    },
    {
      name: 'sourceSnapshotFile',
      type: 'text',
    },
    {
      name: 'legacyPath',
      type: 'text',
      index: true,
    },
    {
      name: 'reviewStatus',
      type: 'select',
      defaultValue: 'unreviewed',
      options: ['unreviewed', 'needs-confirmation', 'verified', 'rejected'],
      required: true,
    },
  ],
  versions: {
    drafts: true,
    maxPerDoc: 20,
  },
}
