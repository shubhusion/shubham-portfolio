import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

process.env.NODE_ENV ||= 'production'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const site = 'https://shubham-portfolio-pink-five.vercel.app'

const routes = [
  { path: '/', file: 'index.html', marker: 'Roothscale', title: 'Home' },
  { path: '/prentline', file: 'prentline.html', marker: 'Prentline', title: 'Prentline' },
  { path: '/karum', file: 'karum.html', marker: 'Karum', title: 'Karum' },
  { path: '/maintix', file: 'maintix.html', marker: 'Maintix', title: 'Maintix' },
  { path: '/okuvu', file: 'okuvu.html', marker: 'Okuvu', title: 'Okuvu' },
  { path: '/lumenslate', file: 'lumenslate.html', marker: 'Lumen Slate', title: 'Lumen Slate' },
  {
    path: '/aarthik-setu',
    file: 'aarthik-setu.html',
    marker: 'Aarthik Setu',
    title: 'Aarthik Setu',
  },
]

const rootMarker = '<div id="root"></div>'

const entities = {
  amp: '&',
  apos: "'",
  copy: '©',
  gt: '>',
  hellip: '…',
  larr: '←',
  ldquo: '“',
  lsquo: '‘',
  lt: '<',
  mdash: '—',
  middot: '·',
  nbsp: ' ',
  ndash: '–',
  quot: '"',
  rarr: '→',
  rdquo: '”',
  rsquo: '’',
}

function decodeEntities(value) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&([a-z]+);/gi, (match, name) => entities[name.toLowerCase()] ?? match)
}

function extractMain(html) {
  const match = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)
  return match ? match[1] : html
}

function htmlToText(html) {
  return decodeEntities(
    extractMain(html)
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<svg[\s\S]*?<\/svg>/gi, '')
      .replace(/<h([1-6])\b[^>]*>/gi, (_, level) => `\n${'#'.repeat(Number(level))} `)
      .replace(/<li\b[^>]*>/gi, '\n- ')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|section|article|h[1-6]|li|tr|blockquote|figcaption)>/gi, '\n')
      .replace(/<[^>]+>/g, ' ')
      .replace(/[ \t]+/g, ' ')
      .replace(/ *\n */g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim(),
  )
}

const { createServer } = await import('vite')
const vite = await createServer({
  root,
  mode: 'production',
  appType: 'custom',
  logLevel: 'warn',
  server: { middlewareMode: true },
})

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.tsx')
  const sections = []

  for (const route of routes) {
    const pageHtml = render(route.path)
    const file = path.join(dist, route.file)
    const template = fs.readFileSync(file, 'utf8')

    if (!template.includes(rootMarker)) {
      throw new Error(`${route.file} does not contain the expected empty root element`)
    }

    const output = template.replace(rootMarker, () => `<div id="root">${pageHtml}</div>`)
    fs.writeFileSync(file, output)

    const text = htmlToText(pageHtml)
    if (!text.includes(route.marker)) {
      throw new Error(`Prerender check failed for ${route.path}: missing "${route.marker}"`)
    }

    sections.push(`## ${route.title}\n\nURL: ${site}${route.path === '/' ? '' : route.path}\n\n${text}`)
    console.log(
      `prerendered ${route.path.padEnd(14)} ${(output.length / 1024).toFixed(1)} KB HTML, ${(
        text.length / 1024
      ).toFixed(1)} KB text`,
    )
  }

  const full = [
    '# Shubham Sharma — Full Portfolio',
    '',
    `> Complete text of ${site}, generated at build time for AI agents and other non-JS readers.`,
    '',
    ...sections.flatMap((section) => [section, '', '---', '']),
  ].join('\n')

  fs.writeFileSync(path.join(dist, 'llms-full.txt'), full)
  console.log(`wrote dist/llms-full.txt (${(full.length / 1024).toFixed(1)} KB)`)
} finally {
  await vite.close()
}
