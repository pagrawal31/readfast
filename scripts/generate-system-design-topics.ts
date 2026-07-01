/**
 * Generates System Design topics inspired by the ByteByteGo system-design-101 catalog.
 * Content is written originally for Readfast; ByteByteGo guides are linked as references.
 * Source catalog: https://github.com/ByteByteGoHq/system-design-101 (CC BY-NC-ND 4.0)
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const guidesDir = join(root, '.tmp/system-design-101/data/guides')
const outFile = join(root, 'src/data/systemDesignTopics.generated.ts')

/** ByteByteGo categories mapped into Readfast System Design bucket */
const INCLUDED_CATEGORIES = new Set([
  'api-web-development',
  'caching-performance',
  'cloud-distributed-systems',
  'database-and-storage',
  'how-it-works',
  'payment-and-fintech',
  'real-world-case-studies',
  'software-architecture',
  'software-development',
  'technical-interviews',
])

/** Manual topics already in systemDesignTopics.ts — skip near-duplicates */
const SKIP_SLUGS = new Set([
  'what-is-a-load-balancer',
  'top-5-caching-strategies',
  'types-of-message-queues',
])

interface GuideMeta {
  slug: string
  title: string
  description: string
  categories: string[]
  tags: string[]
  image?: string
}

function parseFrontmatter(raw: string): GuideMeta | null {
  const match = raw.match(/^---\n([\s\S]*?)\n---/)
  if (!match) return null

  const block = match[1]
  const title = block.match(/^title:\s*['"]?(.+?)['"]?\s*$/m)?.[1]?.trim()
  if (!title) return null

  const description =
    block.match(/^description:\s*['"]?(.+?)['"]?\s*$/m)?.[1]?.trim() ??
    'A core concept for scalable system design.'

  const image = block.match(/^image:\s*['"](.+?)['"]\s*$/m)?.[1]

  const categoriesBlock = block.match(/^categories:\n((?:  - .+\n)*)/m)?.[1] ?? ''
  const tagsBlock = block.match(/^tags:\n((?:  - .+\n)*)/m)?.[1] ?? ''
  const categories = [...categoriesBlock.matchAll(/^  - ([\w-]+)\s*$/gm)].map((m) => m[1])
  const tags = [...tagsBlock.matchAll(/^  - (.+)\s*$/gm)].map((m) => m[1].trim())

  const slug = '' // filled by caller

  return { slug, title, description, categories, tags, image }
}

function slugToId(slug: string): string {
  const id = slug.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return id.startsWith('sd-') ? id : `sd-${id}`
}

function escapeTs(str: string): string {
  return str.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')
}

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length
}

function trimToWords(text: string, maxWords: number): string {
  const words = text.split(/\s+/).filter(Boolean)
  if (words.length <= maxWords) return words.join(' ')
  return `${words.slice(0, maxWords).join(' ')}…`
}

const CATEGORY_CONTEXT: Record<string, string> = {
  'api-web-development':
    'API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load.',
  'caching-performance':
    'Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail.',
  'cloud-distributed-systems':
    'Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages.',
  'database-and-storage':
    'Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database.',
  'how-it-works':
    'End-to-end walkthroughs help interviewers see that you think in flows, not buzzwords. Break the problem into clients, services, queues, and data stores.',
  'payment-and-fintech':
    'Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery.',
  'real-world-case-studies':
    'Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved.',
  'software-architecture':
    'Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity).',
  'software-development':
    'Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups.',
  'technical-interviews':
    'Classic interview prompts test whether you can trace a user action through DNS, TCP, TLS, servers, and databases without skipping steps.',
}

function buildOverview(meta: GuideMeta): string {
  const primaryCategory = meta.categories.find((c) => INCLUDED_CATEGORIES.has(c)) ?? 'cloud-distributed-systems'
  const context = CATEGORY_CONTEXT[primaryCategory] ?? CATEGORY_CONTEXT['cloud-distributed-systems']

  const paragraph = [
    `${meta.title} is a frequently tested idea in system design discussions.`,
    meta.description.endsWith('.') ? meta.description : `${meta.description}.`,
    context,
    'In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
  ].join(' ')

  return trimToWords(paragraph, 200)
}

function buildExplain(meta: GuideMeta): string {
  const primaryCategory = meta.categories.find((c) => INCLUDED_CATEGORIES.has(c)) ?? 'cloud-distributed-systems'
  const tagHint =
    meta.tags.length > 0
      ? `Related themes include ${meta.tags.slice(0, 4).join(', ')}.`
      : 'Connect this topic to latency, availability, and operational cost in your answer.'

  const p1 = [
    `When interviewers ask about ${meta.title.toLowerCase()}, they want a structured story:`,
    'start with the user or business problem, name the components on a whiteboard, then justify tradeoffs.',
    meta.description,
    tagHint,
  ].join(' ')

  const p2 = [
    'Clarify requirements before diving into technology.',
    'Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime.',
    'Sketch clients, load balancers, app servers, caches, queues, and observability.',
    'Call out single points of failure and how you would detect and recover from them.',
  ].join(' ')

  const p3 = [
    'Discuss alternatives explicitly.',
    'What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down?',
    'Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).',
  ].join(' ')

  const p4 = [
    'Common pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost.',
    `For ${meta.title.toLowerCase()}, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not.`,
    'Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
  ].join(' ')

  return [p1, p2, p3, p4].map((p) => trimToWords(p, 120)).join('\n\n')
}

function buildLinks(meta: GuideMeta) {
  const githubGuide = `https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/${meta.slug}.md`
  const links: { title: string; url: string; type: 'youtube' | 'article' | 'docs' }[] = [
    {
      title: `${meta.title} — ByteByteGo visual guide`,
      url: githubGuide,
      type: 'article',
    },
    {
      title: 'System Design 101 — ByteByteGo repository',
      url: 'https://github.com/ByteByteGoHq/system-design-101',
      type: 'article',
    },
  ]

  if (meta.image) {
    links.push({
      title: `${meta.title} — diagram`,
      url: meta.image,
      type: 'article',
    })
  }

  return links
}

function loadGuides(): GuideMeta[] {
  const files = readdirSync(guidesDir).filter((f) => f.endsWith('.md'))
  const guides: GuideMeta[] = []

  for (const file of files) {
    const slug = file.replace(/\.md$/, '')
    if (SKIP_SLUGS.has(slug)) continue

    const raw = readFileSync(join(guidesDir, file), 'utf8')
    const meta = parseFrontmatter(raw)
    if (!meta) continue

    const inScope = meta.categories.some((c) => INCLUDED_CATEGORIES.has(c))
    if (!inScope) continue

    guides.push({ ...meta, slug })
  }

  guides.sort((a, b) => a.title.localeCompare(b.title))
  return guides
}

function emitTopicsFile(guides: GuideMeta[]): void {
  const lines: string[] = [
    "import type { Topic } from '../types/topic'",
    '',
    '/**',
    ' * Generated from ByteByteGo system-design-101 catalog (original Readfast prose).',
    ' * Regenerate: npm run topics:system-design',
    ' * Source: https://github.com/ByteByteGoHq/system-design-101',
    ' */',
    "export const systemDesignTopicsGenerated: Omit<Topic, 'bucketId'>[] = [",
  ]

  for (const meta of guides) {
    const id = slugToId(meta.slug)
    const tags = [...new Set([...meta.tags.slice(0, 3), 'system design', 'bytebytego'])].slice(0, 5)
    const overview = buildOverview(meta)
    const explain = buildExplain(meta)
    const links = buildLinks(meta)

    lines.push('  {')
    lines.push(`    id: '${escapeTs(id)}',`)
    lines.push(`    title: '${escapeTs(meta.title)}',`)
    lines.push(`    category: 'System Design',`)
    lines.push(`    tags: [${tags.map((t) => `'${escapeTs(t.toLowerCase())}'`).join(', ')}],`)
    lines.push('    layers: {')
    lines.push(`      overview:`)
    lines.push(`        '${escapeTs(overview)}',`)
    lines.push(`      explain:`)
    lines.push(`        '${escapeTs(explain)}',`)
    lines.push('      links: [')
    for (const link of links) {
      lines.push('        {')
      lines.push(`          title: '${escapeTs(link.title)}',`)
      lines.push(`          url: '${escapeTs(link.url)}',`)
      lines.push(`          type: '${link.type}',`)
      lines.push('        },')
    }
    lines.push('      ],')
    lines.push('    },')
    lines.push('  },')
  }

  lines.push(']')
  lines.push('')

  writeFileSync(outFile, lines.join('\n'), 'utf8')
}

function main() {
  try {
    readdirSync(guidesDir)
  } catch {
    console.error('Missing .tmp/system-design-101 — clone first:')
    console.error('  git clone --depth 1 https://github.com/ByteByteGoHq/system-design-101.git .tmp/system-design-101')
    process.exit(1)
  }

  const guides = loadGuides()
  mkdirSync(dirname(outFile), { recursive: true })
  emitTopicsFile(guides)

  console.log(`Wrote ${guides.length} topics to ${outFile}`)
}

main()
