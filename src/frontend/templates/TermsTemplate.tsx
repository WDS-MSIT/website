import { RichText } from '@payloadcms/richtext-lexical/react'
import { AlertCircle, BookOpen, FileText, Scale } from 'lucide-react'
import { Fragment, type ReactNode } from 'react'

import PageHero from '@/frontend/components/PageHero'
import { PageBlocks } from '@/frontend/components/blocks/PageBlocks'
import type { Page } from '@/payload-types'

type TermsNode = {
  type: string
  version: number
  [k: string]: unknown
}

function isTermsNode(value: unknown): value is TermsNode {
  return (
    typeof value === 'object' &&
    value !== null &&
    'type' in value &&
    typeof value.type === 'string' &&
    'version' in value &&
    typeof value.version === 'number'
  )
}

function toTermsNodes(value: unknown): TermsNode[] {
  if (!Array.isArray(value)) return []
  return value.filter((item: unknown): item is TermsNode => isTermsNode(item))
}

function children(node: TermsNode): TermsNode[] {
  return toTermsNodes(node.children)
}

function nodeText(node: TermsNode): string {
  return typeof node.text === 'string' ? node.text : children(node).map(nodeText).join('')
}

function rich(nodes: TermsNode[]) {
  return (
    <RichText
      disableContainer
      data={{
        root: {
          type: 'root',
          version: 1,
          direction: 'ltr',
          format: '',
          indent: 0,
          children: nodes,
        },
      }}
    />
  )
}

function splitAtHeading(nodes: TermsNode[], tag: 'h2' | 'h3') {
  const groups: { heading?: TermsNode; body: TermsNode[] }[] = []
  for (const node of nodes) {
    if (node.type === 'heading' && node.tag === tag) {
      groups.push({ heading: node, body: [] })
    } else {
      if (!groups.length) groups.push({ body: [] })
      groups[groups.length - 1].body.push(node)
    }
  }
  return groups
}

const sectionIcons = [BookOpen, FileText, AlertCircle, Scale]

function renderInlineParts(nodes: TermsNode[], governingLaw: boolean): ReactNode {
  return nodes.map((part, i) => {
    if (part.type === 'paragraph') {
      return <Fragment key={i}>{renderInlineParts(children(part), governingLaw)}</Fragment>
    }
    if (part.type === 'text' && part.format === 1) {
      return (
        <strong key={i} className={governingLaw ? 'text-indigo-950' : 'text-slate-900'}>
          {nodeText(part)}
        </strong>
      )
    }
    return <Fragment key={i}>{rich([part])}</Fragment>
  })
}

function termsBody(nodes: TermsNode[], governingLaw: boolean) {
  return nodes.map((node, index) => {
    if (node.type === 'list') {
      const isOrdered = node.tag === 'ol' || node.listType === 'number'
      const List = isOrdered ? 'ol' : 'ul'
      return (
        <List
          key={index}
          className={
            isOrdered
              ? 'list-decimal pl-6 space-y-2 text-slate-600 font-light'
              : 'list-disc pl-6 space-y-2 text-slate-600 font-light'
          }
        >
          {children(node).map((item, itemIndex) => (
            <li key={itemIndex}>{renderInlineParts(children(item), governingLaw)}</li>
          ))}
        </List>
      )
    }
    if (node.type === 'paragraph') {
      return (
        <p
          key={index}
          className={
            governingLaw
              ? 'text-indigo-900 text-base font-medium'
              : 'text-slate-600 leading-relaxed font-light mb-4 last:mb-0'
          }
        >
          {renderInlineParts(children(node), governingLaw)}
        </p>
      )
    }
    return <Fragment key={index}>{rich([node])}</Fragment>
  })
}

function TermsSection({
  heading,
  body,
  sectionIndex,
}: {
  heading?: TermsNode
  body: TermsNode[]
  sectionIndex: number
}) {
  const headingText = heading ? nodeText(heading) : ''
  const parsedOrdinal = heading ? Number.parseInt(headingText, 10) : Number.NaN
  const ordinal =
    Number.isInteger(parsedOrdinal) && parsedOrdinal >= 1 ? parsedOrdinal : sectionIndex + 1
  const isGoverningLaw = /governing law/i.test(headingText) || ordinal === 5
  const Icon = !isGoverningLaw ? sectionIcons[ordinal - 1] : undefined

  return (
    <section
      className={
        isGoverningLaw ? 'bg-indigo-50 p-8 rounded-2xl border border-indigo-100' : undefined
      }
    >
      {heading ? (
        <h2
          className={
            isGoverningLaw
              ? 'text-xl font-bold text-indigo-900 mb-2'
              : 'text-2xl font-bold text-slate-900 mb-4 flex items-center'
          }
        >
          {Icon ? <Icon aria-hidden="true" className="w-6 h-6 mr-3 text-indigo-600" /> : null}
          {rich(children(heading))}
        </h2>
      ) : null}
      {termsBody(body, isGoverningLaw)}
    </section>
  )
}

type RenderEntry =
  | {
      kind: 'section'
      key: string
      heading?: TermsNode
      body: TermsNode[]
      sectionIndex: number
    }
  | {
      kind: 'block'
      key: string
      block: NonNullable<Page['content']>[number]
    }

export function TermsTemplate({ page }: { page: Page }) {
  const blocks = page.referencePresentation?.content?.length
    ? page.referencePresentation.content
    : page.content || []

  const entries: RenderEntry[] = []
  let currentSectionIndex = 0

  blocks.forEach((block, blockIndex) => {
    if (block.blockType === 'rich-text') {
      const sections = splitAtHeading(toTermsNodes(block.body?.root?.children), 'h2')
      sections.forEach((section, i) => {
        entries.push({
          kind: 'section',
          key: `${block.id || blockIndex}-section-${i}`,
          heading: section.heading,
          body: section.body,
          sectionIndex: currentSectionIndex,
        })
        currentSectionIndex += 1
      })
    } else {
      entries.push({
        kind: 'block',
        key: block.id || `${block.blockType}-${blockIndex}`,
        block,
      })
    }
  })

  return (
    <article className="min-h-screen bg-white transition-colors duration-300">
      <PageHero
        title="Terms &"
        accentTitle="Conditions"
        description={
          page.referencePresentation?.subtitle ||
          page.summary ||
          'Review the terms and conditions for using the Maharaja Surajmal Institute of Technology (MSIT) official website and digital services.'
        }
        breadcrumbs={[{ label: 'MSIT' }, { label: 'Terms of Use' }]}
      />
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="p-8 md:p-12 space-y-10 prose prose-slate max-w-none">
          {entries.map((entry) =>
            entry.kind === 'section' ? (
              <TermsSection
                key={entry.key}
                heading={entry.heading}
                body={entry.body}
                sectionIndex={entry.sectionIndex}
              />
            ) : (
              <PageBlocks key={entry.key} blocks={[entry.block]} />
            ),
          )}
        </div>
      </div>
    </article>
  )
}
