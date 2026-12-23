// Verification for the Ptah 1.1 additions. Not product code; no maintenance expected.
// Run from a directory with @atproto/lexicon installed:
//   node /path/to/repo/scripts/verify-additions.mjs /path/to/repo
import { execFile, execFileSync } from 'node:child_process'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'
import { isDeepStrictEqual } from 'node:util'

const { Lexicons } = createRequire(join(process.cwd(), 'x.js'))('@atproto/lexicon')
const repo = resolve(process.argv[2] ?? '.')
// The build merges and deletes its branch, so the baseline is the commit, not `main`.
const BASE = '5ecdcd8'
const dir = join(repo, 'lexicons')
const text = (f) => readFileSync(join(repo, f), 'utf8')

const rows = []
const check = (id, name, fn) => {
  try {
    const r = fn()
    rows.push([id, name, r === false ? 'FAIL' : 'pass', typeof r === 'string' ? r : ''])
  } catch (e) {
    rows.push([id, name, 'FAIL', String(e.message).split('\n')[0]])
  }
}
const note = (id, name, detail) => rows.push([id, name, 'info', detail])

// A. Parse
const files = readdirSync(dir).filter((f) => f.endsWith('.json')).sort()
const lex = {}
for (const f of files)
  check('A', `${f} parses, id matches filename`, () => {
    const d = JSON.parse(readFileSync(join(dir, f), 'utf8'))
    lex[d.id] = d
    return `${d.id}.json` === f
  })
const get = (n) => lex[`world.ptah.${n}`]
const props = (d) => d.defs.main.record.properties

// B. Additive only: strip the listed additions from the branch, expect the baseline exactly
const additions = {
  usage: { props: ['licenseeDID', 'coGrantors', 'rightsGranted', 'permittedUses', 'excludedUses', 'termsUri'] },
  trace: { props: ['usageReference'], known: ['relationship', ['use']] },
  log: { props: ['sameAs'] },
  event: { props: ['sameAs'] },
  origin: { props: [], known: ['contributionType', ['performer', 'producer', 'engineer', 'host', 'sponsor']] },
}
const baseline = (f) => JSON.parse(execFileSync('git', ['-C', repo, 'show', `${BASE}:lexicons/${f}`], { encoding: 'utf8' }))
for (const f of files) {
  const n = f.slice('world.ptah.'.length, -'.json'.length)
  if (n === 'rhyme' || n === 'authCreativeRecords') continue
  check('B', `${n}: ${additions[n] ? 'baseline plus listed additions only' : 'unchanged'}`, () => {
    const d = structuredClone(get(n))
    const a = additions[n]
    for (const p of a?.props ?? []) {
      if (!(p in props(d))) throw new Error(`missing ${p}`)
      delete props(d)[p]
    }
    if (a?.known) {
      const kv = props(d)[a.known[0]].knownValues
      if (!isDeepStrictEqual(kv.splice(-a.known[1].length), a.known[1])) throw new Error('known values differ')
    }
    return isDeepStrictEqual(d, baseline(f))
  })
}

// C. Load together
const records = Object.values(lex).filter((d) => d.defs.main?.type === 'record')
const strongRef = {
  lexicon: 1,
  id: 'com.atproto.repo.strongRef',
  defs: { main: { type: 'object', required: ['uri', 'cid'], properties: { uri: { type: 'string', format: 'at-uri' }, cid: { type: 'string', format: 'cid' } } } },
}
let lexicons
check('C', `${records.length} record schemas, defs and strongRef load together`, () => {
  lexicons = new Lexicons([...records, get('defs'), strongRef])
})
try {
  new Lexicons([get('authCreativeRecords')])
  note('C', 'permission set loads in @atproto/lexicon', 'yes')
} catch (e) {
  note('C', 'permission set loads in @atproto/lexicon', `no: ${String(e.message).replace(/\s+/g, ' ').slice(0, 160)}`)
}

