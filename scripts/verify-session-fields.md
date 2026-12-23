# Verification: Ptah 1.2 session fields

Written by `scripts/verify-session-fields.mjs`. Baseline: `45317ee`. 71 passed, 0 failed.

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
| B | log: baseline plus listed additions only | pass |  |
| B | origin: baseline plus listed additions only | pass |  |
| B | rhyme: byte-identical to the baseline | pass |  |
| B | template: byte-identical to the baseline | pass |  |
| B | trace: byte-identical to the baseline | pass |  |
| B | usage: baseline plus listed additions only | pass |  |
| B | version: byte-identical to the baseline | pass |  |
| B | world: byte-identical to the baseline | pass |  |
| C | 15 record schemas, defs and strongRef load together | pass |  |
| D1 | Log, 1.1 shape is valid | pass |  |
| D2 | Log: three marks, two files, all three stated-owner lists is valid | pass |  |
| D3 | Log: mark with every optional field is valid | pass |  |
| D4 | Log: mark with no key is rejected | pass | Record/marks/0 must have the property "key" |
| D5 | Log: mark with no offsetMs is rejected | pass | Record/marks/0 must have the property "offsetMs" |
| D6 | Log: mark with offsetMs -1 is rejected | pass | Record/marks/0/offsetMs can not be less than 0 |
| D7 | Log: file with no fingerprint is rejected | pass | Record/files/0 must have the property "fingerprint" |
| D8 | Log: file whose uri is not a URI is rejected | pass | Record/files/0/uri must be a uri |
| D9 | Log: file whose role is outside the known values is valid | pass |  |
| D10 | Origin, 1.1 shape is valid | pass |  |
| D11 | Origin: composition share in one part, two-entry chain is valid | pass |  |
| D12 | Origin: targetPart of 65 bytes is rejected | pass | Record/targetPart must not be longer than 64 characters |
| D13 | Usage, 1.1 shape is valid | pass |  |
| D14 | Usage: recording and video granted is valid | pass |  |
| E | fifteen record types, one defs, one permission set | pass |  |
| E | permission set lists exactly the record collections | pass |  |
| E | usage.rightsGranted and origin.rights carry the same list, same order | pass |  |
| E | both specification rows and the changelog carry that list, same order | pass |  |
| E | README.md: every count is as it was | pass |  |
| E | SPECIFICATION.md: every count is as it was | pass |  |
| E | ROADMAP.md: every count is as it was | pass |  |
| E | CHANGELOG.md: every count is as it was | pass |  |
| F | usage: spec table matches schema (names, types, required, known values, limits) | pass | 18 fields |
| F | log: spec table matches schema (names, types, required, known values, limits) | pass | 20 fields |
| F | log#mark: spec table matches schema | pass | 8 fields |
| F | log#fileItem: spec table matches schema | pass | 6 fields |
| F | origin: spec table matches schema (names, types, required, known values, limits) | pass | 12 fields |
| H | GETTING_STARTED.md: every record conforms to its schema | pass | 7 records |
| H | README.md: every record conforms to its schema | pass | 1 records |
| H | examples/blacksky-spades.md: every record conforms to its schema | pass | 11 records |
| H | examples/mcu.md: every record conforms to its schema | pass | 14 records |
| H | examples/renaissance.md: every record conforms to its schema | pass | 19 records |
| H | examples/shattered-reach.md: every record conforms to its schema | pass | 10 records |
| G | lint: every file has the same findings as the 1.1 baseline | pass | 35 findings, all pre-existing |
| G | evolution check reached the network and found nothing breaking | pass | 🟢 world.ptah.log, 🟢 world.ptah.origin, 🟢 world.ptah.usage |

## Publication

Published December 23, 2026 with `goat lex publish --update` from `did:plc:l45z35sxxjuobp5q65a5vu22`. The three updated schemas were then resolved from the network and compared with their local files; the rest were compared with `goat lex status`.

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
| `world.ptah.log` | updated | yes |
| `world.ptah.origin` | updated | yes |
| `world.ptah.rhyme` | unchanged | yes |
| `world.ptah.template` | unchanged | yes |
| `world.ptah.trace` | unchanged | yes |
| `world.ptah.usage` | updated | yes |
| `world.ptah.version` | unchanged | yes |
| `world.ptah.world` | unchanged | yes |
