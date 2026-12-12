import type { GlobalConfig } from 'payload'

import { superadminOnly } from '@/access/users'

export const ReferenceContent: GlobalConfig = {
  slug: 'reference-content',
  dbName: 'referenceContent',
  label: 'Reference content backlog',
  access: { read: () => true, update: superadminOnly },
  admin: { group: 'Site' },
  fields: [
    {
      name: 'placementsPage',
      type: 'group',
      fields: [
        { name: 'eyebrow', type: 'text', required: true },
        { name: 'heading', type: 'text', required: true },
        { name: 'introduction', type: 'textarea', required: true },
        { name: 'legacyHeroImageUrl', type: 'text' },
        { name: 'trainingIntroduction', type: 'textarea' },
        { name: 'committeeIntroduction', type: 'textarea' },
        { name: 'recordsIntroduction', type: 'textarea' },
        {
          name: 'metrics',
          dbName: 'placementMetrics',
          type: 'array',
          fields: [
            { name: 'value', type: 'text', required: true },
            { name: 'label', type: 'text', required: true },
            { name: 'note', type: 'text' },
          ],
        },
        {
          name: 'recruiters',
          dbName: 'placementRecruiters',
          type: 'array',
          fields: [
            { name: 'name', type: 'text', required: true },
            { name: 'category', type: 'text', required: true },
            { name: 'legacyLogoUrl', type: 'text' },
          ],
        },
        {
          name: 'trainingPrograms',
          dbName: 'placementTraining',
          type: 'array',
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'description', type: 'textarea', required: true },
          ],
        },
        {
          name: 'policies',
          dbName: 'placementPolicies',
          type: 'array',
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'description', type: 'textarea', required: true },
          ],
        },
        {
          name: 'committeeMembers',
          dbName: 'placementCommittee',
          type: 'array',
          fields: [
            { name: 'name', type: 'text', required: true },
            { name: 'role', type: 'text', required: true },
            { name: 'unit', type: 'text' },
            {
              name: 'group',
              dbName: 'memberGroup',
              type: 'select',
              options: ['leadership', 'convener'],
            },
          ],
        },
        {
          name: 'facultyCoordinators',
          dbName: 'placementCoordinators',
          type: 'array',
          fields: [
            { name: 'name', type: 'text', required: true },
            { name: 'branch', type: 'text', required: true },
          ],
        },
        {
          name: 'contact',
          type: 'group',
          fields: [
            { name: 'heading', type: 'text' },
            { name: 'description', type: 'textarea' },
            { name: 'phone', type: 'text' },
            { name: 'email', type: 'email' },
          ],
        },
      ],
    },
    {
      name: 'eventsPage',
      type: 'group',
      fields: [
        { name: 'eyebrow', type: 'text', required: true },
        { name: 'heading', type: 'text', required: true },
        { name: 'introduction', type: 'textarea', required: true },
        {
          name: 'festivals',
          dbName: 'eventFestivals',
          type: 'array',
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'kind', type: 'text', required: true },
            { name: 'date', type: 'text', required: true },
            { name: 'place', type: 'text', required: true },
            { name: 'description', type: 'textarea', required: true },
            {
              name: 'items',
              dbName: 'festivalItems',
              type: 'array',
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'description', type: 'textarea' },
                { name: 'tag', type: 'text' },
                { name: 'externalUrl', type: 'text' },
              ],
            },
            { name: 'registrationNote', type: 'text' },
            { name: 'registrationEnabled', type: 'checkbox', defaultValue: false },
            {
              name: 'form',
              dbName: 'eventRegFields',
              type: 'array',
              fields: [
                { name: 'label', type: 'text', required: true },
                {
                  name: 'inputType',
                  dbName: 'inputType',
                  type: 'select',
                  options: ['text', 'email', 'select'],
                },
                { name: 'validationNote', type: 'text' },
                {
                  name: 'choices',
                  dbName: 'fieldOptions',
                  type: 'array',
                  fields: [{ name: 'label', type: 'text', required: true }],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'societiesPage',
      type: 'group',
      fields: [
        { name: 'eyebrow', type: 'text', required: true },
        { name: 'heading', type: 'text', required: true },
        { name: 'introduction', type: 'textarea', required: true },
        {
          name: 'metrics',
          dbName: 'societyMetrics',
          type: 'array',
          fields: [
            { name: 'value', type: 'text', required: true },
            { name: 'label', type: 'text', required: true },
          ],
        },
      ],
    },
    {
      name: 'placements',
      type: 'json',
      admin: {
        description: 'Complete placement-page prototype content awaiting structured normalization.',
      },
    },
    {
      name: 'events',
      type: 'json',
      admin: {
        description:
          'Complete festival and registration prototype content awaiting structured normalization.',
      },
    },
    {
      name: 'societies',
      type: 'json',
      admin: {
        description:
          'Complete society prototype catalog retained alongside structured Society fields.',
      },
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
      dbName: 'referenceSources',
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