// D. Records behave
const did = 'did:plc:aaaaaaaaaaaaaaaaaaaaaaaa'
const did2 = 'did:plc:bbbbbbbbbbbbbbbbbbbbbbbb'
const at = (c, k = '3kaaaaaaaaa2a') => `at://${did}/world.ptah.${c}/${k}`
const now = '2026-12-23T00:00:00.000Z'
const cid = 'bafyreidfayvfuwqa7qlnopdjiqrxzs6blmoeu4rujcjtnci5beludirz2a'
const T = (n, o) => ({ $type: `world.ptah.rhyme#${n}`, ...o })
const ext = T('externalTarget', { uri: 'https://musicbrainz.org/artist/00000000-0000-0000-0000-000000000000', name: 'An Artist' })
const rhyme = { claimantDID: did, createdAt: now, subject: T('accountTarget', { did }), reference: T('accountTarget', { did: did2 }) }
const own = { creatorDID: did, worldReference: at('world'), createdAt: now }
const usage = { ...own, workReference: at('log'), allowCommercial: true }
const trace = { ...own, sourceWork: at('log'), derivedWork: at('log', '3kbbbbbbbbb2b'), relationship: 'cover' }
const log = { ...own, title: 'Title' }
const event = { ...own, name: 'Name' }
const origin = { contributorDID: did, worldReference: at('world'), createdAt: now, contributionType: 'editor' }
const sameAs = ['https://example.com/recording', at('event')]
// Rejections must fail for the intended reason, so each names what the error has to mention.
const cases = [
  [1, 'Rhyme: record likened to external target, aspect, basisReference', 'rhyme', { ...rhyme, subject: T('recordTarget', { uri: at('log') }), reference: ext, aspect: 'voice', basisReference: at('action') }],
  [2, 'Rhyme: account likened to account, nothing optional', 'rhyme', rhyme],
  [3, 'Rhyme with no reference', 'rhyme', { ...rhyme, reference: undefined }, /reference/],
  [4, 'Rhyme whose external target has no name', 'rhyme', { ...rhyme, reference: { ...ext, name: undefined } }, /name/],
  [5, 'Usage, old shape', 'usage', usage],
  [6, 'Usage: open offer', 'usage', { ...usage, rightsGranted: ['recording'], permittedUses: ['livestream', 'clip'], excludedUses: ['aiTraining', 'voiceCloning'], termsUri: 'https://example.com/terms' }],
  [7, 'Usage: named grant', 'usage', { ...usage, licenseeDID: did2, coGrantors: [did2] }],
  [8, 'Usage whose licenseeDID is not a DID', 'usage', { ...usage, licenseeDID: 'not-a-did' }, /licenseeDID/],
  [9, 'Trace, old shape', 'trace', trace],
  [10, 'Trace: use, with usageReference', 'trace', { ...trace, relationship: 'use', usageReference: { uri: at('usage'), cid } }],
  ['11a', 'Log, old shape', 'log', log],
  ['11b', 'Log with sameAs', 'log', { ...log, sameAs }],
  ['12a', 'Event, old shape', 'event', event],
  ['12b', 'Event with sameAs', 'event', { ...event, sameAs }],
  ['13a', 'Origin, old shape', 'origin', origin],
  ['13b', 'Origin: sponsor', 'origin', { ...origin, contributionType: 'sponsor' }],
]
for (const [n, name, type, rec, reject] of cases)
  check(`D${n}`, `${name} is ${reject ? 'rejected' : 'valid'}`, () => {
    const id = `world.ptah.${type}`
    const value = JSON.parse(JSON.stringify({ $type: id, ...rec }))
    if (!reject) return void lexicons.assertValidRecord(id, value)
    try {
      lexicons.assertValidRecord(id, value)
    } catch (e) {
      if (!reject.test(e.message)) throw new Error(`rejected for the wrong reason: ${e.message}`)
      return e.message
    }
    return false
  })

// E. Counts
const recordIds = records.map((d) => d.id).sort()
check('E', 'fifteen record types, one defs, one permission set', () =>
  recordIds.length === 15 && files.length === 17 && !get('defs').defs.main && get('authCreativeRecords').defs.main.type === 'permission-set')
check('E', 'permission set lists exactly the record collections', () =>
  isDeepStrictEqual([...get('authCreativeRecords').defs.main.permissions[0].collection].sort(), recordIds))
check('E', 'no document gives another protocol-wide count', () => {
  const docs = execFileSync('git', ['-C', repo, 'ls-files', '*.md'], { encoding: 'utf8' }).trim().split('\n')
  const bad = docs.filter((f) => f !== 'CHANGELOG.md' && !f.startsWith('scripts/'))
    .flatMap((f) => text(f).split('\n').filter((l) => /\b(fourteen|sixteen|all 14|all 16) (record|schemas)/i.test(l)).map(() => f))
  if (bad.length) throw new Error(bad.join(', '))
})

