import type { CollectionConfig } from 'payload'

import { publishedOrSuperadmin } from '@/access/content'
import { superadminOnly } from '@/access/users'

export const Societies: CollectionConfig = {
  slug: 'societies',
  access: {
    create: superadminOnly,
    delete: superadminOnly,
    read: publishedOrSuperadmin,
    update: superadminOnly,
  },
  admin: {
    defaultColumns: ['name', 'category', 'reviewStatus', 'sortOrder', '_status'],
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      index: true,
      required: true,
      unique: true,
    },
    {
      name: 'category',
      type: 'select',
      defaultValue: 'unclassified',
      admin: {
        description: 'Assign this during review; the source page does not state categories.',
      },
      options: [
        { label: 'Unclassified', value: 'unclassified' },
        { label: 'Academic', value: 'academic' },
        { label: 'Cultural', value: 'cultural' },
        { label: 'Service', value: 'service' },
        { label: 'Technical', value: 'technical' },
        { label: 'Other', value: 'other' },
      ],
      required: true,
    },
    {
      name: 'overview',
      type: 'textarea',
      admin: {
        description:
          'Short summary shown on listing cards. Imported summaries are verbatim excerpts.',
      },
    },
    {
      name: 'directoryCategory',
      type: 'text',
      admin: {
        description: 'Public filter label shown in the student societies directory.',
      },
    },
    {
      name: 'featuredInDirectory',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Show the Flagship badge and place this society first in the directory.',
      },
    },
    { name: 'tagline', type: 'text' },
    { name: 'shortName', type: 'text' },
    { name: 'logoText', type: 'text' },
    { name: 'logoSymbol', type: 'text' },
    { name: 'departmentScope', type: 'text' },
    { name: 'location', type: 'text' },
    { name: 'officeRoom', type: 'text' },
    { name: 'detailedAbout', type: 'textarea' },
    { name: 'membership', type: 'text' },
    { name: 'memberCountLabel', type: 'text' },
    { name: 'mission', type: 'textarea' },
    { name: 'vision', type: 'textarea' },
    {
      name: 'objectives',
      type: 'array',
      fields: [{ name: 'label', type: 'text', required: true }],
    },
    {
      name: 'whatWeDo',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
        { name: 'icon', type: 'text' },
      ],
    },
    {
      name: 'programme',
      type: 'group',
      fields: [
        {
          name: 'upcoming',
          type: 'group',
          fields: [
            { name: 'title', type: 'text' },
            { name: 'date', type: 'text' },
            { name: 'time', type: 'text' },
            { name: 'location', type: 'text' },
            { name: 'description', type: 'textarea' },
          ],
        },
        {
          name: 'past',
          type: 'array',
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'date', type: 'text' },
            { name: 'legacyImageUrl', type: 'text' },
          ],
        },
      ],
    },
    ...(['achievements', 'projects', 'resources'] as const).map((name) => ({
      name,
      type: 'array' as const,
      fields: [
        { name: 'title', type: 'text' as const, required: true },
        { name: 'description', type: 'textarea' as const, required: true },
        { name: 'icon', type: 'text' as const },
      ],
    })),
    {
      name: 'coreTeam',
      type: 'array',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'legacyImageUrl', type: 'text' },
      ],
    },
    { name: 'coreTeamCountLabel', type: 'text' },
    {
      name: 'faqs',
      type: 'array',
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
    {
      name: 'recruitment',
      type: 'group',
      fields: [
        { name: 'isOpen', type: 'checkbox', defaultValue: false },
        { name: 'badge', type: 'text' },
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'url', type: 'text' },
      ],
    },
    {
      name: 'referenceProfile',
      type: 'json',
      admin: {
        description:
          'Complete imported reference profile retained until every section has a dedicated field.',
      },
    },
    {
      name: 'description',
      type: 'richText',
      admin: {
        description: 'Full society profile from the source page.',
      },
    },
    {
      name: 'foundedOn',
      type: 'date',
      admin: {
        description: 'Use only when the source gives a full date.',
      },
    },
    {
      name: 'foundedYear',
      type: 'number',
      admin: {
        description: 'Use only when the source gives a year but no full date.',
      },
      max: 2100,
      min: 1900,
    },
    {
      name: 'facultyCoordinators',
      type: 'array',
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
        {
          name: 'role',
          type: 'text',
        },
        {
          name: 'designation',
          type: 'text',
        },
        {
          name: 'department',
          type: 'text',
        },
        {
          name: 'email',
          type: 'email',
        },
        { name: 'legacyImageUrl', type: 'text' },
        {
          name: 'person',
          type: 'relationship',
          relationTo: 'people',
        },
      ],
    },
    {
      name: 'studentLeaders',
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
          required: true,
        },
        {
          name: 'role',
          type: 'text',
        },
        {
          name: 'unit',
          type: 'text',
          admin: {
            description: 'Sub-society or department, when the source states one.',
          },
        },
        {
          name: 'department',
          type: 'text',
        },
        {
          name: 'email',
          type: 'email',
        },
        {
          name: 'phone',
          type: 'text',
        },
        { name: 'legacyImageUrl', type: 'text' },
      ],
    },
    {
      name: 'contact',
      type: 'group',
      fields: [
        {
          name: 'emails',
          type: 'array',
          fields: [
            {
              name: 'email',
              type: 'email',
              required: true,
            },
          ],
        },
        {
          name: 'phone',
          type: 'text',
        },
      ],
    },
    {
      name: 'externalLinks',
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
        {
          name: 'type',
          type: 'select',
          defaultValue: 'other',
          options: ['website', 'social', 'form', 'other'],
        },
      ],
    },
    {
      name: 'documents',
      type: 'relationship',
      relationTo: 'documents',
      hasMany: true,
      admin: {
        description: 'Reviewed supporting documents for this society.',
      },
    },
    {
      name: 'legacyDocuments',
      type: 'array',
      admin: {
        description: 'Temporary source links until these files are migrated into Documents.',
      },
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
      name: 'logo',
      type: 'relationship',
      relationTo: 'media',
    },
    { name: 'legacyLogoUrl', type: 'text' },
    { name: 'legacyHeroImageUrl', type: 'text' },
    {
      name: 'gallery',
      type: 'array',
      fields: [
        {
          name: 'image',
          type: 'relationship',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'caption',
          type: 'text',
        },
      ],
    },
    {
      name: 'legacyImages',
      type: 'array',
      admin: {
        description: 'Temporary source images pending review and migration into Media.',
      },
      fields: [
        {
          name: 'url',
          type: 'text',
          required: true,
        },
        { name: 'caption', type: 'text' },
        { name: 'category', type: 'text' },
      ],
    },
    {
      name: 'sortOrder',
      type: 'number',
      min: 0,
      required: true,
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
      options: [
        { label: 'Unreviewed', value: 'unreviewed' },
        { label: 'Needs confirmation', value: 'needs-confirmation' },
        { label: 'Verified', value: 'verified' },
        { label: 'Rejected', value: 'rejected' },
      ],
      required: true,
    },
  ],
  defaultSort: 'sortOrder',
  versions: {
    drafts: true,
    maxPerDoc: 20,
  },
}
