import type { Payload } from 'payload'

export const seedPeopleDirectoryPage = async (payload: Payload): Promise<void> => {
  const existing = await payload.findGlobal({
    slug: 'people-directory-page',
    draft: false,
    overrideAccess: true,
  })

  if (existing.heading) {
    payload.logger.info('People directory page already contains content; leaving it unchanged')
    return
  }

  await payload.updateGlobal({
    slug: 'people-directory-page',
    data: {
      _status: 'published',
      eyebrow: 'Institute directory',
      heading: 'Faculty & Staff',
      heroImageAlt: 'Tree-lined avenue beside the MSIT academic blocks in New Delhi',
      introduction:
        'Explore the faculty, leadership, administration, staff, students, and external members represented in the MSIT website directory.',
      legacyHeroImageUrl: '/campus/campus-side-avenue.webp',
      metrics: [
        {
          description:
            'Claim imported from the reference frontend and awaiting editorial confirmation.',
          label: 'Expert faculty',
          value: '130+',
        },
        {
          description:
            'Claim imported from the reference frontend and awaiting editorial confirmation.',
          label: 'Publications',
          value: '1000+',
        },
        {
          description: 'The reference design describes five core academic departments.',
          label: 'Core departments',
          value: '5',
        },
        {
          description:
            'Claim imported from the reference frontend and awaiting editorial confirmation.',
          label: 'Average years experience',
          value: '15+',
        },
      ],
      reviewStatus: 'unreviewed',
      sourceReferences: [
        {
          label: 'Reference frontend faculty directory',
          snapshotFile: '../msit-website-reference/pages/FacultyStaff.tsx',
          url: 'https://github.com/WDS-MSIT/MSIT-',
        },
      ],
    },
    draft: false,
    overrideAccess: true,
  })

  payload.logger.info('Published people directory page')
}
