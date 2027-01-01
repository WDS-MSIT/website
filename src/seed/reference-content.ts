import type { Payload } from 'payload'

import { placementData } from '@/seed/reference-data/pages/placementData'
import { societiesData } from '@/seed/reference-data/societiesData'

const events = {
  festivals: [
    {
      date: 'Oct 24–26, 2026',
      description:
        "MSIT's premier national tech symposium for engineering, programming and technology innovation.",
      items: ['National Coding Contest', 'HackMSIT 1.0 Hackathon', 'ICAIA 2026 IEEE Conference'],
      kind: 'Annual technical festival',
      place: 'MSIT campus labs and seminar halls',
      registrationNote: 'Registration opens Oct 1st',
      title: 'Avensis 2026',
    },
    {
      date: 'November 12–14, 2026',
      description: "MSIT's cultural festival featuring music, theatre, fashion and performance.",
      items: ['Battle of Bands', 'Glamour Walk', 'Nukkad Natak'],
      kind: 'Annual cultural festival',
      place: 'Campus main grounds',
      title: 'Genesis 2026',
    },
    {
      date: 'Oct 08–10, 2026',
      description: 'Annual track, field and team-sports league.',
      kind: 'Annual athletic meet',
      place: 'Sports complex and courts',
      registrationFields: ['Full name', 'Enrollment number', 'Email address', 'Sport'],
      sports: ['Track and Field', 'Basketball', 'Volleyball', 'Football', 'Badminton'],
      title: 'Annual Sports Meet',
    },
  ],
}

