import type { CollectionConfig } from 'payload'

import { publishedOrSuperadmin } from '@/access/content'
import { superadminOnly } from '@/access/users'
import { pageBlocks } from '@/blocks/pageBlocks'

export const Pages: CollectionConfig = {
  slug: 'pages',
  access: {
    create: superadminOnly,
    delete: superadminOnly,
    read: publishedOrSuperadmin,
    update: superadminOnly,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'reviewStatus', '_status'],
    useAsTitle: 'title',
  },
  defaultSort: 'title',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'title',
              type: 'text',
              required: true,
            },
            {
              name: 'slug',
              type: 'text',
              admin: {
                description: 'The public path without a leading slash, such as about/history.',
              },
              index: true,
              required: true,
              unique: true,
            },
            {
              name: 'summary',
              type: 'textarea',
              admin: {
                description: 'A short introduction for listings and page metadata.',
              },
            },
            {
              name: 'content',
              type: 'blocks',
              blocks: pageBlocks,
            },
            {
              name: 'referencePresentation',
              type: 'group',
              admin: {
                description:
                  'Content imported from the redesign reference and kept separate from normalized legacy content during review.',
              },
              fields: [
                { name: 'category', type: 'text' },
                { name: 'subtitle', type: 'textarea' },
                { name: 'seoDescription', type: 'textarea' },
                {
                  name: 'layout',
                  dbName: 'pageRefLayout',
                  type: 'select',
                  defaultValue: 'sidebar',
                  options: [
                    { label: 'Sidebar', value: 'sidebar' },
                    { label: 'Full width', value: 'full' },
                  ],
                },
                { name: 'statsStrip', type: 'checkbox', defaultValue: false },
                { name: 'legacyHeroImageUrl', type: 'text' },
                { name: 'heroImageAlt', type: 'text' },
                { name: 'sidebarHtml', type: 'textarea' },
                {
                  name: 'metrics',
                  dbName: 'pageRefMetrics',
                  type: 'array',
                  fields: [
                    { name: 'value', type: 'text', required: true },
                    { name: 'label', type: 'text', required: true },
                    { name: 'url', type: 'text' },
                    { name: 'description', type: 'textarea' },
                  ],
                },
                {
                  name: 'bulletPoints',
                  dbName: 'pageRefBullets',
                  type: 'array',
                  fields: [
                    { name: 'label', type: 'text', required: true },
                    { name: 'detail', type: 'textarea' },
                    { name: 'url', type: 'text' },
                    { name: 'actionText', type: 'text' },
                  ],
                },
                {
                  name: 'faqs',
                  dbName: 'pageRefFaqs',
                  type: 'array',
                  fields: [
                    { name: 'question', type: 'text', required: true },
                    { name: 'answer', type: 'textarea', required: true },
                  ],
                },
                { name: 'content', type: 'blocks', blocks: pageBlocks },
                {
                  name: 'teamMembers',
                  dbName: 'pageRefTeam',
                  type: 'array',
                  fields: [
                    { name: 'memberKey', type: 'text' },
                    { name: 'name', type: 'text', required: true },
                    { name: 'role', type: 'text', required: true },
                    { name: 'department', type: 'text', required: true },
                    {
                      name: 'section',
                      dbName: 'pageRefTeamSec',
                      type: 'select',
                      required: true,
                      options: [
                        { label: 'Teacher', value: 'teacher' },
                        { label: 'Student', value: 'student' },
                      ],
                    },
                    { name: 'img', type: 'text', required: true },
                    { name: 'bio', type: 'textarea', required: true },
                    { name: 'qualifications', type: 'text', required: true },
                    { name: 'experience', type: 'text', required: true },
                    {
                      name: 'contributions',
                      dbName: 'pageRefTeamContribs',
                      type: 'array',
                      fields: [{ name: 'label', type: 'text', required: true }],
                    },
                    { name: 'email', type: 'email' },
                    { name: 'linkedin', type: 'text' },
                    { name: 'github', type: 'text' },
                    { name: 'portfolio', type: 'text' },
                  ],
                },
                {
                  name: 'brochureData',
                  type: 'group',
                  fields: [
                    { name: 'session', type: 'text' },
                    { name: 'cetCodeNote', type: 'text' },
                    { name: 'portalUrl', type: 'text' },
                    { name: 'advisoryNote', type: 'textarea' },
                    { name: 'latestTitle', type: 'text' },
                    { name: 'latestSummary', type: 'textarea' },
                    { name: 'latestPdfUrl', type: 'text' },
                    {
                      name: 'features',
                      dbName: 'pageRefBrochFeats',
                      type: 'array',
                      fields: [
                        { name: 'title', type: 'text', required: true },
                        { name: 'anchor', type: 'text', required: true },
                        { name: 'badge', type: 'text' },
                        { name: 'isInternal', type: 'checkbox', defaultValue: false },
                      ],
                    },
                    {
                      name: 'cutoffData',
                      dbName: 'pageRefCutoffs',
                      type: 'array',
                      fields: [
                        { name: 'branch', type: 'text', required: true },
                        { name: 'code', type: 'text', required: true },
                        { name: 'shift', type: 'text', required: true },
                        { name: 'intake', type: 'text', required: true },
                        { name: 'delhiOpening', type: 'text', required: true },
                        { name: 'delhiClosing', type: 'text', required: true },
                        { name: 'outsideOpening', type: 'text', required: true },
                        { name: 'outsideClosing', type: 'text', required: true },
                        { name: 'topRecruiter', type: 'text' },
                      ],
                    },
                    {
                      name: 'olderBrochures',
                      dbName: 'pageRefOldBrochures',
                      type: 'array',
                      fields: [
                        { name: 'year', type: 'text' },
                        { name: 'label', type: 'text', required: true },
                        { name: 'title', type: 'text' },
                        { name: 'description', type: 'textarea' },
                        { name: 'url', type: 'text', required: true },
                      ],
                    },
                  ],
                },
                {
                  name: 'fees',
                  type: 'group',
                  fields: [
                    { name: 'portalUrl', type: 'text' },
                    { name: 'noticePdfUrl', type: 'text' },
                    { name: 'sessionNote', type: 'text' },
                    { name: 'paymentNote', type: 'textarea' },
                    {
                      name: 'annualFees',
                      dbName: 'pageRefAnnualFees',
                      type: 'array',
                      fields: [
                        { name: 'yearLabel', type: 'text', required: true },
                        { name: 'heading', type: 'text', required: true },
                        { name: 'amount', type: 'text', required: true },
                        { name: 'details', type: 'textarea' },
                        {
                          name: 'lineItems',
                          dbName: 'pageRefFeeItems',
                          type: 'array',
                          fields: [
                            { name: 'label', type: 'text', required: true },
                            { name: 'amount', type: 'text', required: true },
                          ],
                        },
                      ],
                    },
                    { name: 'refundIntro', type: 'textarea' },
                    {
                      name: 'refundTiers',
                      dbName: 'pageRefRefundTiers',
                      type: 'array',
                      fields: [
                        { name: 'timing', type: 'textarea', required: true },
                        { name: 'deduction', type: 'text', required: true },
                        { name: 'details', type: 'textarea' },
                      ],
                    },
                    { name: 'refundFootnote', type: 'textarea' },
                    {
                      name: 'refundSteps',
                      dbName: 'pageRefRefundSteps',
                      type: 'array',
                      fields: [{ name: 'step', type: 'textarea', required: true }],
                    },
                  ],
                },
                {
                  name: 'catalog',
                  type: 'group',
                  fields: [
                    { name: 'overview', type: 'textarea' },
                    {
                      name: 'policyNotes',
                      dbName: 'pageRefPubNotes',
                      type: 'array',
                      fields: [
                        { name: 'title', type: 'text', required: true },
                        { name: 'body', type: 'textarea', required: true },
                        { name: 'iconName', type: 'text' },
                      ],
                    },
                    {
                      name: 'publications',
                      dbName: 'pageRefPubs',
                      type: 'array',
                      fields: [
                        { name: 'slugId', type: 'text' },
                        { name: 'title', type: 'text', required: true },
                        { name: 'department', type: 'text', required: true },
                        {
                          name: 'category',
                          dbName: 'pageRefPubCat',
                          type: 'select',
                          required: true,
                          options: [
                            { label: 'College Level', value: 'College Level' },
                            { label: 'Departmental', value: 'Departmental' },
                          ],
                        },
                        {
                          name: 'type',
                          dbName: 'pageRefPubType',
                          type: 'select',
                          required: true,
                          options: [
                            { label: 'Magazine', value: 'Magazine' },
                            { label: 'Newsletter', value: 'Newsletter' },
                          ],
                        },
                        { name: 'frequency', type: 'text' },
                        { name: 'description', type: 'textarea', required: true },
                        {
                          name: 'iconName',
                          dbName: 'pageRefPubIcon',
                          type: 'select',
                          options: [
                            'BookOpen',
                            'Building2',
                            'Cpu',
                            'Globe',
                            'Radio',
                            'Sparkles',
                            'FileText',
                            'Briefcase',
                            'PenTool',
                          ].map((value) => ({ label: value, value })),
                        },
                        { name: 'colorClass', type: 'text' },
                        { name: 'popularity', type: 'number' },
                        { name: 'addedDate', type: 'text' },
                        { name: 'url', type: 'text', required: true },
                      ],
                    },
                    {
                      name: 'previousIssues',
                      dbName: 'pageRefPrevIssues',
                      type: 'array',
                      fields: [
                        { name: 'year', type: 'text' },
                        { name: 'title', type: 'text', required: true },
                        { name: 'volume', type: 'text' },
                        { name: 'description', type: 'textarea' },
                        { name: 'url', type: 'text', required: true },
                      ],
                    },
                  ],
                },
                { name: 'sourceProfile', type: 'json' },
              ],
            },
          ],
        },
        {
          label: 'Migration & review',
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
              name: 'legacyPath',
              type: 'text',
              admin: {
                description: 'The corresponding path on the previous website.',
              },
              index: true,
              unique: true,
            },
            {
              name: 'sourceUrl',
              type: 'text',
            },
            {
              name: 'sourceSnapshotFile',
              type: 'text',
            },
          ],
        },
      ],
    },
  ],
  versions: {
    drafts: true,
    maxPerDoc: 20,
  },
}
