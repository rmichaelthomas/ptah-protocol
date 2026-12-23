# Verification: Ptah 1.1 additions

Written by `scripts/verify-additions.mjs`. Baseline: `5ecdcd8`. 69 passed, 0 failed.

| Check | Assertion | Result | Detail |
|---|---|---|---|
| A | world.ptah.action.json parses, id matches filename | pass |  |
| A | world.ptah.authCreativeRecords.json parses, id matches filename | pass |  |
| A | world.ptah.cadence.json parses, id matches filename | pass |  |
| A | world.ptah.character.json parses, id matches filename | pass |  |
| A | world.ptah.collection.json parses, id matches filename | pass |  |
| A | world.ptah.defs.json parses, id matches filename | pass |  |
| A | world.ptah.event.json parses, id matches filename | pass |  |
| A | world.ptah.flax.json parses, id matches filename | pass |  |
| A | world.ptah.location.json parses, id matches filename | pass |  |
| A | world.ptah.log.json parses, id matches filename | pass |  |
| A | world.ptah.origin.json parses, id matches filename | pass |  |
| A | world.ptah.rhyme.json parses, id matches filename | pass |  |
| A | world.ptah.template.json parses, id matches filename | pass |  |
| A | world.ptah.trace.json parses, id matches filename | pass |  |
| A | world.ptah.usage.json parses, id matches filename | pass |  |
| A | world.ptah.version.json parses, id matches filename | pass |  |
| A | world.ptah.world.json parses, id matches filename | pass |  |
| B | action: unchanged | pass |  |
| B | cadence: unchanged | pass |  |
| B | character: unchanged | pass |  |
| B | collection: unchanged | pass |  |
| B | defs: unchanged | pass |  |
| B | event: baseline plus listed additions only | pass |  |
| B | flax: unchanged | pass |  |
| B | location: unchanged | pass |  |
| B | log: baseline plus listed additions only | pass |  |
| B | origin: baseline plus listed additions only | pass |  |
| B | template: unchanged | pass |  |
| B | trace: baseline plus listed additions only | pass |  |
| B | usage: baseline plus listed additions only | pass |  |
| B | version: unchanged | pass |  |
| B | world: unchanged | pass |  |
| C | 15 record schemas, defs and strongRef load together | pass |  |
| C | permission set loads in @atproto/lexicon | info | yes |
| D1 | Rhyme: record likened to external target, aspect, basisReference is valid | pass |  |
| D2 | Rhyme: account likened to account, nothing optional is valid | pass |  |
| D3 | Rhyme with no reference is rejected | pass | Record must have the property "reference" |
| D4 | Rhyme whose external target has no name is rejected | pass | Record/reference must have the property "name" |
| D5 | Usage, old shape is valid | pass |  |
| D6 | Usage: open offer is valid | pass |  |
| D7 | Usage: named grant is valid | pass |  |
| D8 | Usage whose licenseeDID is not a DID is rejected | pass | Record/licenseeDID must be a valid did |
| D9 | Trace, old shape is valid | pass |  |
| D10 | Trace: use, with usageReference is valid | pass |  |
| D11a | Log, old shape is valid | pass |  |
| D11b | Log with sameAs is valid | pass |  |
| D12a | Event, old shape is valid | pass |  |
| D12b | Event with sameAs is valid | pass |  |
| D13a | Origin, old shape is valid | pass |  |
| D13b | Origin: sponsor is valid | pass |  |
| E | fifteen record types, one defs, one permission set | pass |  |
| E | permission set lists exactly the record collections | pass |  |
| E | no document gives another protocol-wide count | pass |  |
| F | usage: spec table matches schema (names, required, known values) | pass |  |
| F | trace: spec table matches schema (names, required, known values) | pass |  |
| F | log: spec table matches schema (names, required, known values) | pass |  |
| F | event: spec table matches schema (names, required, known values) | pass |  |
| F | origin: spec table matches schema (names, required, known values) | pass |  |
| F | rhyme: spec table matches schema (names, required, known values) | pass |  |
| F | permittedUses and excludedUses match in CHANGELOG, same order | pass |  |
| H | GETTING_STARTED.md: every record conforms to its schema | pass | 7 records |
| H | README.md: every record conforms to its schema | pass | 1 records |
| H | examples/blacksky-spades.md: every record conforms to its schema | pass | 11 records |
| H | examples/mcu.md: every record conforms to its schema | pass | 14 records |
| H | examples/renaissance.md: every record conforms to its schema | pass | 19 records |
| H | examples/shattered-reach.md: every record conforms to its schema | pass | 10 records |
| H | examples show every record type except cadence and rhyme | pass |  |
| G | lint: both new files are clean | pass |  |
| G | lint: existing files have the same findings as the baseline | pass |  |
| G | goat lex lint exit 255 | info | 35 findings, listed below |
| G | evolution check reached the network and found nothing breaking | pass | 🟢 world.ptah.event, 🟢 world.ptah.log, 🟢 world.ptah.origin, 🟢 world.ptah.trace, 🟢 world.ptah.usage |