export const seedReferenceContent = async (payload: Payload): Promise<void> => {
  await payload.updateGlobal({
    slug: 'reference-content',
    data: {
      _status: 'published',
      eventsPage: {
        eyebrow: 'Campus life',
        heading: 'Events and festivals',
        introduction:
          'Explore institute events alongside the annual technical, cultural and athletic festivals represented in the reference experience.',
        festivals: [
          {
            date: 'Oct 24–26, 2026',
            description:
              "MSIT's premier national tech symposium bringing together engineering, programming and technology innovation.",
            items: [
              {
                title: 'National Coding Contest',
                description: 'Algorithmic problem solving in C++, Java and Python.',
              },
              {
                title: 'HackMSIT 1.0 Hackathon',
                description: 'A 24-hour software-prototyping hackathon.',
              },
              {
                title: 'ICAIA 2026 IEEE Conference',
                description:
                  'MSIT hosts the 4th International Conference on Artificial Intelligence and Applications on 19–20 November 2026.',
                externalUrl: 'https://icaia-msit.in/',
              },
            ],
            kind: 'Annual technical festival',
            place: 'MSIT campus labs and seminar halls',
            registrationNote: 'Registration opens Oct 1st',
            title: 'Avensis 2026',
          },
          {
            date: 'November 12–14, 2026',
            description:
              "MSIT's cultural festival featuring music, theatre, fashion and performance.",
            items: [
              {
                title: 'Battle of Bands',
                tag: 'Music',
                description:
                  'Rock bands from campuses across the country compete on the main stage.',
              },
              {
                title: 'Glamour Walk',
                tag: 'Fashion',
                description: 'A fashion event featuring curated themes, styling and choreography.',
              },
              {
                title: 'Nukkad Natak',
                tag: 'Theatre',
                description: 'Street plays presenting social messages and cultural commentary.',
              },
            ],
            kind: 'Annual cultural festival',
            place: 'Campus main grounds',
            title: 'Genesis 2026',
          },
          {
            date: 'Oct 08–10, 2026',
            description: 'Annual track, field and team-sports league.',
            items: [
              { title: 'Track and Field' },
              { title: 'Basketball' },
              { title: 'Volleyball' },
              { title: 'Football' },
              { title: 'Badminton' },
            ],
            kind: 'Annual athletic meet',
            place: 'Sports complex and courts',
            registrationEnabled: true,
            form: [
              { inputType: 'text', label: 'Full name' },
              {
                inputType: 'text',
                label: 'Enrollment number',
                validationNote: 'Exactly 11 digits',
              },
              { inputType: 'email', label: 'Email address' },
              {
                inputType: 'select',
                label: 'Sport',
                choices: [
                  'Track and Field (100m/200m/400m)',
                  'Basketball',
                  'Volleyball',
                  'Football',
                  'Badminton',
                ].map((label) => ({ label })),
              },
            ],
            title: 'Annual Sports Meet',
          },
        ],
      },
      placementsPage: {
        eyebrow: 'Training and placement',
        heading: 'Stellar placement records and success',
        introduction:
          'Maharaja Surajmal Institute of Technology (MSIT) has a legacy of producing industry-ready engineers. Explore our decade-long track record of stellar placements.',
        legacyHeroImageUrl: '/campus/conference-room.jpg',
        trainingIntroduction:
          'The Training & Placement cell structures intensive bootcamps and assessment modules to transform students into corporate-ready professionals:',
        committeeIntroduction:
          'Placement Committee MSIT has been formed with a strong emphasis and aim to achieve the target of 100% placements of all the interested and eligible students. The Committee facilitates the students and coordinates during campus drives.',
        recordsIntroduction:
          'Transparency is our core value. View our detailed, year-wise historical placement data containing company lists, packages, and student achievements.',
        metrics: [
          { label: 'Placement rate', note: 'For eligible stream students', value: '95%+' },
          { label: 'Recruiters', note: 'Product & services companies', value: '250+' },
          { label: 'Highest package', note: 'National and global placements', value: '₹1.2 Cr' },
          {
            label: 'Average package',
            note: 'Consistent upward salary trends',
            value: '₹7–8.5 LPA',
          },
        ],
        recruiters: [
          ['Google', 'Product', '/logos/recruiters/google.svg'],
          ['Microsoft', 'Product', '/logos/recruiters/microsoft.svg'],
          ['Amazon', 'Product', '/logos/recruiters/amazon.svg'],
          ['Adobe', 'Product', '/logos/recruiters/adobe.svg'],
          ['Samsung R&D', 'Product', '/logos/recruiters/samsung.svg'],
          ['Postman', 'Product', '/logos/recruiters/postman.svg'],
          ['ZS Associates', 'Consulting', '/logos/recruiters/zs.svg'],
          ['ION Trading', 'Fintech', '/logos/recruiters/ion.png'],
          ['Josh Technologies', 'Product', '/logos/recruiters/josh-technology-group.png'],
          ['TCS', 'Services', '/logos/recruiters/tcs.svg'],
          ['Infosys', 'Services', '/logos/recruiters/infosys.svg'],
          ['Wipro', 'Services', '/logos/recruiters/wipro.svg'],
          ['Accenture', 'Services', '/logos/recruiters/accenture.svg'],
          ['Cognizant', 'Services', '/logos/recruiters/cognizant.svg'],
          ['IBM', 'Services', '/logos/recruiters/ibm.svg'],
        ].map(([name, category, legacyLogoUrl]) => ({ category, legacyLogoUrl, name })),
        trainingPrograms: [
          {
            title: 'Aptitude & Evaluation',
            description:
              'Regular diagnostics through leading assessment portals including AMCAT, CoCubes, and FNAT to evaluate quantitative and logical reasoning skills.',
          },
          {
            title: 'Coding Drills & Hackathons',
            description:
              'Continuous programming contests, competitive coding workshops, and hackathons to prepare students for technical interviews.',
          },
          {
            title: 'Technology Workshops',
            description:
              'Expert-led bootcamps focusing on trending domains such as Python programming, Machine Learning, Cloud Computing, and Web Technologies.',
          },
          {
            title: 'Mock Interviews & GDs',
            description:
              'Simulated face-to-face technical rounds, HR interview coaching, and structured Group Discussions to build confidence.',
          },
        ],
        policies: [
          {
            title: 'Academic Bottomline',
            description:
              'Students are advised to maintain a consistent score of 60% and above throughout their professional streams to qualify for prime product and consulting placement drives.',
          },
          {
            title: 'Support for Unplaced Students',
            description:
              'The T&P Cell provides dedicated coaching and prioritized session scheduling for students who are yet to secure placements during the starting phase of recruitment drives.',
          },
          {
            title: 'Industry Institution Interaction',
            description:
              'To maintain alignment with market expectations, students undergo compulsory industrial training, minor/major research projects, and attend corporate webinar series.',
          },
        ],
        committeeMembers: [
          {
            group: 'leadership',
            name: 'Harish Singh Rawat',
            role: 'Director – Training and Placement',
            unit: 'Overall head',
          },
          {
            group: 'leadership',
            name: 'Mandeep Singh',
            role: 'Director – Placements',
            unit: 'Corporate relations',
          },
          { group: 'convener', name: 'Meena Rao', role: 'Convener', unit: 'ECE' },
          { group: 'convener', name: 'Kavita Sheoran', role: 'Co-convener', unit: 'CSE' },
          { group: 'convener', name: 'Parveen Kumar', role: 'Co-convener', unit: 'IT' },
        ],
        facultyCoordinators: [
          ['Parul Chaudhary', 'CSE-1'],
          ['Shaily Malik', 'CSE-2'],
          ['Pooja Kherwa', 'CSE-3'],
          ['Ms. Gunjan', 'CSE-E'],
          ['Sonika Malik', 'IT-1'],
          ['Meena Siwach', 'IT-2'],
          ['Minakshi Tomer', 'IT-E'],
          ['Sakshi Rajput', 'ECE-1'],
          ['Himani', 'ECE-2'],
          ['Ms. Sumanlata', 'ECE-E'],
          ['Rakhi Kamra', 'EEE'],
          ['Sachit Rathee', 'EEE'],
        ].map(([name, branch]) => ({ branch, name })),
        contact: {
          description: 'The Training and Placement cell bridges academia and industry.',
          email: 'placements@msit.in',
          heading: 'Training and Placement Cell',
          phone: '011-65215944',
        },
      },
      societiesPage: {
        eyebrow: 'Campus life',
        heading: 'Student societies',
        introduction:
          'Explore technical, academic, cultural, service and innovation communities represented in the reference experience.',
        metrics: [
          { label: 'National community', value: '50,000+' },
          { label: 'Campus membership', value: '1,500+' },
          { label: 'NDLI enrolment', value: '4,000+' },
          { label: 'Volunteer communities', value: '1,000+' },
        ],
      },
      events,
      placements: placementData.placements,
      reviewStatus: 'unreviewed',
      societies: societiesData,
      sourceReferences: [
        {
          label: 'Placement prototype',
          snapshotFile:
            '../msit-website-reference/pages/Placements.tsx and ../msit-website-reference/data/pages/placementData.ts',
          url: 'https://github.com/WDS-MSIT/MSIT-',
        },
        {
          label: 'Events prototype',
          snapshotFile: '../msit-website-reference/components/EventsPortal.tsx',
          url: 'https://github.com/WDS-MSIT/MSIT-',
        },
        {
          label: 'Societies prototype',
          snapshotFile: '../msit-website-reference/data/societiesData.ts',
          url: 'https://github.com/WDS-MSIT/MSIT-',
        },
      ],
    },
    draft: false,
    overrideAccess: true,
  })
  payload.logger.info('Seeded reference content backlog')
}
