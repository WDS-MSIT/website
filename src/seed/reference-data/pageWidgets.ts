import type { Page, RichTextBlock } from '@/payload-types'

type ReferencePresentation = NonNullable<Page['referencePresentation']>

export const teamPageSeed = {
  slug: 'team',
  legacyPath: '/team',
  title: 'Meet The Team',
  summary:
    'Discover the core development team and faculty coordinators who built the Maharaja Surajmal Institute of Technology website.',
  subtitle:
    'The talented engineers, faculty mentors, and coordinators behind the MSIT digital experience. Click on any member to explore their contributions, roles, and socials.',
  seoDescription:
    'Discover the core development team and faculty coordinators who built the Maharaja Surajmal Institute of Technology website.',
  category: 'About MSIT',
  legacyHeroImageUrl: '/campus-hero.webp',
  heroImageAlt: 'MSIT Core Development Team and Academic Staff',
  teamMembers: [
    {
      memberKey: 'vikrant-shokeen',
      name: 'Dr. Vikrant Shokeen',
      role: 'Assistant Professor & Advisory Lead',
      department: 'Computer Science & Engineering',
      section: 'teacher' as const,
      img: '/faculty/vikrant-shokeen.webp',
      bio: 'Dr. Vikrant Shokeen is an Assistant Professor in the CSE Department at MSIT. He holds a Ph.D. and specializes in Machine Learning and Image Processing, with significant research in medical imaging for lung cancer detection. Mentors the development team on core architectural guidelines, system scalability, and software best practices.',
      email: 'vikrantshokeen@msit.in',
      linkedin: 'https://in.linkedin.com/in/vikrant-shokeen-61870123',
      qualifications: 'Ph.D., M.Tech., B.Tech.',
      experience: '4+ Years',
      contributions: [
        { label: 'Supervised Core Software Engineering standards' },
        { label: 'Guided security architecture planning' },
        { label: 'Coordinated college administration communications' },
      ],
    },
    {
      memberKey: 'rinky-dwivedi',
      name: 'Dr. Rinky Dwivedi',
      role: 'Professor, HOD & Content Coordinator',
      department: 'Computer Science & Engineering',
      section: 'teacher' as const,
      img: '/faculty/rinky-dwivedi.webp',
      bio: 'Dr. Rinky Dwivedi is a Professor and the Head of Department (CSE) at MSIT. She holds a Ph.D. from DTU specializing in Agile Method Engineering. With over 19 years of teaching and research experience, her work focuses on Software Engineering and Soft Computing. Oversees the design metrics, content validation, accessibility standard compliance, and structural flow of the portal.',
      email: 'rinkydwivedi@msit.in',
      linkedin: 'https://in.linkedin.com/in/dr-rinky-dwivedi-0843615',
      qualifications: 'Ph.D. (DTU), M.E. (DCE), B.Tech.',
      experience: '19+ Years',
      contributions: [
        { label: 'Led Web Accessibility compliance validation' },
        { label: 'Supervised informational layout structural design' },
        { label: 'Managed content verification guidelines' },
      ],
    },
    {
      memberKey: 'jayant-olhyan',
      name: 'Jayant Olhyan',
      role: 'Lead Full-Stack Developer & UI Architect',
      department: '2st Year, CSE',
      section: 'student' as const,
      img: '/team/jayant-olhyan.webp',
      bio: 'Passionate software engineer specializing in modern React frameworks, interactive motions, and responsive design systems. Responsible for frontend development and design alignment.',
      email: 'jayantolhyan@gmail.com',
      linkedin: 'https://www.linkedin.com/in/jayant-olhyan/',
      github: 'https://github.com/JayantOlhyan',
      qualifications: 'B.Tech CSE (Batch of 2029)',
      experience: '1st Year Student',
      contributions: [
        { label: 'Designed and built entire React UI system' },
        { label: 'Implemented dynamic custom transitions and animations' },
        { label: 'Optimized production compilation benchmarks' },
      ],
    },
    {
      memberKey: 'pawan-singh',
      name: 'Pawan Singh',
      role: 'Vice President & Head of Quality Assurance Department',
      department: '2nd Year, IT',
      section: 'student' as const,
      img: '/team/pawan-singh.webp',
      bio: 'Vice President and Head of Quality Assurance Department. Responsible for quality assurance frameworks, performance optimization, structural testing, and cross-departmental coordination.',
      email: 'pawansinghmahori@gmail.com',
      portfolio: 'https://pawan-singh-portfolio.example.com',
      linkedin: 'https://www.linkedin.com/in/pawansinghmahori/',
      github: 'https://github.com/PawanSinghMahori',
      qualifications: 'B.Tech IT - 1 (Batch of 2029)',
      experience: 'Vice President & QA Head',
      contributions: [
        { label: 'Heads Quality Assurance & Testing Department' },
        { label: 'Audits accessibility compliance and user experience standards' },
        { label: 'Oversees quality metrics and cross-functional project deliverables' },
      ],
    },
    {
      memberKey: 'abhay-mishra',
      name: 'Abhay Mishra',
      role: 'Student Designer & Social Media Lead',
      department: '2nd Year, ECE',
      section: 'student' as const,
      img: '/team/abhay-mishra.webp',
      bio: 'Student designer focused on UI/UX layout design and social media management. Creates visual assets, refines user experience flows, and manages online outreach.',
      email: 'bravemishra2007@gmail.com',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
      qualifications: 'B.Tech ECE (Batch of 2028)',
      experience: '2nd Year Student',
      contributions: [
        { label: 'Designed UI/UX layouts and visual branding assets' },
        { label: 'Managed social media campaigns and public outreach' },
        { label: 'Collaborated on web interface aesthetics and user flows' },
      ],
    },
  ],
}

