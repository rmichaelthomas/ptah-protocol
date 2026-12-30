# Changelog

All notable changes to the Ptah Protocol are documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [Unreleased]

### Added

- `world.ptah.log` — `logType` values `music`, `talk` and `djSet`, and on a mark, optional `performedBy` and `label`, so a DJ set can name the artist and label of each track.
- `world.ptah.trace` — optional `rights` (`recording`, `composition`, `video`), so a recorded use can say which rights it drew on, and optional `derivedWorkAddress`, a public address for a derived work that lives outside the network.
- `world.ptah.rhyme` — a fourth target, `nameTarget`, for a work or artist the claimant can name but cannot point to.
- `world.ptah.usage` — optional `workParts`, so terms can cover single parts of a work, such as some songs of a session and not others.
- `world.ptah.trace` — optional `sourceParts`, so a recorded use can say which parts of the source were used.
- `world.ptah.origin` — `contributionType` values `writer`, `publisher`, `owner`, `videographer`.
- `world.ptah.log` — optional `recordingBy`, a stated name for whoever recorded the sound and has no account.
- `world.ptah.usage` — `video` joins `recording` and `composition` as a value of `rightsGranted`.
- `world.ptah.log` — optional `marks` (named points inside a work, each with stated writers, publishers, societies, a work code and a recording code) and `files` (outside files with their fingerprints), plus stated owner names `recordingOwnedBy`, `videoOwnedBy` and `videoBy` for people with no account.
- `world.ptah.origin` — optional `rights` (`recording`, `composition`, `video`) and `targetPart`, so a contributor can claim a share of one right in one part of a work.
- `world.ptah.rhyme` — signed resemblance claims. One person's judgement that a work or artist is like another, with no claim of derivation or rights. The one core record whose world reference is optional. Brings the protocol to fifteen record types plus shared `defs`; earlier counts included `defs`.
- `world.ptah.usage` — six optional fields: `licenseeDID`, `coGrantors`, `rightsGranted` (`recording`, `composition`), `permittedUses` (`livestream`, `onDemandVideo`, `compilation`, `clip`, `podcast`, `audiovisual`, `broadcast`, `promotional`, `brandedContent`), `excludedUses` (`aiTraining`, `voiceCloning`, `advertising`, `political`, `brandedContent`, `standaloneRelease`, `ownershipClaim`), `termsUri`.
- `world.ptah.trace` — `use` relationship value and optional `usageReference`, pinning the exact terms a work relies on.
- `world.ptah.log`, `world.ptah.event` — optional `sameAs` links to the same work or event elsewhere.
- `world.ptah.origin` — `contributionType` values `performer`, `producer`, `engineer`, `host`, `sponsor`.
- `world.ptah.authCreativeRecords` — a permission set covering all record collections.
- A Flax record in the RENAISSANCE example.
- `world.ptah.cadence` — temporal orchestration primitive (15th record type). Controls when and how works surface: release schedules, gated access, sequential unlocks, ritualized drops. Supports RRULE scheduling, audience tiering, unlock conditions, and multi-surface channel hints.
- Four complete example world chains: RENAISSANCE (hip-hop collective), MCU (franchise universe), Blacksky Spades (competitive tournament), The Shattered Reach (tabletop RPG campaign).
- `GLOSSARY.md` — terms from protocol infrastructure, world-building, and competitive play.
- `ROADMAP.md` — current development status and planned next steps.
- `SPECIFICATION.md` — field-level reference for all fifteen record types.
- `GETTING_STARTED.md` — five-minute quickstart guide: declare participation, create a world, create a character, create an action.
- Domain, DNS TXT record for lexicon resolution, Blacksky account, and website at [ptah.world](https://ptah.world).

### Changed

- All schemas promoted from `world.ptah.temp.*` to production `world.ptah.*` namespace.
- Production schemas published to the ATProto network as `com.atproto.lexicon.schema` records under `did:plc:l45z35sxxjuobp5q65a5vu22`.
- Examples updated from Hamlet/Gatsby to RENAISSANCE and MCU for production v2.
- Examples split from a single file into individual world files in `examples/`.

### Fixed

- Example and quickstart records now conform to the schemas: `sourceType` uses the `world.ptah.defs` tokens, over-length strings are shortened, and fields the schemas do not define are removed or renamed.
- Record type counts corrected across the documentation. Earlier counts included `defs`.
- Reading instructions in `GETTING_STARTED.md` point at the PDS that hosts the records.
- Required fields documentation clarified across record types.
- Author profile and account links updated to Blacksky community.

---

## [0.1.0] — Initial Release

### Added

- Fourteen initial record types defined as ATProto Lexicon JSON: `world`, `character`, `template`, `action`, `event`, `log`, `origin`, `location`, `collection`, `trace`, `usage`, `version`, `flax`, and shared `defs`.
- Schemas published to the ATProto network under initial `world.ptah.temp.*` namespace.
- README with full record type documentation and design principles.
