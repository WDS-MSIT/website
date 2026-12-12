import { alumniSectionSeed, campusGallerySeed } from './homepage-reference'
import { load } from 'cheerio'
import { readFile } from 'fs/promises'
import path from 'path'
import type { Payload } from 'payload'

import { findCanonicalPath } from '@/seed/site-settings'

type HomepageSeed = {
  alumniSection: typeof alumniSectionSeed
  advantageSection: {
    body: string
    annotation: string
    cardActionLabel: string
    eyebrow: string
    features: Array<{
      description: string
      icon: 'globe' | 'idea' | 'target'
      title: string
    }>
    heading: string
    watermark: string
  }
  campusTour: {
    cta: {
      body: string
      eyebrow: string
      heading: string
      primary: {
        destinationType: 'internal-path'
        internalPath: string
        label: string
        openInNewTab: false
      }
      secondary: {
        destinationType: 'internal-path'
        internalPath: string
        label: string
        openInNewTab: false
      }
    }
    eyebrow: string
    gallery: {
      caption: string
      category: string
      description: string
      destinationType: 'none'
      legacyImageUrl: string
      openInNewTab: false
    }[]
    heading?: string
    introduction: string
    videoUrl?: string
  }
  heading: string
  heroImageAlt: string
  legacyHeroImageUrl?: string
  heroSlides: {
    caption: string
    destinationType: 'internal-path'
    internalPath: string
    legacyImageUrl: string
    openInNewTab: false
    sourceLabel: string
  }[]
  placementsSection: {
    eyebrow: string
    heading: string
    introduction: string
    itemLimit: number
    selectionMode: 'latest'
    viewAllLink: {
      destinationType: 'internal-path'
      internalPath: string
      label: string
      openInNewTab: false
    }
  }
  programmesSection: {
    eyebrow: string
    foundationLink: {
      destinationType: 'internal-path'
      internalPath: string
      label: string
      openInNewTab: false
    }
    heading: string
    intakeSummary: string
    introduction: string
    selectionMode: 'manual'
  }
  programmeOrder: string[]
  sourceReferences: Array<{ label: string; snapshotFile: string; url: string }>
  sourceSnapshotFile: string
  sourceUrl: string
  updatesHeading: string
  updatesIntroduction: string
  updateSections: {
    heading: string
    itemLimit: number
    selectionMode: 'latest'
    updateType: 'achievement' | 'news' | 'notice'
    viewAllPath?: string
  }[]
}

const pagesDirectory = path.resolve(process.cwd(), 'docs/references/snapshot/pages')

const normalizeText = (value: string): string =>
  value
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const absoluteLegacyUrl = (url: string): string => new URL(url, 'https://msit.in').href

const updateTypeForHeading = (heading: string): 'achievement' | 'news' | 'notice' | undefined => {
  if (/news/i.test(heading)) return 'news'
  if (/notice/i.test(heading)) return 'notice'
  if (/achievement/i.test(heading)) return 'achievement'
  return undefined
}