export const brochureDataSeed: NonNullable<ReferencePresentation['brochureData']> = {
  session: '2026–27',
  cetCodeNote: 'GGSIPU CET Code 150 | JEE Main Paper 1 Centralized Counseling',
  portalUrl: 'https://ipu.admissions.nic.in',
  advisoryNote:
    'Opening and closing CRL ranks are representative centralized counseling reference ranges for general category admissions across Delhi Region (85%) and Outside Delhi Region (15%).',
  latestTitle: 'MSIT Official Information Bulletin 2026–27',
  latestSummary:
    'Comprehensive information on undergraduate B.Tech admissions, approved seat intake (CSE, IT, ECE, EEE across 1st & 2nd shifts), JEE Main cut-off ranks, fee structure breakdown, placement records, and campus infrastructure.',
  latestPdfUrl: 'https://www.msit.in/media/2024/07/18/msit-information-bulletin-2024-25.pdf',
  features: [
    {
      title: 'Complete Intake & Shift Matrix',
      anchor: '#cutoff-ranks',
      isInternal: true,
    },
    {
      title: 'JEE Main Cut-Off Ranks',
      anchor: '#cutoff-ranks',
      badge: 'View Table',
      isInternal: true,
    },
    {
      title: 'Detailed Fee Breakdown (2026–27)',
      anchor: '/students/online-fee',
      isInternal: false,
    },
    {
      title: 'Campus Placement Statistics',
      anchor: '/placements',
      isInternal: false,
    },
  ],
  cutoffData: [
    {
      branch: 'Computer Science & Engineering (Shift 1)',
      code: 'CSE-1',
      shift: '1st Shift (Morning)',
      intake: '180 + 60',
      delhiOpening: '28,450',
      delhiClosing: '58,920',
      outsideOpening: '18,200',
      outsideClosing: '38,150',
      topRecruiter: 'Google / Microsoft',
    },
    {
      branch: 'Computer Science & Engineering (Shift 2)',
      code: 'CSE-2',
      shift: '2nd Shift (Evening)',
      intake: '60',
      delhiOpening: '59,100',
      delhiClosing: '78,400',
      outsideOpening: '38,500',
      outsideClosing: '49,600',
      topRecruiter: 'Amazon / Adobe',
    },
    {
      branch: 'Information Technology (Shift 1)',
      code: 'IT-1',
      shift: '1st Shift (Morning)',
      intake: '120',
      delhiOpening: '61,200',
      delhiClosing: '82,300',
      outsideOpening: '40,100',
      outsideClosing: '52,400',
      topRecruiter: 'Atlassian / Cisco',
    },
    {
      branch: 'Information Technology (Shift 2)',
      code: 'IT-2',
      shift: '2nd Shift (Evening)',
      intake: '60',
      delhiOpening: '83,000',
      delhiClosing: '96,800',
      outsideOpening: '52,800',
      outsideClosing: '63,200',
      topRecruiter: 'Oracle / Infosys',
    },
    {
      branch: 'Electronics & Communication Engineering (Shift 1)',
      code: 'ECE-1',
      shift: '1st Shift (Morning)',
      intake: '120',
      delhiOpening: '84,500',
      delhiClosing: '1,18,600',
      outsideOpening: '53,400',
      outsideClosing: '75,800',
      topRecruiter: 'Qualcomm / Texas Instruments',
    },
    {
      branch: 'Electronics & Communication Engineering (Shift 2)',
      code: 'ECE-2',
      shift: '2nd Shift (Evening)',
      intake: '60',
      delhiOpening: '1,19,000',
      delhiClosing: '1,48,200',
      outsideOpening: '76,200',
      outsideClosing: '91,500',
      topRecruiter: 'Samsung / Synopsys',
    },
    {
      branch: 'Electrical & Electronics Engineering',
      code: 'EEE',
      shift: '1st Shift (Morning)',
      intake: '60',
      delhiOpening: '1,24,000',
      delhiClosing: '1,94,500',
      outsideOpening: '78,900',
      outsideClosing: '1,19,400',
      topRecruiter: 'L&T / Schneider Electric',
    },
  ],
  olderBrochures: [
    {
      year: '2025 - 2026',
      label: 'Information Bulletin 2025–26',
      title: 'Academic Year 2025–2026 Prospectus',
      url: 'https://www.msit.in/media/uploads/2025/07/msit-information-bulletin-2025-26.pdf',
      description: 'Official admission brochure and course guidelines for the 2025-26 academic session.',
    },
    {
      year: '2024 - 2025',
      label: 'Information Bulletin 2024–25',
      title: 'Academic Year 2024–2025 Prospectus',
      url: 'https://www.msit.in/media/2024/07/18/msit-information-bulletin-2024-25.pdf',
      description: 'Official admission brochure and course guidelines for the 2024-25 academic session.',
    },
    {
      year: '2023 - 2024',
      label: 'Information Bulletin 2023–24',
      title: 'Academic Year 2023–2024 Prospectus',
      url: 'https://www.msit.in/media/uploads/2023/07/msit-information-bulletin-2023-24.pdf',
      description: 'Official prospectus detailing seat matrix, cutoffs, and guidelines for 2023-24.',
    },
    {
      year: '2022 - 2023',
      label: 'Information Bulletin 2022–23',
      title: 'Academic Year 2022–2023 Prospectus',
      url: 'https://www.msit.in/media/uploads/2022/07/msit-information-bulletin-2022-23.pdf',
      description: 'Official information booklet for admissions and academic regulations (2022-23).',
    },
    {
      year: '2021 - 2022',
      label: 'Information Bulletin 2021–22',
      title: 'Academic Year 2021–2022 Prospectus',
      url: 'https://www.msit.in/media/uploads/2021/07/msit-information-bulletin-2021-22.pdf',
      description: 'Official information bulletin and institutional overview for 2021-22.',
    },
    {
      year: '2020 - 2021',
      label: 'Information Bulletin 2020–21',
      title: 'Academic Year 2020–2021 Prospectus',
      url: 'https://www.msit.in/media/uploads/2020/07/msit-information-bulletin-2020-21.pdf',
      description: 'Archived admission bulletin and academic prospectus for 2020-21.',
    },
  ],
}

