import { PageBlocks } from '@/frontend/components/blocks/PageBlocks'
import { DynamicPageView, type TocItem } from '@/frontend/components/pages/DynamicPageView'
import { createSlugifier } from '@/frontend/data/slugify'
import type { Page } from '@/payload-types'

type PageBlock = NonNullable<Page['content']>[number]

function addHeadingIds(
  html: string,
  getSlug: (text: string | null | undefined) => string,
): { html: string; tocItems: TocItem[] } {
  const tocItems: TocItem[] = []
  const processed = html.replace(
    /<(h[34])(\s+[^>]*)?>([\s\S]*?)<\/\1>/gi,
    (match: string, tag: string, attrs = '', inner: string) => {
      const plainText = inner.replace(/<[^>]*>/g, '').trim()
      const existingIdMatch = attrs.match(/\bid=["']([^"']+)["']/i)
      const id = existingIdMatch ? existingIdMatch[1] : getSlug(plainText)

      if (tag.toLowerCase() === 'h3' && id && plainText) {
        tocItems.push({ id, label: plainText })
      }

      if (existingIdMatch || !id) {
        return match
      }
      return `<${tag}${attrs} id="${id}">${inner}</${tag}>`
    },
  )

  return { html: processed, tocItems }
}

export function GenericPageTemplate({ page }: { page: Page }) {
  const reference = page.referencePresentation
  const rawBlocks: PageBlock[] = reference?.content?.length
    ? reference.content
    : page.content || []

  const getSlug = createSlugifier()
  const tocItems: TocItem[] = []

  const processedBlocks = rawBlocks.map((block) => {
    if (block.blockType !== 'rich-html') return block
    const { html, tocItems: blockToc } = addHeadingIds(block.html || '', getSlug)
    tocItems.push(...blockToc)
    return { ...block, html }
  })

  return (
    <DynamicPageView page={page} tocItems={tocItems}>
      <PageBlocks blocks={processedBlocks} />
    </DynamicPageView>
  )
}