export const readHomepageSeed = async (): Promise<HomepageSeed> => {
  const html = await readFile(path.join(pagesDirectory, 'index.html'), 'utf8')
  const $ = load(html)
  const centralContent = $('.centralcontent').first()
  const updateSections: HomepageSeed['updateSections'] = []
  const campusImages = $('#galleryCarousel .carousel-inner .item img[src]')
    .toArray()
    .map((image) => absoluteLegacyUrl($(image).attr('src') || ''))

  $('.container > .row > .col-md-2:last-child .panel').each((_index, panel) => {
    const heading = normalizeText($(panel).find('.panel-heading').first().text())
    const updateType = updateTypeForHeading(heading)

    if (!heading || !updateType) return

    const itemCount = $(panel).find('.als-item, .panel-body > ul > li').length
    const viewAllPath = $(panel).find('#viewall a[href]').first().attr('href')
    updateSections.push({
      heading,
      itemLimit: itemCount || 5,
      selectionMode: 'latest',
      updateType,
      viewAllPath: viewAllPath ? findCanonicalPath(viewAllPath) : undefined,
    })
  })

  return {
    alumniSection: alumniSectionSeed,
    advantageSection: {
      annotation: 'More Than Engineering',
      body: "MSIT stands at the intersection of rigorous academic theory and practical, industry-driven application. We don't just teach engineering; we cultivate the mindset required to solve the complex challenges of tomorrow.",
      cardActionLabel: 'Explore our campus',
      eyebrow: 'The MSIT advantage',
      features: [
        {
          description: 'Syllabus constantly updated in collaboration with tech giants.',
          icon: 'target',
          title: 'Industry-Aligned Curriculum',
        },
        {
          description: 'Access to incubation centers, maker spaces, and heavy research funding.',
          icon: 'idea',
          title: 'Innovation Ecosystem',
        },
        {
          description: 'Exchange programs and international hackathon participation.',
          icon: 'globe',
          title: 'Global Perspective',
        },
      ],
      heading: 'Education that Transcends Boundaries.',
      watermark: 'People • Ideas • Impact',
    },
    campusTour: {
      cta: {
        body: 'Take a structured virtual tour or browse the complete directory of 250+ verified photographs across all 17 campus zones.',
        eyebrow: '250+ Verified Campus Photographs',
        heading: 'Want to explore every corner?',
        primary: {
          destinationType: 'internal-path',
          internalPath: '/virtual-tour',
          label: 'Start Virtual Tour',
          openInNewTab: false,
        },
        secondary: {
          destinationType: 'internal-path',
          internalPath: '/virtual-tour?tab=archive#photo-archive',
          label: 'Browse 250+ Photo Archive',
          openInNewTab: false,
        },
      },
      eyebrow: 'Authentic campus photography',
      gallery: campusGallerySeed.map((item) => ({
        ...item,
        destinationType: 'none',
        openInNewTab: false,
      })),
      heading: 'MSIT Through The Lens',
      introduction:
        'Explore genuine snapshots of the Janakpuri campus, including academic spaces, student gatherings, institutional events, and outdoor areas.',
      videoUrl: centralContent.find('iframe[src]').first().attr('src') || undefined,
    },
    heading: 'MSIT',
    heroImageAlt: 'MSIT Main 8-Storey Academic Building',
    legacyHeroImageUrl: '/campus-hero.webp',
    heroSlides: [
      {
        caption: 'A breeding ground for the next generation of global technology leaders.',
        destinationType: 'internal-path',
        internalPath: '/about',
        legacyImageUrl: campusImages[0],
        openInNewTab: false,
        sourceLabel: 'Times Engineering Survey',
      },
      {
        caption:
          'State-of-the-art digital learning centers and research labs rivaling top tech institutes.',
        destinationType: 'internal-path',
        internalPath: '/facilities',
        legacyImageUrl: campusImages[1] || campusImages[0],
        openInNewTab: false,
        sourceLabel: "NAAC 'A' Grade Accreditation",
      },
      {
        caption:
          'Vibrant innovation ecosystem supporting 20+ active technical and cultural chapters.',
        destinationType: 'internal-path',
        internalPath: '/societies',
        legacyImageUrl: campusImages[2] || campusImages[0],
        openInNewTab: false,
        sourceLabel: 'NBA Accredited Programs',
      },
      {
        caption:
          'Centenary Auditorium and event hubs hosting annual hackathons and cultural festivals.',
        destinationType: 'internal-path',
        internalPath: '/events',
        legacyImageUrl: campusImages[3] || campusImages[0],
        openInNewTab: false,
        sourceLabel: 'Avensis Tech Summit',
      },
      {
        caption:
          'Fostering entrepreneurial mindsets through NISP startup grants and incubation support.',
        destinationType: 'internal-path',
        internalPath: '/research',
        legacyImageUrl: campusImages[4] || campusImages[0],
        openInNewTab: false,
        sourceLabel: 'MSIT Innovation Cell',
      },
    ],
    placementsSection: {
      eyebrow: 'Placement outcomes',
      heading: 'Career outcomes, year by year',
      introduction:
        'Explore the recorded placement figures and source reports for recent graduating batches.',
      itemLimit: 3,
      selectionMode: 'latest',
      viewAllLink: {
        destinationType: 'internal-path',
        internalPath: '/placements',
        label: 'Explore all placement years',
        openInNewTab: false,
      },
    },
    programmesSection: {
      eyebrow: 'Academic disciplines',
      foundationLink: {
        destinationType: 'internal-path',
        internalPath: '/departments/applied-sciences',
        label: 'Applied Sciences Foundation (1st Year)',
        openInNewTab: false,
      },
      heading: 'Undergraduate Engineering Programmes',
      intakeSummary:
        'Total approved B.Tech intake: 660 seats across first and second shifts. Admissions are governed by GGSIPU through JEE Main.',
      introduction:
        'Four-year B.Tech degree programmes affiliated with Guru Gobind Singh Indraprastha University (GGSIPU), approved by AICTE, and accredited by the National Board of Accreditation (NBA).',
      selectionMode: 'manual',
    },
    programmeOrder: ['btech-cse', 'btech-it', 'btech-ece', 'btech-eee'],
    sourceReferences: [
      {
        label: 'Legacy homepage snapshot',
        snapshotFile: 'docs/references/snapshot/pages/index.html',
        url: 'https://msit.in/',
      },
      {
        label: 'Reference frontend homepage',
        snapshotFile: '../msit-website-reference/pages/Home.tsx',
        url: 'https://github.com/WDS-MSIT/MSIT-',
      },
      {
        label: 'Legacy placements snapshot',
        snapshotFile: 'docs/references/snapshot/pages/placements.html',
        url: 'https://msit.in/placements',
      },
    ],
    sourceSnapshotFile: 'docs/references/snapshot/pages/index.html',
    sourceUrl: 'https://msit.in/',
    updateSections,
    updatesHeading: 'News, Events and Stories',
    updatesIntroduction: 'Updates, achievements, notices and experiences from the MSIT community.',
  }
}