// F. Schema and specification agree
const spec = text('SPECIFICATION.md')
for (const n of [...Object.keys(additions), 'rhyme'])
  check('F', `${n}: spec table matches schema (names, required, known values)`, () => {
    const section = spec.split(/^## /m).find((s) => s.includes(`\`world.ptah.${n}\`\n`))
    const table = section.split('\n### ')[0]
    const row = Object.fromEntries([...table.matchAll(/^\| `(\w+)` \|([^|]*)\|([^|]*)\|(.*)\|$/gm)].map((m) => [m[1], { req: m[3].includes('✦'), desc: m[4] }]))
    const { properties, required } = get(n).defs.main.record
    if (!isDeepStrictEqual(Object.keys(row).sort(), Object.keys(properties).sort())) throw new Error('field names differ')
    for (const [k, v] of Object.entries(properties)) {
      if (row[k].req !== required.includes(k)) throw new Error(`${k}: required marker differs`)
      const kv = v.knownValues ?? v.items?.knownValues
      if (kv && !kv[0].includes('#') && !row[k].desc.includes(kv.map((x) => `\`${x}\``).join(', '))) throw new Error(`${k}: known values differ`)
    }
  })
check('F', 'permittedUses and excludedUses match in CHANGELOG, same order', () =>
  ['permittedUses', 'excludedUses'].every((k) =>
    text('CHANGELOG.md').includes(`\`${k}\` (${props(get('usage'))[k].items.knownValues.map((x) => `\`${x}\``).join(', ')})`)))

// H. Every record in the examples and quickstart is valid and uses only defined fields and known values
const exampleTypes = new Set()
for (const f of ['GETTING_STARTED.md', 'README.md', ...readdirSync(join(repo, 'examples')).filter((x) => x !== 'README.md').map((x) => `examples/${x}`)])
  check('H', `${f}: every record conforms to its schema`, () => {
    const t = text(f)
    const blocks = [...t.matchAll(/```json\n([\s\S]*?)```/g), ...t.matchAll(/-d '(\{[\s\S]*?\n\s*\})'/g)].map((m) => JSON.parse(m[1]))
    for (const b of blocks) {
      const rec = b.record ?? b
      const { properties } = lex[rec.$type].defs.main.record
      if (f.startsWith('examples/')) exampleTypes.add(rec.$type)
      lexicons.assertValidRecord(rec.$type, rec)
      const walk = (value, shape, path) => {
        for (const [k, v] of Object.entries(value)) {
          if (k === '$type') continue
          if (!shape[k]) throw new Error(`${path}: unknown field ${k}`)
          if (shape[k].knownValues && !shape[k].knownValues.includes(v)) throw new Error(`${path}: ${k} is not a known value: ${v}`)
          const ref = shape[k].ref ?? shape[k].items?.ref
          if (ref?.startsWith('#')) for (const x of [v].flat()) walk(x, lex[rec.$type].defs[ref.slice(1)].properties, `${path}.${k}`)
        }
      }
      walk(rec, properties, rec.$type)
    }
    return `${blocks.length} records`
  })
check('H', 'examples show every record type except cadence and rhyme', () =>
  isDeepStrictEqual([...exampleTypes].sort(), recordIds.filter((x) => !/cadence|rhyme/.test(x))))

// G. Lint and evolution, run side by side
const goat = (...args) => new Promise((res) =>
  execFile('goat', ['lex', ...args], { cwd: repo, timeout: 50_000 }, (err, out, stderr) =>
    res({ code: err ? err.code ?? 'timeout' : 0, out: out + stderr })))
const baseDir = process.env.PTAH_BASE_LEXICONS // optional: directory holding the baseline lexicons
const [lint, breaking, baseLint] = await Promise.all([
  goat('lint', 'lexicons'),
  goat('breaking', 'lexicons'),
  baseDir ? goat('lint', '--lexicons-dir', baseDir, baseDir) : null,
])
const findings = (o) => {
  const m = {}
  let cur
  for (const l of o.split('\n')) {
    const f = l.match(/(world\.ptah\.\w+)\.json/)
    if (f) m[(cur = f[1])] = []
    else if (cur && /^\s+\[/.test(l)) m[cur].push(l.trim())
  }
  for (const k in m) m[k].sort() // goat prints findings in random order
  return m
}
const now_ = findings(lint.out)
check('G', 'lint: both new files are clean', () =>
  ['rhyme', 'authCreativeRecords'].every((n) => now_[`world.ptah.${n}`]?.length === 0))
if (baseLint) {
  const was = findings(baseLint.out)
  check('G', 'lint: existing files have the same findings as the baseline', () =>
    Object.keys(was).length === 15 && Object.keys(was).every((k) => isDeepStrictEqual(was[k], now_[k])))
}
note('G', `goat lex lint exit ${lint.code}`, `${Object.values(now_).flat().length} findings, listed below`)
check('G', 'evolution check reached the network and found nothing breaking', () => {
  // goat exits 0 when DNS fails and every schema is skipped, so require the compared schemas by name.
  if (breaking.code !== 0 || /did not resolve/.test(breaking.out)) throw new Error(breaking.out.trim())
  return breaking.out.trim().replace(/\s*\n\s*/g, ', ') || 'no schema differs from the network'
})

const cell = (s) => String(s).replace(/\|/g, '\\|')
const failed = rows.filter((r) => r[2] === 'FAIL').length
const table = ['| Check | Assertion | Result | Detail |', '|---|---|---|---|', ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`)].join('\n')
const pre = Object.entries(now_).filter(([, v]) => v.length).map(([k, v]) => `- \`${k}\`: ${v.join('; ')}`).join('\n')
console.log(`${table}\n\n${failed} failed`)
writeFileSync(join(repo, 'scripts/verify-additions.md'),
  `# Verification: Ptah 1.1 additions\n\nWritten by \`scripts/verify-additions.mjs\`. Baseline: \`${BASE}\`. ${rows.filter((r) => r[2] === 'pass').length} passed, ${failed} failed.\n\n${table}\n\n## Pre-existing lint findings\n\nThese are in lines published before this build and were left alone.\n\n${pre}\n`)
process.exit(failed ? 1 : 0)
