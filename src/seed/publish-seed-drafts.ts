import type { CollectionSlug, Payload, Where } from 'payload'

// Upgrade records created by the earlier draft-only seed, using the same keys as the importer.
export async function publishSeedDrafts(payload: Payload, collection: CollectionSlug, seedKeys: Where) {
  const result = await payload.update({
    collection,
    where: { and: [seedKeys, { _status: { equals: 'draft' } }] },
    data: { _status: 'published' },
    draft: false,
    depth: 0,
    overrideAccess: true,
  })
  if (result.errors.length) {
    throw new Error(`Failed to publish seeded ${collection}: ${JSON.stringify(result.errors)}`)
  }
}