export const seedHomepage = async (payload: Payload): Promise<void> => {
  const { programmeOrder, ...homepage } = await readHomepageSeed()
  const existing = await payload.findGlobal({
    slug: 'homepage',
    draft: true,
    overrideAccess: true,
  })

  if (existing.heading || existing.sourceSnapshotFile) {
    if (
      !existing.alumniSection?.sourceSnapshotFile &&
      !existing.alumniSection?.heading &&
      !existing.alumniSection?.profiles?.length
    ) {
      await payload.updateGlobal({
        slug: 'homepage',
        draft: true,
        overrideAccess: true,
        data: { alumniSection: homepage.alumniSection },
      })
    }
    if (!existing.campusTour?.eyebrow) {
      await payload.updateGlobal({
        slug: 'homepage',
        data: {
          campusTour: homepage.campusTour,
        },
        draft: true,
        overrideAccess: true,
      })
      payload.logger.info('Added the missing draft homepage campus storytelling section')
      return
    }

    if (!existing.placementsSection?.heading) {
      const existingReferences = existing.sourceReferences || []
      const placementReference = homepage.sourceReferences.find(
        (reference) => reference.snapshotFile === 'docs/references/snapshot/pages/placements.html',
      )
      const sourceReferences = placementReference
        ? [...existingReferences, placementReference]
        : existingReferences

      await payload.updateGlobal({
        slug: 'homepage',
        data: {
          placementsSection: homepage.placementsSection,
          sourceReferences,
        },
        draft: true,
        overrideAccess: true,
      })
      payload.logger.info('Added the missing draft homepage placement section')
      return
    }

    payload.logger.info('Homepage already contains content; leaving it unchanged')
    return
  }

  const programmeResult = await payload.find({
    collection: 'programmes',
    depth: 0,
    limit: programmeOrder.length,
    overrideAccess: true,
    pagination: false,
    where: {
      slug: {
        in: programmeOrder,
      },
    },
  })
  const programmeIdsBySlug = new Map(
    programmeResult.docs.map((programme) => [programme.slug, programme.id]),
  )
  const selectedProgrammes = programmeOrder
    .map((slug) => programmeIdsBySlug.get(slug))
    .filter((id): id is number => typeof id === 'number')

  await payload.updateGlobal({
    slug: 'homepage',
    data: {
      ...homepage,
      _status: 'draft',
      programmesSection: {
        ...homepage.programmesSection,
        selectedProgrammes,
      },
      reviewStatus: 'unreviewed',
    },
    draft: true,
    overrideAccess: true,
  })

  payload.logger.info('Seeded draft homepage')
}
