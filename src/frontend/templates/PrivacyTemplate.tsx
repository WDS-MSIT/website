import { RichText } from '@payloadcms/richtext-lexical/react'
import { Eye, FileText, Lock, Shield } from 'lucide-react'
import { Fragment, type ReactNode } from 'react'

import PageHero from '@/frontend/components/PageHero'
import { PageBlocks } from '@/frontend/components/blocks/PageBlocks'
import type { Page } from '@/payload-types'

type PolicyNode = {
  type: string
  version: number
  [k: string]: unknown
}

function isPolicyNode(value: unknown): value is PolicyNode {
  return (
    typeof value === 'object' &&
    value !== null &&
    'type' in value &&
    typeof value.type === 'string' &&
    'version' in value &&
    typeof value.version === 'number'
  )
}

function toPolicyNodes(value: unknown): PolicyNode[] {
  if (!Array.isArray(value)) return []
  return value.filter((item: unknown): item is PolicyNode => isPolicyNode(item))
}

function children(node: PolicyNode): PolicyNode[] {
  return toPolicyNodes(node.children)
}

function nodeText(node: PolicyNode): string {
  return typeof node.text === 'string' ? node.text : children(node).map(nodeText).join('')
}

function rich(nodes: PolicyNode[]) {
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

function splitAtHeading(nodes: PolicyNode[], tag: 'h2' | 'h3') {
  const groups: { heading?: PolicyNode; body: PolicyNode[] }[] = []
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

const icons = [Eye, Lock, Shield, FileText]

function renderInlineParts(nodes: PolicyNode[], contact: boolean): ReactNode {
  return nodes.map((part, i) => {
    if (part.type === 'paragraph') {
      return <Fragment key={i}>{renderInlineParts(children(part), contact)}</Fragment>
    }
    if (part.type === 'text' && part.format === 1) {
      return (
        <strong key={i} className={contact ? 'text-blue-950' : 'text-slate-900'}>
          {nodeText(part)}
        </strong>
      )
    }
    return <Fragment key={i}>{rich([part])}</Fragment>
  })
}

function listClassName(isOrdered: boolean, contact: boolean): string {
  if (contact && isOrdered) return 'text-base text-blue-900 space-y-2 list-decimal pl-6'
  if (contact) return 'text-base text-blue-900 space-y-2'
  if (isOrdered) return 'list-decimal pl-6 space-y-3 text-slate-600 font-light'
  return 'list-disc pl-6 space-y-3 text-slate-600 font-light'
}

function policyBody(nodes: PolicyNode[], contact: boolean) {
  return nodes.map((node, index) => {
    if (node.type === 'list') {
      const isOrdered = node.tag === 'ol' || node.listType === 'number'
      const List = isOrdered ? 'ol' : 'ul'
      return (
        <List key={index} className={listClassName(isOrdered, contact)}>
          {children(node).map((item, itemIndex) => (
            <li key={itemIndex}>{renderInlineParts(children(item), contact)}</li>
          ))}
        </List>
      )
    }
    if (node.type === 'paragraph') {
      return (
        <p
          key={index}
          className={
            contact
              ? 'text-blue-900 text-base mb-4 font-medium'
              : 'text-slate-600 leading-relaxed font-light mb-4 last:mb-0'
          }
        >
          {renderInlineParts(children(node), contact)}
        </p>
      )
    }
    return <Fragment key={index}>{rich([node])}</Fragment>
  })
}

function PrivacySection({ heading, body }: { heading?: PolicyNode; body: PolicyNode[] }) {
  const ordinal = heading ? Number.parseInt(nodeText(heading), 10) : Number.NaN
  const Icon = Number.isInteger(ordinal) && ordinal >= 1 ? icons[ordinal - 1] : undefined
  const contact = ordinal === 5
  const cards = ordinal === 2 && body.some((node) => node.type === 'heading' && node.tag === 'h3')

  return (
    <section className={contact ? 'bg-blue-50 p-8 rounded-2xl border border-blue-100' : undefined}>
      {heading ? (
        <h2
          className={
            contact
              ? 'text-xl font-bold text-blue-900 mb-2'
              : 'text-2xl font-bold text-slate-900 mb-4 flex items-center'
          }
        >
          {Icon ? <Icon aria-hidden="true" className="w-6 h-6 mr-3 text-blue-600" /> : null}
          {rich(children(heading))}
        </h2>
      ) : null}
      {cards ? (
        <div className="grid md:grid-cols-2 gap-6">
          {splitAtHeading(body, 'h3').map((card, index) => (
            <div key={index} className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              {card.heading ? (
                <h3 className="font-bold text-slate-800 mb-2">{rich(children(card.heading))}</h3>
              ) : null}
              {card.body.map((node, i) =>
                node.type === 'paragraph' ? (
                  <p key={i} className="text-base text-slate-600">
                    {rich(children(node))}
                  </p>
                ) : (
                  <Fragment key={i}>{rich([node])}</Fragment>
                ),
              )}
            </div>
          ))}
        </div>
      ) : (
        policyBody(body, contact)
      )}
    </section>
  )
}

export function PrivacyTemplate({ page }: { page: Page }) {
  const blocks = page.referencePresentation?.content?.length
    ? page.referencePresentation.content
    : page.content || []

  return (
    <article className="min-h-screen bg-white transition-colors duration-300">
      <PageHero
        title="Privacy &"
        accentTitle="Data Protection"
        description={
          page.referencePresentation?.subtitle ||
          page.summary ||
          'Maharaja Surajmal Institute of Technology is committed to protecting the personal data of our students, faculty, and website visitors.'
        }
        breadcrumbs={[{ label: 'MSIT' }, { label: 'Privacy Policy' }]}
      />
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="p-8 md:p-12 space-y-10 prose prose-slate max-w-none">
          {blocks.map((block, index) =>
            block.blockType === 'rich-text' ? (
              <Fragment key={block.id || index}>
                {splitAtHeading(toPolicyNodes(block.body?.root?.children), 'h2').map(
                  (section, i) => (
                    <PrivacySection key={i} {...section} />
                  ),
                )}
              </Fragment>
            ) : (
              <PageBlocks key={block.id || index} blocks={[block]} />
            ),
          )}
        </div>
      </div>
    </article>
  )
}