export const feePortalDataSeed: NonNullable<ReferencePresentation['fees']> = {
  portalUrl: 'https://octopod.co.in/student/admission/81a9421f2cfc48f2e5f5278efa47382b',
  noticePdfUrl:
    'https://www.msit.in/media/news/fee-submission-notice-for-the-academic-year-2026-27.pdf',
  sessionNote: 'As per GGSIPU & SFRC Notifications (AY 2026–27)',
  paymentNote:
    'Annual fees can be paid online via Net Banking, Debit/Credit Card, UPI through the Octopod link above, or via Demand Draft favoring "Maharaja Surajmal Institute of Technology" payable at New Delhi.',
  annualFees: [
    {
      yearLabel: 'Fresh Admission',
      heading: 'B.Tech 1st Year',
      amount: '₹1,67,000',
      lineItems: [
        { label: 'Academic Tuition Fee:', amount: '₹1,35,000' },
        { label: 'University Charges (GGSIPU):', amount: '₹20,000' },
        { label: 'Student Activity Fee:', amount: '₹2,000' },
        { label: 'Security Deposit (Refundable):', amount: '₹10,000' },
      ],
    },
    {
      yearLabel: 'Batch 2025–29',
      heading: 'B.Tech 2nd Year',
      amount: '₹1,59,560',
      lineItems: [
        { label: 'Program Tuition Fee:', amount: '₹1,35,960' },
        { label: 'University Charges:', amount: '₹20,000' },
        { label: 'Exam Fee & Charges:', amount: '₹3,000' },
        { label: 'Innovation & Insurance:', amount: '₹600' },
      ],
    },
    {
      yearLabel: 'Batch 2024–28',
      heading: 'B.Tech 3rd Year',
      amount: '₹1,65,100',
      lineItems: [
        { label: 'Program Tuition Fee:', amount: '₹1,39,500' },
        { label: 'University Charges:', amount: '₹20,000' },
        { label: 'Exam & Innovation Charges:', amount: '₹3,600' },
        { label: 'Placement Grooming Training:', amount: '₹2,000' },
      ],
    },
    {
      yearLabel: 'Batch 2023–27',
      heading: 'B.Tech 4th Year',
      amount: '₹1,53,000',
      lineItems: [
        { label: 'Program Tuition Fee:', amount: '₹1,32,900' },
        { label: 'University Charges:', amount: '₹20,000' },
        { label: 'Group Insurance & Charges:', amount: '₹100' },
      ],
    },
  ],
  refundIntro:
    "The Maharaja Surajmal Institute of Technology follows the official refund schedule aligned with the Guru Gobind Singh Indraprastha University (GGSIPU) and AICTE guidelines. Refund requests must be formally submitted via the Registrar's Office.",
  refundTiers: [
    {
      timing:
        'Withdrawal request received 15 days or more before the formally-notified last date of admission.',
      deduction: '100% Refund*',
    },
    {
      timing:
        'Withdrawal request received less than 15 days before the formally-notified last date of admission.',
      deduction: '90% Refund',
    },
    {
      timing:
        'Withdrawal request received 15 days or less after the formally-notified last date of admission.',
      deduction: '80% Refund',
    },
    {
      timing:
        'Withdrawal request received more than 15 days but less than 30 days after the formally-notified last date of admission.',
      deduction: '50% Refund',
    },
    {
      timing:
        'Withdrawal request received more than 30 days after the formally-notified last date of admission.',
      deduction: 'No Refund',
    },
  ],
  refundFootnote:
    '* 100% refund is subject to a deduction of an administrative processing charge of maximum ₹1,000. Refund percentages are calculated on the basis of the tuition and university fees component, excluding caution security deposits (which are fully refundable).',
  refundSteps: [
    {
      step: 'Collect the official Admission Withdrawal & Refund Form from the administrative Registrar Desk.',
    },
    {
      step: 'Attach the original Allotment Letter (issued by GGSIPU Counselling) and the original Fee Payment Receipt.',
    },
    {
      step: 'Submit a cancelled cheque or bank passbook copy for the bank account where the refunded amount should be credited.',
    },
    {
      step: 'Obtain a formal stamped acknowledgement slip from the Registrar desk upon submission. Refunds are typically processed and disbursed within 21 working days.',
    },
  ],
}