## Pre-existing lint findings

These are in lines published before this build and were left alone.

- `world.ptah.action`: [large-string]: large max length; [unlimited-string]: no max length; [unlimited-string]: no max length
- `world.ptah.cadence`: [unlimited-string]: no max length; [unlimited-string]: no max length; [unlimited-string]: no max length; [unlimited-string]: no max length; [unlimited-string]: no max length
- `world.ptah.character`: [unlimited-string]: no max length; [unlimited-string]: no max length; [unlimited-string]: no max length
- `world.ptah.collection`: [unlimited-string]: no max length; [unlimited-string]: no max length
- `world.ptah.event`: [unlimited-string]: no max length; [unlimited-string]: no max length; [unlimited-string]: no max length
- `world.ptah.location`: [unlimited-string]: no max length; [unlimited-string]: no max length
- `world.ptah.log`: [large-string]: large max length; [unlimited-string]: no max length; [unlimited-string]: no max length
- `world.ptah.origin`: [unlimited-string]: no max length; [unlimited-string]: no max length; [unlimited-string]: no max length
- `world.ptah.template`: [unlimited-string]: no max length; [unlimited-string]: no max length; [unlimited-string]: no max length; [unlimited-string]: no max length
- `world.ptah.trace`: [unlimited-string]: no max length; [unlimited-string]: no max length
- `world.ptah.usage`: [unlimited-string]: no max length
- `world.ptah.version`: [unlimited-string]: no max length
- `world.ptah.world`: [unlimited-string]: no max length; [unlimited-string]: no max length; [unlimited-string]: no max length

## Publication

Published December 23, 2026 with `goat lex publish` from `did:plc:l45z35sxxjuobp5q65a5vu22`. Each schema was then resolved from the network and compared with its local file.

| Schema | Action | Network matches local |
|---|---|---|
| `world.ptah.action` | unchanged | yes |
| `world.ptah.authCreativeRecords` | published | yes |
| `world.ptah.cadence` | unchanged | yes |
| `world.ptah.character` | unchanged | yes |
| `world.ptah.collection` | unchanged | yes |
| `world.ptah.defs` | unchanged | yes |
| `world.ptah.event` | updated | yes |
| `world.ptah.flax` | unchanged | yes |
| `world.ptah.location` | unchanged | yes |
| `world.ptah.log` | updated | yes |
| `world.ptah.origin` | updated | yes |
| `world.ptah.rhyme` | published | yes |
| `world.ptah.template` | unchanged | yes |
| `world.ptah.trace` | updated | yes |
| `world.ptah.usage` | updated | yes |
| `world.ptah.version` | unchanged | yes |
| `world.ptah.world` | unchanged | yes |
