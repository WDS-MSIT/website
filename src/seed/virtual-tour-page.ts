import type { Payload } from 'payload'

import { ALL_CAMPUS_PHOTOS, PHOTO_CATEGORIES } from '@/seed/reference-data/photosData'
import { tourCategories, tourLocations, tourStats } from '@/seed/reference-data/virtualTourData'

export const seedVirtualTourPage = async (payload: Payload): Promise<void> => {
  const existing = await payload.findGlobal({
    slug: 'virtual-tour-page',
    draft: false,
    overrideAccess: true,
  })
  if (existing.heading) {
    payload.logger.info('Virtual tour page already contains content; leaving it unchanged')
    return
  }
  await payload.updateGlobal({
    slug: 'virtual-tour-page',
    data: {
      _status: 'published',
      archiveCategories: PHOTO_CATEGORIES.map((category) => ({
        count: category.count,
        description: category.desc,
        key: category.id,
        legacyPreviewUrl: category.preview,
        name: category.name,
        shortName: category.short,
      })),
      archivePhotos: ALL_CAMPUS_PHOTOS.map((photo) => ({
        categoryKey: photo.categoryId,
        categoryName: photo.categoryName,
        categoryShortName: photo.categoryShort,
        description: photo.description,
        key: photo.id,
        legacyImageUrl: photo.src,
        resolution: photo.resolution,
        title: photo.title,
      })),
      categories: tourCategories.map((category) => ({ key: category.id, label: category.label })),
      eyebrow: 'Explore the campus',
      heading: 'Virtual tour of MSIT',
      introduction:
        'Explore academic buildings, laboratories, library spaces, student facilities and the complete campus photo archive represented in the reference experience.',
      locations: tourLocations.map((location) => ({
        category: location.category,
        description: location.description,
        highlights: location.highlights.map((label) => ({ label })),
        key: location.id,
        legacyImageUrl: location.image,
        legacyPanoramaUrl: location.panoramaUrl,
        mediaType: location.type,
        title: location.title,
      })),
      metrics: tourStats,
      reviewStatus: 'unreviewed',
      sourceReferences: [
        {
          label: 'Virtual tour reference data',
          snapshotFile: '../msit-website-reference/data/virtualTourData.ts',
          url: 'https://github.com/WDS-MSIT/MSIT-',
        },
        {
          label: 'Campus photo archive',
          snapshotFile: '../msit-website-reference/data/photosData.ts',
          url: 'https://github.com/WDS-MSIT/MSIT-',
        },
      ],
      visitDescription:
        'Offline campus visits can be arranged for prospective students, parents and institutional partners.',
      visitHeading: 'Need a real guided campus visit?',
      visitPath: '/contact',
    },
    draft: false,
    overrideAccess: true,
  })
  payload.logger.info(
    `Seeded virtual tour with ${tourLocations.length} locations and ${ALL_CAMPUS_PHOTOS.length} archive photographs`,
  )
}
