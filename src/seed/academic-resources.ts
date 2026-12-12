import type { Page } from '@/payload-types'

type AcademicResourceSeed = Pick<
  NonNullable<Page['referencePresentation']>,
  'subtitle' | 'content' | 'bulletPoints' | 'legacyHeroImageUrl' | 'heroImageAlt'
> & { source: string }

export const academicResourceSeeds: Record<string, AcademicResourceSeed> = {
  'academics/academic-calendar': {
    source: '../msit-website-reference/pages/AcademicCalendar.tsx',
    subtitle:
      'Stay up to date with the semester schedules, examination dates, and important academic events at Maharaja Surajmal Institute of Technology.',
    content: [
      {
        blockType: 'document-list',
        heading: 'Current semester',
        legacyDocuments: [
          {
            label: 'August 2026 – December 2026',
            url: 'https://www.msit.in/media/uploads/2026/08/academic-calendar-aug-dec-2026.pdf',
          },
        ],
      },
      {
        blockType: 'document-list',
        heading: 'Previous calendars',
        legacyDocuments: [
          {
            label: 'January 2026 – June 2026',
            url: 'https://www.msit.in/media/uploads/2026/01/23/academic-calendar-jan-june-2026.pdf',
          },
          {
            label: 'August 2025 – December 2025',
            url: 'https://www.msit.in/media/uploads/2026/01/23/acd-cal-aug-dec-2025.pdf',
          },
          {
            label: 'January 2025 – June 2025',
            url: 'https://www.msit.in/media/2025/02/23/academic-calendar-msit-jan-june-2025.pdf',
          },
          {
            label: 'August 2024 – December 2024',
            url: 'https://www.msit.in/media/2024/09/13/academic-calender-aug-dec-2024.pdf',
          },
          {
            label: 'January 2024 – June 2024',
            url: 'https://www.msit.in/media/2024/02/26/academic-calender-2024.pdf',
          },
          {
            label: 'August 2023 – December 2023',
            url: 'https://www.msit.in/media/2024/09/13/academic-calender-aug-dec-2023.pdf',
          },
          {
            label: 'September 2022 – July 2023',
            url: 'https://www.msit.in/media/2024/02/26/academic-calendar-september-2022-july-2023.pdf',
          },
        ],
      },
    ],
  },
  'academics/syllabus': {
    source: '../msit-website-reference/pages/Syllabus.tsx',
    subtitle:
      'Access detailed, up-to-date syllabi for all engineering branches at MSIT as prescribed by GGSIP University.',
    content: [
      {
        blockType: 'document-list',
        heading: 'Foundation',
        legacyDocuments: [
          {
            label: 'First Year (Common to all streams)',
            url: 'https://www.msit.in/media/syllabus/first-year-common-to-all-streams.pdf',
          },
          {
            label: 'First Year Syllabus (w.e.f 2021)',
            url: 'https://www.msit.in/media/syllabus/first-year-syllabus-wef-2021.pdf',
          },
        ],
      },
      {
        blockType: 'document-list',
        heading: 'Departmental',
        legacyDocuments: [
          {
            label: 'Computer Science & Engineering',
            url: 'https://www.msit.in/media/syllabus/computer-science-engineering_IKgCTCO.pdf',
          },
          {
            label: 'Information Technology',
            url: 'https://www.msit.in/media/syllabus/information-technology.pdf',
          },
          {
            label: 'Electronics & Communication Engineering',
            url: 'https://www.msit.in/media/syllabus/electronics-communication-engineering_yd43pKx.pdf',
          },
          {
            label: 'Electrical & Electronics Engineering',
            url: 'https://www.msit.in/media/syllabus/electrical-electronics-engineering.pdf',
          },
        ],
      },
      {
        blockType: 'document-list',
        heading: 'General',
        legacyDocuments: [
          {
            label: 'Syllabus (w.e.f 2021)',
            url: 'https://www.msit.in/media/syllabus/syllabus-wef-2021.pdf',
          },
          {
            label: 'B.Tech Complete Scheme',
            url: 'https://www.msit.in/media/syllabus/btech-complete-scheme_5DxArTo.pdf',
          },
        ],
      },
    ],
  },
  'academics/timetable': {
    source: '../msit-website-reference/pages/TimeTable.tsx',
    subtitle:
      'View and download the latest department-wise class and laboratory schedules for the current academic semester at MSIT.',
    legacyHeroImageUrl: '/campus/students-coding-lab.jpg',
    heroImageAlt: 'MSIT students working on laptops in a campus lab',
    bulletPoints: [
      {
        label: 'First Year (All Branches)',
        detail: 'Foundational academic schedule for freshers.',
        url: 'https://www.msit.in/media/timetable/1st-yr-all-branches_7qgwxMa.pdf',
        actionText: 'View PDF',
      },
      {
        label: '2nd, 3rd & 4th Year (All Branches)',
        detail: 'Core departmental schedules (CSE, IT, ECE, EEE).',
        url: 'https://www.msit.in/media/timetable/2nd3rd4th-yr-all-branches_nZtdWCc.pdf',
        actionText: 'View PDF',
      },
    ],
  },
}
