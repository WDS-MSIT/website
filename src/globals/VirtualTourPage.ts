import type { GlobalConfig } from 'payload'

import { superadminOnly } from '@/access/users'

export const VirtualTourPage: GlobalConfig = {
  slug: 'virtual-tour-page',
  dbName: 'virtualTourPage',
  label: 'Virtual tour page',
  access: { read: () => true, update: superadminOnly },
  admin: { group: 'Site' },
  fields: [
    { name: 'eyebrow', type: 'text', required: true },
    { name: 'heading', type: 'text', required: true },
    { name: 'introduction', type: 'textarea', required: true },
    {
      name: 'metrics',
      dbName: 'tourMetrics',
      type: 'array',
      fields: [
        { name: 'value', type: 'text', required: true },
        { name: 'label', type: 'text', required: true },
      ],
    },
    {
      name: 'categories',
      dbName: 'tourCategories',
      type: 'array',
      fields: [
        { name: 'key', type: 'text', required: true },
        { name: 'label', type: 'text', required: true },
      ],
    },
    {
      name: 'locations',
      dbName: 'tourLocations',
      type: 'array',
      fields: [
        { name: 'key', type: 'text', required: true },
        { name: 'title', type: 'text', required: true },
        { name: 'category', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
        {
          name: 'highlights',
          dbName: 'locationHighlights',
          type: 'array',
          fields: [{ name: 'label', type: 'text', required: true }],
        },
        { name: 'legacyImageUrl', type: 'text', required: true },
        { name: 'legacyPanoramaUrl', type: 'text' },
        { name: 'mediaType', type: 'text' },
      ],
    },
    {
      name: 'archiveCategories',
      dbName: 'photoCategories',
      type: 'array',
      fields: [
        { name: 'key', type: 'text', required: true },
        { name: 'name', type: 'text', required: true },
        { name: 'shortName', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'count', type: 'number' },
        { name: 'legacyPreviewUrl', type: 'text' },
      ],
    },
    {
      name: 'archivePhotos',
      dbName: 'tourPhotos',
      type: 'array',
      fields: [
        { name: 'key', type: 'text', required: true },
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea' },
        { name: 'categoryKey', type: 'text', required: true },
        { name: 'categoryName', type: 'text' },
        { name: 'categoryShortName', type: 'text' },
        { name: 'resolution', type: 'text' },
        { name: 'legacyImageUrl', type: 'text', required: true },
      ],
    },
    { name: 'visitHeading', type: 'text' },
    { name: 'visitDescription', type: 'textarea' },
    { name: 'visitPath', type: 'text' },
    {
      name: 'reviewStatus',
      type: 'select',
      defaultValue: 'unreviewed',
      options: ['unreviewed', 'needs-confirmation', 'verified', 'rejected'],
      required: true,
    },
    {
      name: 'sourceReferences',
      dbName: 'tourSources',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'snapshotFile', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
  ],
  versions: { drafts: true },
}
