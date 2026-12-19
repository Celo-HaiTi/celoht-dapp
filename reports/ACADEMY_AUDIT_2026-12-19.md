# CeloHT Academy audit — 2026-12-19

## Executive result

This is a deterministic structural and provenance inventory, not an academic or linguistic judgment. No 100-point scores are assigned. A lesson is not considered authored, translated professionally, academically reviewed, approved, published, or certificate-eligible solely because it renders or passes a mechanical structure check.

- Catalog dimensions: 60 courses, 12 categories, 3640 lesson positions, and 18200 lesson-language editions.
- 59 courses contain 60 lesson positions. The exceptional catalog shape is listed below; the total is 40 positions above the 60 × 60 guideline pattern.
- Declared course translation coverage: 0 of 60 courses. Declared professional-review coverage: 0 of 60 courses.
- Academically approved or published lesson pages in the source catalog: 0 recorded.
- Lesson-level content versions, difficulty levels, approval records, and evidence-backed scores are not represented in the lesson schema.

## Catalog categories

| Category | Courses | Lesson positions |
|---|---:|---:|
| analysis | 2 | 120 |
| compliance | 2 | 120 |
| cryptocurrency | 10 | 640 |
| defi | 4 | 240 |
| financial-literacy | 3 | 180 |
| fintech | 6 | 360 |
| fraud | 5 | 300 |
| income | 5 | 300 |
| investment | 5 | 300 |
| payments | 4 | 240 |
| security | 4 | 240 |
| trading | 10 | 600 |

## Five-language structural inventory

All 3640 positions render an edition in each supported language. This is availability of generated or source-registered output, not proof of complete translation or approval.

| Language | Rendered lessons | Known template-generated | Fallback-generated | Source-registered, provenance unverified | Lessons with 10+ questions | Pages with objectives | Pages with exercises | Pages with examples | Pages with page references | Approved/published pages | Translation declared | Professional review declared |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ht | 3640 | 0 | 3631 | 9 | 9 | 42 | 18200 | 20 | 45 | 0 | 0 | 0 |
| en | 3640 | 2975 | 0 | 665 | 3640 | 18197 | 18200 | 17774 | 18200 | 0 | 0 | 0 |
| es | 3640 | 0 | 3633 | 7 | 7 | 32 | 18200 | 14 | 35 | 0 | 0 | 0 |
| fr | 3640 | 0 | 3634 | 6 | 6 | 27 | 18200 | 11 | 30 | 0 | 0 | 0 |
| pt-BR | 3640 | 0 | 3634 | 6 | 6 | 27 | 18200 | 11 | 30 | 0 | 0 | 0 |

Known template-generated records are identified by inspecting explicit source builders: `buildCourseLessons()` and the Blockchain Foundations chapter/theme expansion. This is a conservative lower bound; the remaining source-registered records have no machine-readable human-authorship or editor provenance and are therefore reported as unverified, not as human-authored.

Structural question counts do not measure whether questions are distinct, lesson-specific, academically valid, or appropriately translated. Page reference counts and URL shape checks do not establish that a source is reachable, current, authoritative for the claim, or translated with its edition.

## Catalog exceptions

- `crypto-blockchain-foundations`: 100 lesson positions across 20 chapters.

The current guideline's 60-lesson-per-course statement is therefore not an accurate description of the shipped catalog. Do not remove the additional positions as part of this audit; that would be a destructive content change.

## Quality and governance findings

1. The runtime marks every English lesson position as `authored` when a registry record exists. At least 2975 of those records are assembled by explicit code templates and are separately identified in the lesson-level CSV; the runtime flag is not an authorship record.
2. The known code builders set page editorial state to `research_completed`, but the builder output has no reviewer identity, review date, content version, evidence, or approval record. This state is not accepted as academic approval.
3. Most non-English positions use generated fallback content. Only a small number have source-registry entries; no course declares any of the five language editions complete or professionally reviewed.
4. The current content audit and its tests treat registry presence as sufficient to enter the “authored” branch. They verify measurable structure and gates, but not factual accuracy, source relevance, translation fluency, lesson uniqueness, or pedagogical effectiveness.
5. The per-lesson model has no difficulty field or content-version field. Review records are course-level browser storage, with reviewer names entered as text; they are not immutable, server-authoritative, or tied to a lesson version.
6. Student progress, bookmarks, notes, and assessment answers are browser-stored. Existing backend sync is not verified for the current slug-based catalog IDs. Durable student records, server-side scoring, and verified certificate issuance remain unproven.
7. The app is a static Next.js export. Review governance, student records, role enforcement, and certificate issuance require the canonical backend/Supabase implementation; those repositories are not present in this checkout. A prior live backend health check returned 503 because `rateLimitStore` was unavailable.
8. The UI translation dictionaries have explicit matching keys across all five languages, and the targeted i18n tests pass. Those checks cover dictionary parity and selected routes; they do not prove every rendered screen or all lesson prose is free of untranslated fragments.
9. Prior read-only chain inspection found Celo Sepolia chain ID 11142220 and bytecode at configured contract addresses. No wallet signature, transaction, or user-owned chain record was created or verified as part of this catalog audit.

## Tests and scope

- `node --test tests/academy-content-quality.test.mjs tests/academy-lesson-engine.test.mjs tests/academy-catalog.test.mjs tests/i18n.test.mjs`: 95 passed, 0 failed.
- These tests provide structural regression evidence only. In particular, names or assertions that call registry-backed outputs “authored” or “researched” do not independently verify human authorship or academic review.
- This report does not verify claims against all external references, run human linguistic or pedagogical review, query private student records, or attest to production deployment of changes from this initiative.

## Deliverable files

- [Course-by-course audit](./academy-course-audit-2026-12-19.csv): one row per course, with lesson and language aggregates.
- [Lesson-by-lesson audit](./academy-lesson-audit-2026-12-19.csv): one row per lesson-language edition (18200 rows).
- [Language summary](./academy-language-summary-2026-12-19.csv): aggregate structural metrics.
- Re-run with `npm run academy:audit`. The report records structure and source metadata only; it deliberately does not assign academic scores or fabricate approvals.
