// Verification for the Ptah 1.3 part pointers. Not product code; no maintenance expected.
// Run from a directory with @atproto/lexicon installed:
//   node /path/to/repo/scripts/verify-part-pointers.mjs /path/to/repo
import { execFile, execFileSync } from 'node:child_process'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'
import { isDeepStrictEqual } from 'node:util'

const { Lexicons } = createRequire(join(process.cwd(), 'x.js'))('@atproto/lexicon')
const repo = resolve(process.argv[2] ?? '.')
// The build merges and deletes its branch, so the baseline is the commit, not `main`.
const BASE = '33f9c39'
const dir = join(repo, 'lexicons')
const text = (f) => readFileSync(join(repo, f), 'utf8')
const git = (...args) => execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8' })

const rows = []
const check = (id, name, fn) => {
  try {
    const r = fn()
    rows.push([id, name, r === false ? 'FAIL' : 'pass', typeof r === 'string' ? r : ''])
  } catch (e) {
    rows.push([id, name, 'FAIL', String(e.message).split('\n')[0]])
  }
}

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
const ROLES = ['writer', 'publisher', 'owner', 'videographer']
// `mark` and `fileItem` are from 1.2; check F still compares their tables.
const subTables = { log: ['mark', 'fileItem'] }
const additions = {
  usage: { props: ['workParts'] },
  trace: { props: ['sourceParts'] },
  log: { props: ['recordingBy'] },
  origin: { props: [], roles: ROLES },
}
check('B', 'same seventeen files as the baseline', () =>
  isDeepStrictEqual(files, git('ls-tree', '--name-only', `${BASE}:lexicons`).trim().split('\n').sort()))
