import type { GlobalConfig } from 'payload'

import { superadminOnly } from '@/access/users'

export const FacilitiesPage: GlobalConfig = {
  slug: 'facilities-page',
  dbName: 'facilitiesPage',
  label: 'Facilities page',
  access: { read: () => true, update: superadminOnly },
  admin: { group: 'Site' },
  fields: [
    { name: 'eyebrow', type: 'text', required: true },
    { name: 'heading', type: 'text', required: true },
    { name: 'introduction', type: 'textarea', required: true },
    { name: 'legacyHeroImageUrl', type: 'text' },
    { name: 'heroImageAlt', type: 'text', required: true },
    {
      name: 'metrics',
      type: 'array',
      fields: [
        { name: 'value', type: 'text', required: true },
        { name: 'label', type: 'text', required: true },
        { name: 'description', type: 'textarea' },
      ],
    },
    {
      name: 'campusHighlights',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'category', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
        { name: 'legacyImageUrl', type: 'text' },
        {
          name: 'facts',
          type: 'array',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'value', type: 'text', required: true },
          ],
        },
        {
          name: 'features',
          dbName: 'highlightFeatures',
          type: 'array',
          fields: [{ name: 'label', type: 'text', required: true }],
        },
      ],
    },
    {
      name: 'partnerships',
      type: 'array',
      label: 'Industry MOUs and collaborations',
      fields: [
        { name: 'partner', type: 'text', required: true },
        { name: 'mouDate', type: 'text', required: true },
        { name: 'expiryDate', type: 'text', required: true },
        { name: 'beneficiaries', type: 'text', required: true },
        { name: 'domain', type: 'text', required: true },
        {
          name: 'status',
          type: 'select',
          options: ['active', 'in-process'],
          required: true,
        },
      ],
    },
    {
      name: 'reviewStatus',
      type: 'select',
      defaultValue: 'unreviewed',
      options: ['unreviewed', 'needs-confirmation', 'verified', 'rejected'],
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
  versions: { drafts: true },
}