export const publicationsCatalogSeed: NonNullable<ReferencePresentation['catalog']> = {
  overview:
    'In accordance with MSIT academic policy, publications are produced on a strict annual cycle: the college produces 1 Magazine & 1 Newsletter every year, and each academic department produces 1 Newsletter & 1 Magazine every year.',
  policyNotes: [
    {
      iconName: 'Building2',
      title: 'College level · 2 a year',
      body: "1 Annual College Magazine (MSIT Editorial Board) + 1 Annual Institutional Newsletter (Director's Office).",
    },
    {
      iconName: 'GraduationCap',
      title: 'Departmental · 2 per department a year',
      body: 'Each department (CSE, IT, ECE, EEE, Applied Sciences) publishes 1 Annual Newsletter & 1 Annual Magazine every year.',
    },
  ],
  publications: [
    {
      slugId: 'college-magazine',
      title: 'MSIT Annual College Magazine',
      department: 'MSIT Editorial Board (College Level)',
      category: 'College Level',
      type: 'Magazine',
      description:
        'The flagship annual college magazine featuring institutional achievements, faculty publications, campus highlights, creative student writing, and year-in-review.',
      frequency: 'Annual (1 per Year)',
      url: 'https://www.msit.in/media/2024/07/18/msit-information-bulletin-2024-25.pdf',
      popularity: 99,
      addedDate: '2026-06-30',
      iconName: 'BookOpen',
    },
    {
      slugId: 'college-newsletter',
      title: 'MSIT Annual Institutional Newsletter',
      department: "MSIT Director's Office (College Level)",
      category: 'College Level',
      type: 'Newsletter',
      description:
        'The official yearly institutional newsletter documenting NAAC & NBA milestones, NIRF rankings, policy updates, and campus infrastructure developments.',
      frequency: 'Annual (1 per Year)',
      url: 'https://www.msit.in/media/2024/07/18/msit-information-bulletin-2024-25.pdf',
      popularity: 97,
      addedDate: '2026-07-01',
      iconName: 'Building2',
    },
    {
      slugId: 'cse-newsletter',
      title: 'CSE Department Annual Newsletter',
      department: 'Computer Science & Engineering Dept',
      category: 'Departmental',
      type: 'Newsletter',
      description:
        'Annual newsletter highlighting CSE research papers, hackathon winners, coding lab milestones, and departmental workshops.',
      frequency: 'Annual (1 per Year)',
      url: 'https://www.msit.in/media/2024/07/18/msit-information-bulletin-2024-25.pdf',
      popularity: 94,
      addedDate: '2026-07-15',
      iconName: 'Cpu',
    },
    {
      slugId: 'cse-magazine',
      title: 'TechBytes — CSE Annual Magazine',
      department: 'Computer Science & Engineering Dept',
      category: 'Departmental',
      type: 'Magazine',
      description:
        'Annual technical magazine featuring student software innovations, AI/ML research articles, algorithms breakdown, and alumni interviews.',
      frequency: 'Annual (1 per Year)',
      url: 'https://www.msit.in/media/2024/07/18/msit-information-bulletin-2024-25.pdf',
      popularity: 93,
      addedDate: '2026-07-20',
      iconName: 'BookOpen',
    },
    {
      slugId: 'it-newsletter',
      title: 'IT Department Annual Newsletter',
      department: 'Information Technology Dept',
      category: 'Departmental',
      type: 'Newsletter',
      description:
        'Yearly summary of IT department placements, open-source contributions, faculty achievements, and industry collaboration events.',
      frequency: 'Annual (1 per Year)',
      url: 'https://www.msit.in/media/2024/07/18/msit-information-bulletin-2024-25.pdf',
      popularity: 92,
      addedDate: '2026-07-12',
      iconName: 'Globe',
    },
    {
      slugId: 'it-magazine',
      title: 'BitStream — IT Annual Magazine',
      department: 'Information Technology Dept',
      category: 'Departmental',
      type: 'Magazine',
      description:
        'Annual magazine focusing on cloud computing, cybersecurity, web technology trends, and student project portfolios.',
      frequency: 'Annual (1 per Year)',
      url: 'https://www.msit.in/media/2024/07/18/msit-information-bulletin-2024-25.pdf',
      popularity: 91,
      addedDate: '2026-07-18',
      iconName: 'BookOpen',
    },
    {
      slugId: 'ece-newsletter',
      title: 'ECE Department Annual Newsletter',
      department: 'Electronics & Communication Dept',
      category: 'Departmental',
      type: 'Newsletter',
      description:
        'Annual newsletter detailing VLSI lab developments, robotics workshops, semiconductor research, and ECE faculty seminars.',
      frequency: 'Annual (1 per Year)',
      url: 'https://www.msit.in/media/2024/07/18/msit-information-bulletin-2024-25.pdf',
      popularity: 88,
      addedDate: '2026-07-10',
      iconName: 'Radio',
    },
    {
      slugId: 'ece-magazine',
      title: 'CircuitPulse — ECE Annual Magazine',
      department: 'Electronics & Communication Dept',
      category: 'Departmental',
      type: 'Magazine',
      description:
        'Annual technical magazine highlighting embedded systems, IoT innovations, circuit design papers, and student hardware projects.',
      frequency: 'Annual (1 per Year)',
      url: 'https://www.msit.in/media/2024/07/18/msit-information-bulletin-2024-25.pdf',
      popularity: 87,
      addedDate: '2026-07-22',
      iconName: 'BookOpen',
    },
    {
      slugId: 'eee-newsletter',
      title: 'EEE Department Annual Newsletter',
      department: 'Electrical & Electronics Dept',
      category: 'Departmental',
      type: 'Newsletter',
      description:
        'Yearly newsletter covering renewable energy lab projects, power systems research, smart grid technology, and student achievements.',
      frequency: 'Annual (1 per Year)',
      url: 'https://www.msit.in/media/2024/07/18/msit-information-bulletin-2024-25.pdf',
      popularity: 85,
      addedDate: '2026-07-08',
      iconName: 'Sparkles',
    },
    {
      slugId: 'eee-magazine',
      title: 'Electra — EEE Annual Magazine',
      department: 'Electrical & Electronics Dept',
      category: 'Departmental',
      type: 'Magazine',
      description:
        'Annual departmental magazine featuring articles on electric vehicles, automation, green energy, and electrical engineering breakthroughs.',
      frequency: 'Annual (1 per Year)',
      url: 'https://www.msit.in/media/2024/07/18/msit-information-bulletin-2024-25.pdf',
      popularity: 84,
      addedDate: '2026-07-25',
      iconName: 'BookOpen',
    },
    {
      slugId: 'as-newsletter',
      title: 'Applied Sciences Annual Newsletter',
      department: 'Applied Sciences Department (1st Year)',
      category: 'Departmental',
      type: 'Newsletter',
      description:
        'Annual newsletter for 1st-year B.Tech students covering foundation labs, induction programs, physics & chemistry research, and math seminars.',
      frequency: 'Annual (1 per Year)',
      url: 'https://www.msit.in/media/2024/07/18/msit-information-bulletin-2024-25.pdf',
      popularity: 86,
      addedDate: '2026-07-05',
      iconName: 'FileText',
    },
    {
      slugId: 'as-magazine',
      title: 'Genesis — Applied Sciences Annual Magazine',
      department: 'Applied Sciences Department (1st Year)',
      category: 'Departmental',
      type: 'Magazine',
      description:
        'Annual magazine showcasing fresh 1st-year student talent, scientific essays, environmental projects, and academic orientation highlights.',
      frequency: 'Annual (1 per Year)',
      url: 'https://www.msit.in/media/2024/07/18/msit-information-bulletin-2024-25.pdf',
      popularity: 85,
      addedDate: '2026-07-28',
      iconName: 'BookOpen',
    },
  ],
  previousIssues: [
    {
      title: 'MSIT Annual College Magazine 2025',
      volume: 'Vol. 4 (2025–26)',
      url: 'https://www.msit.in/media/2024/07/18/msit-information-bulletin-2024-25.pdf',
    },
    {
      title: 'MSIT Annual Institutional Newsletter 2025',
      volume: 'Vol. 4 (2025–26)',
      url: 'https://www.msit.in/media/2024/07/18/msit-information-bulletin-2024-25.pdf',
    },
    {
      title: 'MSIT Annual College Magazine 2024',
      volume: 'Vol. 3 (2024–25)',
      url: 'https://www.msit.in/media/2024/07/18/msit-information-bulletin-2024-25.pdf',
    },
    {
      title: 'MSIT Annual College Magazine 2023',
      volume: 'Vol. 2 (2023–24)',
      url: 'https://www.msit.in/media/2024/07/18/msit-information-bulletin-2024-25.pdf',
    },
  ],
}

