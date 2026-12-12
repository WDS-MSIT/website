import type { GlobalConfig } from 'payload'

import { superadminOnly } from '@/access/users'

export const PeopleDirectoryPage: GlobalConfig = {
  slug: 'people-directory-page',
  dbName: 'peopleDirectory',
  label: 'People directory',
  access: {
    read: () => true,
    update: superadminOnly,
  },
  admin: {
    group: 'Site',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      required: true,
    },
    {
      name: 'heading',
      type: 'text',
      required: true,
    },
    {
      name: 'introduction',
      type: 'textarea',
      required: true,
    },
    {
      name: 'heroImage',
      type: 'relationship',
      relationTo: 'media',
    },
    {
      name: 'legacyHeroImageUrl',
      type: 'text',
      admin: {
        description: 'Temporary hero image URL until the asset is migrated into Media.',
      },
    },
    {
      name: 'heroImageAlt',
      type: 'text',
      required: true,
    },
    {
      name: 'metrics',
      type: 'array',
      admin: {
        description:
          'Directory-level claims from the design source. Keep their review status visible until they are confirmed.',
      },
      fields: [
        {
          name: 'value',
          type: 'text',
          required: true,
        },
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
        },
      ],
    },
    {
      name: 'reviewStatus',
      type: 'select',
      defaultValue: 'unreviewed',
      options: [
        { label: 'Unreviewed', value: 'unreviewed' },
        { label: 'Needs confirmation', value: 'needs-confirmation' },
        { label: 'Verified', value: 'verified' },
        { label: 'Rejected', value: 'rejected' },
      ],
      required: true,
    },
    {
      name: 'sourceReferences',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
        { name: 'snapshotFile', type: 'text', required: true },
      ],
    },
  ],
  versions: {
    drafts: true,
  },
}
