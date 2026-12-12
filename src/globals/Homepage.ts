import type { GlobalConfig } from 'payload'

import { superadminOnly } from '@/access/users'
import { linkFields } from '@/fields/link'

const isManualSection = (siblingData: unknown): boolean => {
  if (!siblingData || typeof siblingData !== 'object' || !('selectionMode' in siblingData)) {
    return false
  }

  return siblingData.selectionMode === 'manual'
}

const isManualProgrammeSection = (siblingData: unknown): boolean => {
  if (!siblingData || typeof siblingData !== 'object' || !('selectionMode' in siblingData)) {
    return false
  }

  return siblingData.selectionMode === 'manual'
}

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  dbName: 'home',
  label: 'Homepage',
  access: {
    read: () => true,
    update: superadminOnly,
  },
  admin: {
    group: 'Site',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Highlights',
          fields: [
            {
              name: 'heading',
              type: 'text',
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
              admin: {
                description: 'Describe the hero image for visitors using assistive technology.',
              },
              required: true,
            },
            {
              name: 'heroSlides',
              type: 'array',
              admin: {
                description: 'Ordered homepage highlights. Use Media after assets are migrated.',
              },
              fields: [
                {
                  name: 'caption',
                  type: 'textarea',
                  required: true,
                },
                {
                  name: 'sourceLabel',
                  type: 'text',
                },
                {
                  name: 'image',
                  type: 'relationship',
                  relationTo: 'media',
                },
                {
                  name: 'legacyImageUrl',
                  type: 'text',
                  admin: {
                    description: 'Temporary source URL until the image is migrated into Media.',
                  },
                },
                ...linkFields({ allowNone: true, includeLabel: false }),
              ],
            },
            {
              name: 'advantageSection',
              type: 'group',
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
                  name: 'body',
                  type: 'textarea',
                  required: true,
                },
                {
                  name: 'watermark',
                  type: 'text',
                },
                {
                  name: 'features',
                  type: 'array',
                  fields: [
                    {
                      name: 'icon',
                      type: 'select',
                      options: [
                        { label: 'Globe', value: 'globe' },
                        { label: 'Idea', value: 'idea' },
                        { label: 'Target', value: 'target' },
                      ],
                      required: true,
                    },
                    {
                      name: 'title',
                      type: 'text',
                      required: true,
                    },
                    {
                      name: 'description',
                      type: 'textarea',
                      required: true,
                    },
                  ],
                },
                { name: 'annotation', type: 'text' },
                {
                  name: 'cardActionLabel',
                  type: 'text',
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: 'Programmes',
          fields: [
            {
              name: 'programmesSection',
              type: 'group',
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
                  name: 'selectionMode',
                  type: 'select',
                  defaultValue: 'all',
                  options: [
                    { label: 'All published programmes', value: 'all' },
                    { label: 'Choose manually', value: 'manual' },
                  ],
                  required: true,
                },
                {
                  name: 'selectedProgrammes',
                  type: 'relationship',
                  relationTo: 'programmes',
                  hasMany: true,
                  admin: {
                    condition: (_data, siblingData) => isManualProgrammeSection(siblingData),
                  },
                },
                {
                  name: 'intakeSummary',
                  type: 'textarea',
                  required: true,
                },
                {
                  name: 'foundationLink',
                  type: 'group',
                  fields: linkFields({ allowNone: true, destinationDbName: 'dest' }),
                },
              ],
            },
          ],
        },
        {
          label: 'Placements',
          fields: [
            {
              name: 'placementsSection',
              type: 'group',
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
                  name: 'selectionMode',
                  type: 'select',
                  defaultValue: 'latest',
                  options: [
                    { label: 'Latest automatically', value: 'latest' },
                    { label: 'Choose manually', value: 'manual' },
                  ],
                  required: true,
                },
                {
                  name: 'itemLimit',
                  type: 'number',
                  admin: {
                    condition: (_data, siblingData) => !isManualSection(siblingData),
                  },
                  defaultValue: 3,
                  max: 6,
                  min: 1,
                  required: true,
                },
                {
                  name: 'selectedPlacementYears',
                  type: 'relationship',
                  relationTo: 'placement-years',
                  hasMany: true,
                  admin: {
                    condition: (_data, siblingData) => isManualSection(siblingData),
                    description: 'Order these years as they should appear on the homepage.',
                  },
                },
                {
                  name: 'viewAllLink',
                  type: 'group',
                  fields: linkFields({ allowNone: true, destinationDbName: 'place_dest' }),
                },
              ],
            },
          ],
        },
        {
          label: 'Updates',
          fields: [
            {
              name: 'updatesHeading',
              type: 'text',
              required: true,
            },
            {
              name: 'updatesIntroduction',
              type: 'textarea',
            },
            {
              name: 'updateSections',
              type: 'array',
              admin: {
                description: 'Homepage feeds such as Latest News, Achievements and Notices.',
              },
              fields: [
                {
                  name: 'heading',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'updateType',
                  type: 'select',
                  options: [
                    { label: 'News', value: 'news' },
                    { label: 'Notice', value: 'notice' },
                    { label: 'Achievement', value: 'achievement' },
                  ],
                  required: true,
                },
                {
                  name: 'selectionMode',
                  type: 'select',
                  defaultValue: 'latest',
                  options: [
                    { label: 'Latest automatically', value: 'latest' },
                    { label: 'Choose manually', value: 'manual' },
                  ],
                  required: true,
                },
                {
                  name: 'itemLimit',
                  type: 'number',
                  admin: {
                    condition: (_data, siblingData) => !isManualSection(siblingData),
                  },
                  defaultValue: 5,
                  max: 20,
                  min: 1,
                },
                {
                  name: 'selectedUpdates',
                  type: 'relationship',
                  relationTo: 'updates',
                  hasMany: true,
                  admin: {
                    condition: (_data, siblingData) => isManualSection(siblingData),
                    description: 'Order these records as they should appear on the homepage.',
                  },
                },
                {
                  name: 'viewAllPath',
                  type: 'text',
                  admin: {
                    description: 'Optional internal destination for the View all action.',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Alumni',
          fields: [
            {
              name: 'alumniSection',
              type: 'group',
              fields: [
                { name: 'eyebrow', type: 'text' },
                { name: 'heading', type: 'text' },
                { name: 'introduction', type: 'textarea' },
                {
                  name: 'reviewStatus',
                  type: 'select',
                  options: ['unreviewed', 'needs-confirmation', 'verified', 'rejected'],
                },
                { name: 'sourceSnapshotFile', type: 'text' },
                {
                  name: 'profiles',
                  type: 'array',
                  dbName: 'homeAlumni',
                  fields: [
                    { name: 'name', type: 'text', required: true },
                    { name: 'year', type: 'text' },
                    { name: 'batch', type: 'text' },
                    { name: 'major', type: 'text' },
                    { name: 'role', type: 'text' },
                    { name: 'company', type: 'text' },
                    { name: 'location', type: 'text' },
                    { name: 'photo', type: 'relationship', relationTo: 'media' },
                    { name: 'legacyImageUrl', type: 'text' },
                    { name: 'quote', type: 'textarea', required: true },
                    { name: 'adviceForJuniors', type: 'textarea' },
                    { name: 'skills', type: 'text', hasMany: true },
                    {
                      name: 'socials',
                      type: 'group',
                      fields: [
                        { name: 'linkedin', type: 'text' },
                        { name: 'github', type: 'text' },
                        { name: 'email', type: 'text' },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Campus tour',
          fields: [
            {
              name: 'campusTour',
              type: 'group',
              fields: [
                {
                  name: 'eyebrow',
                  type: 'text',
                },
                {
                  name: 'heading',
                  type: 'text',
                },
                {
                  name: 'introduction',
                  type: 'textarea',
                },
                {
                  name: 'videoUrl',
                  type: 'text',
                  admin: {
                    description: 'The current site uses a YouTube embed.',
                  },
                },
                {
                  name: 'gallery',
                  type: 'array',
                  fields: [
                    {
                      name: 'caption',
                      type: 'text',
                    },
                    {
                      name: 'category',
                      type: 'text',
                      admin: {
                        description:
                          'Short editorial grouping such as Campus, Academics, or Events.',
                      },
                    },
                    {
                      name: 'description',
                      type: 'textarea',
                    },
                    {
                      name: 'image',
                      type: 'relationship',
                      relationTo: 'media',
                    },
                    {
                      name: 'legacyImageUrl',
                      type: 'text',
                      admin: {
                        description: 'Temporary source URL until the image is migrated into Media.',
                      },
                    },
                    ...linkFields({
                      allowNone: true,
                      destinationDbName: 'camp_dest',
                      includeLabel: false,
                    }),
                  ],
                },
                {
                  name: 'cta',
                  type: 'group',
                  label: 'Call to action',
                  fields: [
                    {
                      name: 'eyebrow',
                      type: 'text',
                    },
                    {
                      name: 'heading',
                      type: 'text',
                    },
                    {
                      name: 'body',
                      type: 'textarea',
                    },
                    {
                      name: 'primary',
                      type: 'group',
                      label: 'Primary link',
                      fields: linkFields({
                        allowNone: true,
                        destinationDbName: 'tour_primary',
                      }),
                    },
                    {
                      name: 'secondary',
                      type: 'group',
                      label: 'Secondary link',
                      fields: linkFields({
                        allowNone: true,
                        destinationDbName: 'tour_secondary',
                      }),
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Source review',
          fields: [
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
              name: 'sourceUrl',
              type: 'text',
            },
            {
              name: 'sourceSnapshotFile',
              type: 'text',
            },
            {
              name: 'sourceReferences',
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
                  name: 'snapshotFile',
                  type: 'text',
                  required: true,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  versions: {
    drafts: true,
    max: 20,
  },
}