type TermsEntry = ['h2' | 'p', string] | ['ul', string[]]

const termsSections: TermsEntry[][] = [
  [
    ['h2', '1. Acceptance of Terms'],
    [
      'p',
      'By accessing and using the Maharaja Surajmal Institute of Technology (MSIT) website, you agree to comply with and be bound by these Terms of Use. If you do not agree to these terms, please refrain from using our digital services. These terms apply to all students, faculty, staff, and visitors.',
    ],
  ],
  [
    ['h2', '2. Intellectual Property'],
    [
      'p',
      'All content on this website, including but not limited to the logo, academic materials, research papers, images, and brand identifiers, is the exclusive property of MSIT and Maharaja Surajmal Memorial Society. No part of the website may be reproduced, distributed, or transmitted in any form without prior written permission.',
    ],
  ],
  [
    ['h2', '3. Code of Conduct'],
    [
      'p',
      'When using our student portal or any interactive digital services, users are expected to maintain professional academic decorum. Prohibited activities include:',
    ],
    [
      'ul',
      [
        'Attempting to circumvent website security or server protocols.',
        'Misrepresentation of academic records or personal identity.',
        'Spamming or spreading malicious software on the campus network.',
        'Engaging in any activity that violates UGC or GGSIPU guidelines.',
      ],
    ],
  ],
  [
    ['h2', '4. Disclaimers & Limitations'],
    [
      'p',
      'While MSIT strives to provide accurate and updated information regarding admissions, placements, and academic results, the Institute makes no warranties regarding the absolute accuracy of the data. Official university circulars from GGSIPU take precedence in case of any discrepancy. MSIT shall not be liable for any indirect or consequential damages resulting from website downtime or external links.',
    ],
  ],
  [
    ['h2', '5. Governing Law'],
    [
      'p',
      'These Terms of Use are governed by the laws of India and are subject to the exclusive jurisdiction of the courts in New Delhi.',
    ],
  ],
]

const textNode = (value: string) => ({
  type: 'text',
  version: 1,
  detail: 0,
  format: 0,
  mode: 'normal',
  style: '',
  text: value,
})

export const termsContent: RichTextBlock[] = termsSections.map((section) => ({
  blockType: 'rich-text',
  body: {
    root: {
      type: 'root',
      version: 1,
      direction: 'ltr',
      format: '',
      indent: 0,
      children: section.map((entry) => {
        const base = { version: 1, direction: 'ltr', format: '', indent: 0 }
        if (entry[0] === 'ul') {
          return {
            ...base,
            type: 'list',
            listType: 'bullet',
            tag: 'ul',
            start: 1,
            children: entry[1].map((item, index) => ({
              ...base,
              type: 'listitem',
              value: index + 1,
              children: [textNode(item)],
            })),
          }
        }
        return entry[0] === 'p'
          ? { ...base, type: 'paragraph', children: [textNode(entry[1])] }
          : { ...base, type: 'heading', tag: entry[0], children: [textNode(entry[1])] }
      }),
    },
  },
}))
