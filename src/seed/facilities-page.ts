import type { Payload } from 'payload'

const source = {
  label: 'Reference frontend facilities page',
  snapshotFile: '../msit-website-reference/pages/Facilities.tsx and ../msit-website-reference/data/facilitiesData.ts',
  url: 'https://github.com/WDS-MSIT/MSIT-',
}

const partnershipStatus = (status: string): 'active' | 'in-process' =>
  status === 'active' ? 'active' : 'in-process'

export const seedFacilitiesPage = async (payload: Payload): Promise<void> => {
  const existing = await payload.findGlobal({
    slug: 'facilities-page',
    draft: false,
    overrideAccess: true,
  })
  if (existing.heading) {
    payload.logger.info('Facilities page already contains content; leaving it unchanged')
    return
  }

  await payload.updateGlobal({
    slug: 'facilities-page',
    data: {
      _status: 'published',
      eyebrow: 'Campus facilities and academic laboratories',
      heading: 'State-of-the-art campus facilities and labs',
      introduction:
        "Explore MSIT's specialized laboratories, computing infrastructure, central library, student facilities and industry collaborations.",
      legacyHeroImageUrl: '/campus/campus-pathway-block.webp',
      heroImageAlt: 'MSIT academic block and computing facilities',
      metrics: [
        { label: 'Specialized laboratories', value: '33+' },
        { label: 'Library volumes', value: '50,000+' },
        { label: 'Print journals', value: '100+' },
        { label: 'Industry collaborations', value: '10' },
      ],
      campusHighlights: [
        {
          category: 'Library',
          description:
            'The Central Library serves MSIT and MSI, uses Koha OPAC, and provides print and digital learning resources.',
          facts: [
            { label: 'Volumes', value: '50,000+' },
            { label: 'Print journals', value: '100+' },
            { label: 'Catalog', value: 'Koha Online OPAC' },
          ],
          features: [
            { label: 'Book Bank facility' },
            { label: 'IEEE Xplore, SpringerNature, Sage and DELNET access' },
            { label: 'NPTEL, e-KUMBH, NDLI and previous-year papers' },
            { label: 'Air-conditioned reading halls and group-study spaces' },
          ],
          legacyImageUrl: '/photos/11_central-library/library-interior-01.jpg',
          title: 'Maharaja Surajmal Central Library',
        },
        {
          category: 'Residential',
          description:
            'On-campus residential facilities with security, power backup, Wi-Fi, dining and common rooms.',
          facts: [
            { label: 'Boys capacity', value: '200' },
            { label: 'Girls capacity', value: '100' },
          ],
          features: [
            { label: '24/7 power backup' },
            { label: 'RO purified water' },
            { label: 'Sports and games room' },
            { label: 'Hygienic mess hall' },
          ],
          legacyImageUrl: '/photos/06_hostels/boys-hostel-exterior.jpg',
          title: 'Raja Mahendra Pratap Hostel',
        },
        {
          category: 'Sports',
          description:
            'Outdoor grounds and indoor games spaces supporting institute teams and sporting events.',
          features: [
            { label: 'Basketball arena' },
            { label: 'Football pitch' },
            { label: 'Table tennis arena' },
            { label: 'Cricket nets, volleyball, badminton, chess and carrom' },
          ],
          legacyImageUrl: '/photos/03_sports-basketball/basketball-court-01.jpg',
          title: 'Sports complex and athletic grounds',
        },
        {
          category: 'Dining',
          description:
            'The campus cafeteria provides meals, snacks and refreshments with indoor and outdoor seating.',
          facts: [{ label: 'Seating', value: '100+' }],
          legacyImageUrl: '/photos/07_canteen/canteen-01.jpg',
          title: 'Rivanto campus canteen and cafeteria',
        },
        {
          category: 'Administration',
          description:
            'Administrative offices, registrar suites and conference rooms with multimedia facilities.',
          legacyImageUrl: '/photos/08_admin-offices-conference/conference-room-portraits-01.jpg',
          title: 'Executive administration and conference hall',
        },
        {
          category: 'Academic wing',
          description:
            'A multi-storey academic wing with lecture halls, faculty suites, moot-court rooms and campus networking.',
          legacyImageUrl: '/photos/15_law-block/law-block-exterior.jpg',
          title: 'Law block and modern academic wing',
        },
        {
          category: 'Student development',
          description:
            'The 7 Delhi Girls Battalion NCC unit supports leadership, parade, disaster-response and defence training.',
          legacyImageUrl: '/photos/02_ncc/ncc-cadets-parade-01.jpg',
          title: '7 Delhi Girls Battalion NCC unit',
        },
        {
          category: 'Campus service',
          description:
            'An on-campus banking facility and ATM support day-to-day financial transactions.',
          title: 'On-campus banking and ATM',
        },
        {
          category: 'Health',
          description:
            'The medical room provides first aid, emergency assistance and basic health support for the campus community.',
          features: [
            { label: 'First aid and emergency triage' },
            { label: 'Medical attendant and doctor-on-call support' },
            { label: 'Rest beds, BP monitor, pulse oximeter and stretcher' },
            { label: 'Hospital tie-up and ambulance coordination' },
          ],
          title: 'Campus medical room and emergency care',
        },
      ],
      partnerships: [
        [
          'AI-SHALA Pvt. Ltd.',
          '2025-11-10',
          '2027-11-10',
          '7 faculty and scholars',
          'Artificial intelligence and machine learning training',
          'active',
        ],
        [
          'Internshala Pvt. Ltd.',
          '2023-11-23',
          '2024-11-23',
          '55 B.Tech students per year',
          'Student internship placement support',
          'in-process',
        ],
        [
          'The IoT Academy',
          '2023-12-20',
          'Perpetual',
          '127 students',
          'Internet of Things and embedded systems',
          'active',
        ],
        [
          'Brain Mentors Pvt. Ltd.',
          '2024-02-27',
          '2026-02-27',
          '17 final-year students',
          'Full-stack development and data structures',
          'active',
        ],
        [
          'PanTech e-learning',
          '2024-01-06',
          '2026-01-06',
          '34 students',
          'E-learning and virtual skill development',
          'active',
        ],
        [
          'ONGC Ltd. (Lab Setup)',
          '2024-03-22',
          '2025-06-22',
          'Institute-wide',
          'Research infrastructure setup',
          'in-process',
        ],
        [
          'Airports Authority of India (AAI)',
          '2024-05-04',
          '2029-05-04',
          '20 scholars',
          'Aviation IT infrastructure and industrial exposure',
          'active',
        ],
        [
          'DUCAT, India, UP',
          '2024-12-26',
          'Perpetual',
          '123 students',
          'Industrial software skill enhancement',
          'active',
        ],
        [
          'NIELIT',
          '2024-12-05',
          '2027-12-05',
          '27 students and faculty',
          'Government IT certification and advanced computing',
          'active',
        ],
        [
          'JKSD Infotech Pvt. Ltd.',
          '2024-08-21',
          'Perpetual',
          '148 students',
          'Software testing and IT consultancy projects',
          'active',
        ],
      ].map(([partner, mouDate, expiryDate, beneficiaries, domain, status]) => ({
        beneficiaries,
        domain,
        expiryDate,
        mouDate,
        partner,
        status: partnershipStatus(status),
      })),
      reviewStatus: 'unreviewed',
      sourceReferences: [source],
    },
    draft: false,
    overrideAccess: true,
  })
  payload.logger.info('Published facilities page')
}
