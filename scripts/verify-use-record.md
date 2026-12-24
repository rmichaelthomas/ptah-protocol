# Verification: Ptah 1.4 use record

Written by `scripts/verify-use-record.mjs`. Baseline: `c90e625`. 64 passed, 0 failed.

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
| B | same seventeen files as the baseline | pass |  |
| B | action: byte-identical to the baseline | pass |  |
| B | authCreativeRecords: byte-identical to the baseline | pass |  |
| B | cadence: byte-identical to the baseline | pass |  |
| B | character: byte-identical to the baseline | pass |  |
| B | collection: byte-identical to the baseline | pass |  |
| B | defs: byte-identical to the baseline | pass |  |
| B | event: byte-identical to the baseline | pass |  |
| B | flax: byte-identical to the baseline | pass |  |
| B | location: byte-identical to the baseline | pass |  |
| B | log: byte-identical to the baseline | pass |  |
| B | origin: byte-identical to the baseline | pass |  |
| B | rhyme: baseline plus listed additions only | pass |  |
| B | template: byte-identical to the baseline | pass |  |
| B | trace: baseline plus listed additions only | pass |  |
| B | usage: byte-identical to the baseline | pass |  |
| B | version: byte-identical to the baseline | pass |  |
| B | world: byte-identical to the baseline | pass |  |
| C | 15 record schemas, defs and strongRef load together | pass |  |
| D1 | Trace, 1.3 shape is valid | pass |  |
| D2 | Trace: rights and derivedWorkAddress is valid | pass |  |
| D3 | Trace: derivedWorkAddress that is not a URI is rejected | pass | Record/derivedWorkAddress must be a uri |
| D4 | Trace: derivedWorkAddress and no derivedWork is rejected | pass | Record must have the property "derivedWork" |
| D5a | Rhyme, 1.1 shape: record likened to account is valid | pass |  |
| D5b | Rhyme, 1.1 shape: record likened to external target is valid | pass |  |
| D6 | Rhyme: reference is a nameTarget is valid | pass |  |
| D7 | Rhyme: nameTarget with no name is rejected | pass | Record/reference must have the property "name" |
| D8 | Rhyme: externalTarget with no uri is rejected | pass | Record/reference must have the property "uri" |
| E | fifteen record types, one defs, one permission set | pass |  |
| E | permission set lists exactly the record collections | pass |  |
| E | usage.rightsGranted, origin.rights and trace.rights carry the same list, same order | pass |  |
| E | all three specification rows and the changelog carry that list, same order | pass |  |
| E | README.md: every count is as it was | pass |  |
| E | SPECIFICATION.md: every count is as it was | pass |  |
| E | ROADMAP.md: every count is as it was | pass |  |
| E | CHANGELOG.md: every count is as it was | pass |  |
| F | trace: spec table matches schema (names, types, required, known values, limits) | pass | 12 fields |
| F | rhyme: spec table matches schema (names, types, required, known values, limits) | pass | 8 fields |
| F | rhyme: target objects table matches the schema, field by field | pass | 5 fields |
| H | GETTING_STARTED.md: every record conforms to its schema | pass | 7 records |
| H | README.md: every record conforms to its schema | pass | 1 records |
| H | examples/blacksky-spades.md: every record conforms to its schema | pass | 11 records |
| H | examples/mcu.md: every record conforms to its schema | pass | 14 records |
| H | examples/renaissance.md: every record conforms to its schema | pass | 19 records |
| H | examples/shattered-reach.md: every record conforms to its schema | pass | 10 records |
| G | lint: every file has the same findings as the 1.1 baseline | pass | 35 findings, all pre-existing |
| G | evolution check reached the network and found nothing breaking | pass | 🟢 world.ptah.rhyme, 🟢 world.ptah.trace |

## Publication

Published December 23, 2026 with `goat lex publish --update` from `did:plc:l45z35sxxjuobp5q65a5vu22`. The two updated schemas were then resolved from the network and compared with their local files; the rest were compared with `goat lex status`. The local DNS server was not answering, so the network checks and the publish used goat v0.2.3 rebuilt to ask 1.1.1.1 instead; nothing else in it was changed.

| Schema | Action | Network matches local |
|---|---|---|
| `world.ptah.action` | unchanged | yes |
| `world.ptah.authCreativeRecords` | unchanged | yes |
| `world.ptah.cadence` | unchanged | yes |
| `world.ptah.character` | unchanged | yes |
| `world.ptah.collection` | unchanged | yes |
| `world.ptah.defs` | unchanged | yes |
| `world.ptah.event` | unchanged | yes |
| `world.ptah.flax` | unchanged | yes |
| `world.ptah.location` | unchanged | yes |
| `world.ptah.log` | unchanged | yes |
| `world.ptah.origin` | unchanged | yes |
| `world.ptah.rhyme` | updated | yes |
| `world.ptah.template` | unchanged | yes |
| `world.ptah.trace` | updated | yes |
| `world.ptah.usage` | unchanged | yes |
| `world.ptah.version` | unchanged | yes |
| `world.ptah.world` | unchanged | yes |
