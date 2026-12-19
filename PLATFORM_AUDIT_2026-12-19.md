# CeloHT DApp and Academy — comprehensive audit

**Audit date:** 2026-12-19
**Scope:** Current `celoht-dapp` checkout, configured public Celo Sepolia RPC, public app URL, and public backend health endpoint. This is a source/configuration review, not a penetration test or an audit of the separate backend, database, indexer, or hosting accounts.

## Executive status

**Not ready to claim a complete, academically approved, persistent LMS.** Some frontend learning and wallet features exist, but authoritative academic review, translation sign-off, student records, certificate issuance, and administrative audit history depend on an external backend/database that is not present in this checkout. The live backend health endpoint returned **503** because its rate-limit store was unavailable.

The current catalog has **60 courses and 3,640 lesson positions per language** (18,200 language-position outputs total), which is 40 more positions than the stated 3,600-lesson objective. The 3,640 readable outputs must not be interpreted as 3,640 authored, complete, translated, or approved lessons.

## Verified Academy content and governance

| Measure | Current result |
|---|---:|
| Courses / schools | 60 / 12 |
| Lesson positions per language | 3,640 |
| Courses marked `in_review` / `not_reviewed` | 60 / 60 |
| Courses passing the content publication audit | 0 of 60 |
| Courses declaring a complete translation | 0 of 60 in each language |
| Courses professionally reviewed | 0 of 60 in each language |
| Lesson pages without approved/published editorial status | 18,200 per language |

The content audit's mechanical thresholds report:

| Language | Lessons below 800 words | Pages below 400 words | Lessons missing a qualifying example | Pages without an exercise | Lessons below 10 explained questions | Lessons without references |
|---|---:|---:|---:|---:|---:|---:|
| Haitian Creole | 3,631 | 18,155 | 3,631 | 18,155 | 3,631 | 3,631 |
| English | 0 | 0 | 0 | 0 | 0 | 0 |
| Spanish | 3,633 | 18,165 | 3,633 | 18,165 | 3,633 | 3,633 |
| French | 3,634 | 18,170 | 3,634 | 18,170 | 3,634 | 3,634 |
| Brazilian Portuguese | 3,634 | 18,170 | 3,634 | 18,170 | 3,634 | 3,634 |

Word counts and structural checks do not establish educational accuracy or academic quality. The audit's untranslated-paragraph check only detects exact text matches; a zero there is not proof of complete translation. No language has a professional approval record, and no course passes publication.

The repository has some page-level editorial labels and a local review workspace, but there is no authoritative server-backed lifecycle/audit trail with authenticated reviewer identity, timestamp, content version, notes, explicit approval, and immutable history. Browser `localStorage` is user-editable and cannot establish academic approval. No draft or generated lesson is represented as published by the current course catalog.

## Learning, certificates, and administration

- The Academy UI stores bookmarks, notes, reading/completion state, and assessment answers in browser storage. Those records are device-local and can be altered; they are not a canonical learner transcript.
- Client helpers exist for enrollment, lesson progress, assessment submission, and reading server-issued certificates. The current static catalog uses non-UUID course/lesson identifiers in the enrollment/progress sync paths, so those guarded sync calls do not cover the catalog as configured.
- The backend assessment response is used before course completion is marked locally. The UI now distinguishes a recorded-but-not-passed assessment from an unconfirmed server response and surfaces enrollment/progress sync failures instead of silently discarding them.
- An assessment history UI/API, authoritative chapter completion, eligibility rules enforced end-to-end, and server-side student dashboard persistence were not verified.
- The certificate page reads server-issued certificates and displays the CeloHTEducation contract's eligibility read. This checkout does not implement or verify QR issuance, certificate revocation/verification, or end-to-end academic eligibility.
- The admin page checks a backend profile role for display access, but review changes are saved in browser storage. Server-enforced reviewer assignment, RBAC mutations, and immutable audit events are not implemented here.

## Five-language interface and accessibility