for (const f of files) {
  const n = f.slice('world.ptah.'.length, -'.json'.length)
  const was = git('show', `${BASE}:lexicons/${f}`)
  const a = additions[n]
  if (!a) {
    check('B', `${n}: byte-identical to the baseline`, () => text(`lexicons/${f}`) === was)
    continue
  }
  check('B', `${n}: baseline plus listed additions only`, () => {
    const d = structuredClone(get(n))
    for (const k of a.props) {
      if (!(k in props(d))) throw new Error(`missing ${k}`)
      delete props(d)[k]
    }
    if (a.roles && !isDeepStrictEqual(props(d).contributionType.knownValues.splice(-a.roles.length), a.roles)) throw new Error('added roles differ')
    return isDeepStrictEqual(d, JSON.parse(was))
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
  // Lexicons rewrites local refs in what it is given, so hand it copies.
  lexicons = new Lexicons(structuredClone([...records, get('defs'), strongRef]))
})

// D. Records behave
const did = 'did:plc:aaaaaaaaaaaaaaaaaaaaaaaa'
const at = (c) => `at://${did}/world.ptah.${c}/3kaaaaaaaaa2a`
const now = '2026-12-23T00:00:00.000Z'
const cid = 'bafyreidfayvfuwqa7qlnopdjiqrxzs6blmoeu4rujcjtnci5beludirz2a'
const long = 'a'.repeat(65)
const own = { creatorDID: did, worldReference: at('world'), createdAt: now }
const usage = { ...own, workReference: at('log'), allowCommercial: true, rightsGranted: ['recording', 'video'] }
const trace = { ...own, sourceWork: at('log'), derivedWork: at('collection'), relationship: 'use', usageReference: { uri: at('usage'), cid } }
const file = (role) => ({ role, uri: `https://example.com/master-${role}`, fingerprint: 'a'.repeat(64) })
const log = {
  ...own, title: 'Session',
  marks: [{ key: 's1', offsetMs: 0, writtenBy: ['A Writer'] }, { key: 's2', offsetMs: 180000 }, { key: 's3', offsetMs: 400000 }],
  files: [file('picture'), file('sound')],
  recordingOwnedBy: ['An Owner'], videoOwnedBy: ['An Owner'], videoBy: ['A Camera Operator'],
}
const origin = { contributorDID: did, worldReference: at('world'), createdAt: now, targetReference: at('log'), contributionType: 'performer', splitPercentage: 5000, rights: ['recording'], targetPart: 's1' }
// Rejections must fail for the intended reason, so each names what the error has to mention.
const cases = [
  [1, 'Usage, 1.2 shape', 'usage', usage],
  [2, 'Usage: two workParts', 'usage', { ...usage, workParts: ['s1', 's3'] }],
  [3, 'Usage: workParts entry of 65 bytes', 'usage', { ...usage, workParts: [long] }, /workParts\/0.*64/],
  [4, 'Trace, 1.1 shape', 'trace', trace],
  [5, 'Trace: one sourceParts entry', 'trace', { ...trace, sourceParts: ['s2'] }],
  [6, 'Trace: sourceParts entry of 65 bytes', 'trace', { ...trace, sourceParts: [long] }, /sourceParts\/0.*64/],
  [7, 'Log, 1.2 shape', 'log', log],
  [8, 'Log: recordingBy', 'log', { ...log, recordingBy: ['A Recordist'] }],
  [9, 'Origin, 1.2 shape', 'origin', origin],
  [10, 'Origin: writer, composition share in one part', 'origin', { ...origin, contributionType: 'writer', rights: ['composition'] }],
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

check('D11', 'Joined set: Usage, Trace and Origin are valid and point only at keys in the Log', () => {
  const set = { log, usage: { ...usage, workParts: ['s1', 's3'] }, trace: { ...trace, sourceParts: ['s1'] }, origin: { ...origin, targetPart: 's1' } }
  for (const [n, rec] of Object.entries(set)) lexicons.assertValidRecord(`world.ptah.${n}`, { $type: `world.ptah.${n}`, ...rec })
  if (![set.usage.workReference, set.trace.sourceWork, set.origin.targetReference].every((u) => u === at('log'))) throw new Error('a record points at another work')
  const keys = new Set(set.log.marks.map((m) => m.key))
  return [...set.usage.workParts, ...set.trace.sourceParts, set.origin.targetPart].every((k) => keys.has(k))
})

// E. Counts and lists
const spec = text('SPECIFICATION.md')
const changelog = text('CHANGELOG.md')
const recordIds = records.map((d) => d.id).sort()
const RIGHTS = ['recording', 'composition', 'video']
const ticks = (xs) => xs.map((x) => `\`${x}\``).join(', ')
check('E', 'fifteen record types, one defs, one permission set', () =>
  recordIds.length === 15 && files.length === 17 && !get('defs').defs.main && get('authCreativeRecords').defs.main.type === 'permission-set')
check('E', 'permission set lists exactly the record collections', () =>
  isDeepStrictEqual([...get('authCreativeRecords').defs.main.permissions[0].collection].sort(), recordIds))
check('E', 'usage.rightsGranted and origin.rights carry the same list, same order', () =>
  [props(get('usage')).rightsGranted, props(get('origin')).rights].every((p) => isDeepStrictEqual(p.items.knownValues, RIGHTS)))
check('E', 'both specification rows and the changelog carry that list, same order', () =>
  ['rightsGranted', 'rights'].every((k) => spec.includes(`| \`${k}\` | array of string | | \`knownValues\`: ${ticks(RIGHTS)}. `)) &&
  changelog.includes(`optional \`rights\` (${ticks(RIGHTS)})`))
const countLines = (t) => t.split('\n').filter((l) => /\b(thirteen|fourteen|fifteen|sixteen|1[3-7])(th)? (core )?(record|schema)/i.test(l))
check('E', 'every part key is a string of at most 64 bytes, with no other constraint', () =>
  [get('log').defs.mark.properties.key, props(get('origin')).targetPart, props(get('usage')).workParts.items, props(get('trace')).sourceParts.items]
    .every(({ description, ...s }) => isDeepStrictEqual(s, { type: 'string', maxLength: 64 })))
check('E', 'the changelog lists the four added roles, same order', () => changelog.includes(`\`contributionType\` values ${ticks(ROLES)}.`))
for (const f of ['README.md', 'SPECIFICATION.md', 'ROADMAP.md', 'CHANGELOG.md'])
  check('E', `${f}: every count is as it was`, () => isDeepStrictEqual(countLines(text(f)), countLines(git('show', `${BASE}:${f}`))))

// F. Schema and specification agree
const typeName = (v) =>
  v.type === 'array' ? `array of ${typeName(v.items)}`
    : v.type === 'ref' ? `ref → \`${v.ref}\``
      : v.format ? `${v.type} (${v.format})` : v.type
const compare = (table, { properties, required = [] }) => {
  const row = Object.fromEntries([...table.matchAll(/^\| `(\w+)` \|([^|]*)\|([^|]*)\|(.*)\|$/gm)].map((m) => [m[1], { type: m[2].trim(), req: m[3].includes('✦'), desc: m[4] }]))
  if (!isDeepStrictEqual(Object.keys(row).sort(), Object.keys(properties).sort())) throw new Error('field names differ')
  for (const [k, v] of Object.entries(properties)) {
    if (row[k].type !== typeName(v)) throw new Error(`${k}: type is ${row[k].type}, schema says ${typeName(v)}`)
    if (row[k].req !== required.includes(k)) throw new Error(`${k}: required marker differs`)
    const s = v.items ?? v
    if (s.knownValues && !s.knownValues[0].includes('#') && !row[k].desc.includes(`${ticks(s.knownValues)}.`)) throw new Error(`${k}: known values differ`)
    if (s.maxLength && !row[k].desc.includes(`${s.maxLength.toLocaleString('en-US')} bytes`)) throw new Error(`${k}: byte limit differs`)
    if (s.maxGraphemes && !row[k].desc.includes(`${s.maxGraphemes.toLocaleString('en-US')} graphemes`)) throw new Error(`${k}: grapheme limit differs`)
  }
  return `${Object.keys(row).length} fields`
}
for (const n of Object.keys(additions)) {
  const [table, ...subs] = spec.split(/^## /m).find((s) => s.includes(`\`world.ptah.${n}\`\n`)).split('\n### ')
  check('F', `${n}: spec table matches schema (names, types, required, known values, limits)`, () => compare(table, get(n).defs.main.record))
  for (const d of subTables[n] ?? [])
    check('F', `${n}#${d}: spec table matches schema`, () => compare(subs.find((s) => s.startsWith(`${d} object`)), get(n).defs[d]))
}

// H. Every record in the examples and quickstart is valid and uses only defined fields and known values
for (const f of ['GETTING_STARTED.md', 'README.md', ...readdirSync(join(repo, 'examples')).filter((x) => x !== 'README.md').map((x) => `examples/${x}`)])
  check('H', `${f}: every record conforms to its schema`, () => {
    const t = text(f)
    const blocks = [...t.matchAll(/```json\n([\s\S]*?)```/g), ...t.matchAll(/-d '(\{[\s\S]*?\n\s*\})'/g)].map((m) => JSON.parse(m[1]))
    if (!blocks.length) throw new Error('no records found')
    for (const b of blocks) {
      const rec = b.record ?? b
      lexicons.assertValidRecord(rec.$type, rec)
      const walk = (value, shape, path) => {
        for (const [k, v] of Object.entries(value)) {
          if (k === '$type') continue
          if (!shape[k]) throw new Error(`${path}: unknown field ${k}`)
          const known = shape[k].knownValues ?? shape[k].items?.knownValues
          for (const x of known ? [v].flat() : []) if (!known.includes(x)) throw new Error(`${path}: ${k} is not a known value: ${x}`)
          const ref = shape[k].ref ?? shape[k].items?.ref
          if (ref?.startsWith('#')) for (const x of [v].flat()) walk(x, lex[rec.$type].defs[ref.slice(1)].properties, `${path}.${k}`)
        }
      }
      walk(rec, props(lex[rec.$type]), rec.$type)
    }
    return `${blocks.length} records`
  })

// G. Lint and evolution, run side by side
const goat = (...args) => new Promise((res) =>
  execFile('goat', ['lex', ...args], { cwd: repo, timeout: 50_000 }, (err, out, stderr) =>
    res({ code: err ? err.code ?? 'timeout' : 0, out: out + stderr })))
const [lint, breaking] = await Promise.all([goat('lint', 'lexicons'), goat('breaking', 'lexicons')])
const found = {}
let cur
for (const l of lint.out.split('\n')) {
  const f = l.match(/(world\.ptah\.\w+)\.json/)
  if (f) found[(cur = f[1])] = []
  else if (cur && /^\s+\[/.test(l)) found[cur].push(l.trim())
}
for (const k in found) found[k].sort() // goat prints findings in random order
// The 1.1 results list each file's findings; a file not listed there had none.
const was = Object.fromEntries([...text('scripts/verify-additions.md').matchAll(/^- `(world\.ptah\.\w+)`: (.+)$/gm)].map((m) => [m[1], m[2].split('; ').sort()]))
check('G', 'lint: every file has the same findings as the 1.1 baseline', () => {
  if (Object.keys(found).length !== 17) throw new Error(`lint reported ${Object.keys(found).length} files`)
  for (const k in found) if (!isDeepStrictEqual(found[k], was[k] ?? [])) throw new Error(`${k}: ${found[k].length} findings, baseline ${was[k]?.length ?? 0}`)
  return `${Object.values(found).flat().length} findings, all pre-existing`
})
check('G', 'evolution check reached the network and found nothing breaking', () => {
  // goat exits 0 when DNS fails and every schema is skipped, so say what was compared.
  if (breaking.code !== 0 || /did not resolve/.test(breaking.out)) throw new Error(breaking.out.trim())
  return breaking.out.trim().replace(/\s*\n\s*/g, ', ') || 'no schema differs from the network'
})

const cell = (s) => String(s).replace(/\|/g, '\\|')
const failed = rows.filter((r) => r[2] === 'FAIL').length
const table = ['| Check | Assertion | Result | Detail |', '|---|---|---|---|', ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`)].join('\n')
console.log(`${table}\n\n${failed} failed`)
writeFileSync(join(repo, 'scripts/verify-part-pointers.md'),
  `# Verification: Ptah 1.3 part pointers\n\nWritten by \`scripts/verify-part-pointers.mjs\`. Baseline: \`${BASE}\`. ${rows.length - failed} passed, ${failed} failed.\n\n${table}\n`)
process.exit(failed ? 1 : 0)