- The five translation dictionaries have matching keys, and current translation/catalog tests pass.
- The changed Academy submission and synchronization messages are localized in Haitian Creole, English, Spanish, French, and Brazilian Portuguese.
- Existing tests check selected UI routes and key sets, not every rendered string on every route. A complete visual/language QA pass is outstanding.
- CeloHT brand-token and existing UI tests pass. This audit did not perform a full assistive-technology or device/browser matrix.

## Web3 and operational checks

- A live read-only request to the configured Celo Sepolia RPC returned **Chain ID 11142220**, block **44,434,821**, and non-empty bytecode for the five configured contracts (Agent Registry, Service Payments, Education, Reforestation, Governance).
- No wallet signature, state-changing transaction, certificate issuance, or transaction-record verification was performed in this audit. Contract code presence alone does not prove all interactions work.
- `https://app.celoht.com/` returned HTTP 200. The GitHub Pages deployment workflow run `50547742392` succeeded for commit `4489920` on 2026-12-19, deploying the source changes in this audit.
- `https://api.celoht.com/api/v1/health` returned HTTP 503. Its response reported database, indexer data, and Celo Sepolia RPC healthy, but `rateLimitStore` unavailable.

## Security, reliability, and data boundary

- Production and full dependency audits report zero vulnerabilities after pinning affected `semver` dependencies to patched versions.
- The frontend is configured for static export and does not contain a canonical Academy database or migration directory. This audit changed **no database objects and no migrations**; no destructive migration was attempted.
- Browser storage is not trusted for reviewer authorization, completion, scores, or certificate eligibility. The official backend must authenticate users, validate/score submissions, enforce ownership and reviewer roles, and persist audit records.
- RLS/policies, backup/restore, monitoring, rate-limit-store recovery, and backend authorization could not be verified from this repository. The backend 503 is an operational blocker to verifying authenticated flows.
- The audit did not test a real connected wallet or submit transactions. No simulated transaction was treated as real activity.

## Changes made in this checkout

- `components/CoursePageClient.tsx`: log backend sync failures with safe diagnostic fields, show localized enrollment/progress failures, distinguish an unsuccessful recorded assessment from an unconfirmed response, and expose status updates accessibly.
- `lib/i18n/translations/{ht,en,es,fr,pt-BR}.ts` and `lib/i18n/types.ts`: add typed translations for those explicit statuses.
- `package.json` and `package-lock.json`: pin affected `semver` versions to patched releases.
- `ACADEMY_IMPLEMENTATION_REPORT.md`: label its older 3,600-position metrics as historical and point to this current report.
- `PLATFORM_AUDIT_2026-12-19.md`: record this audit.

**Database objects changed:** none.

**Migrations added:** none.

## Validation results

- `npm test` — **141 passed, 0 failed**.
- `npm run lint` — passed.
- `npm run typecheck` — passed as part of the production build.
- `npm run build:custom-domain` — passed; 93 static routes generated, including all 60 course routes.
- `npm run test:e2e` — **14 passed**.
- `npm audit --omit=dev --audit-level=moderate` — zero vulnerabilities.
- `npm audit --audit-level=moderate` — zero vulnerabilities.
- Celo Sepolia read-only chain/code checks — passed; no write transaction sent.
- Deployment run `50547742392` for commit `4489920` — succeeded; public app reachability — HTTP 200.
- Backend health — **HTTP 503**, rate-limit store unavailable.

## Outstanding blockers

1. The canonical backend, Supabase schema/migrations, and indexer repositories are not checked out in this workspace; their source, authorization, RLS, backups, and monitoring cannot be implemented or audited here.
2. The live backend is degraded (503), preventing verification of authenticated Academy writes.
3. Implement and test server-backed lesson/version review history, independent five-language QA approvals, reviewer assignment/RBAC, and a publication transition that validates the full audit record.
4. Map the static catalog IDs to canonical backend records, then implement persistent student/module progress and assessment history with server-side validation.
5. Implement certificate eligibility, QR verification, revocation/audit behavior, and issuance only from authoritative academic records.
6. Complete human academic and professional translation review. Automated content-length or localization checks cannot replace subject-matter review.
7. Keep deployment evidence current for future changes; the source changes in this report were deployed by run `50547742392`.
