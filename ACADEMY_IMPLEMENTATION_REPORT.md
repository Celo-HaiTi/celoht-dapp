# CeloHT Academy Content Audit and Implementation Report

## Historical audit snapshot — 2026-12-19

> This snapshot predates the current 3,640-lesson catalog and final 141-test suite. Use the [current comprehensive platform audit](./PLATFORM_AUDIT_2026-12-19.md) for the latest verified status. The figures below are retained as historical audit records.

The following values were produced from an earlier repository state on 2026-12-19:

| Measure | Verified result |
|---|---:|
| Courses | 60 |
| Educational categories | 12 |
| Chapters per course | 12 |
| Lesson outlines per course | 60 |
| Unique lesson positions per language | 3,600 |
| Localized lesson positions across five languages | 18,000 |
| Courses passing the content publication audit | 0 of 60 |
| Courses professionally reviewed | 0 of 60 |
| Courses with complete translation declarations | 0 of 60 per language |
| English lessons meeting the 800-word minimum | 100 |
| English lessons with a qualifying worked/practical example | 98 |
| Lessons meeting the 800-word minimum in Haitian Creole and Spanish | 7 each |
| Lessons meeting the 800-word minimum in French and Brazilian Portuguese | 6 each |
| English lessons below the 800-word minimum | 3,500 |
| Lessons below the 800-word minimum in Haitian Creole and Spanish | 3,593 each |
| Lessons below the 800-word minimum in French and Brazilian Portuguese | 3,594 each |
| English pages below the 400-word page minimum | 17,600 |
| Pages below the 400-word page minimum in Haitian Creole and Spanish | 17,965 each |
| Pages below the 400-word page minimum in French and Brazilian Portuguese | 17,970 each |

The 100 English lesson IDs, 7 Haitian Creole and Spanish lesson IDs, and 6 French and Brazilian Portuguese lesson IDs meeting the lesson-length threshold are not published or academically certified. Two of the 100 English lessons still lack a qualifying worked/practical example. The remaining 3,500 English positions, 3,593 Haitian Creole and Spanish positions, and 3,594 French and Brazilian Portuguese positions are unauthored, generated, or incomplete. No course can currently pass the publication gate.

### Verified technical state

- `npm test`: 136 tests passed.
- Targeted ESLint for the new lesson modules, registry, and affected tests: passed.
- `npm run typecheck`: passed.
- `npm run build:custom-domain`: passed; 93 routes generated, including all 60 `/learn/[course]` routes.
- Legacy `/education` and `/education/courses` routes forward to the canonical `/learn` catalog.
- All 60 catalog records remain `in_review`.
- The current UI clearly labels incomplete translations and pending lesson content.
- Learner answers and local progress use browser storage; backend API contracts exist for enrollment, progress, and server-scored assessment submission, but there is no academy database migration or RLS implementation in this repository.
- The review workspace stores draft review identities and statuses in browser localStorage. It is not an authoritative server review or publication system.
- No Supabase schema, migration, or service-role configuration is present in this repository.

### Security and operational blockers

- Authoritative cross-device learner progress cannot be verified without an implemented and tested backend/database schema.
- User-level progress and assessment isolation depend on server authentication and RLS or equivalent authorization that is not implemented in this repository.
- Reviewer identities and publication approvals require server-side records and authorization; localStorage review records are draft-only.
- No lesson or course should be marked `PUBLISHED`, certified, or accredited until content audit, academic review, translation review, and server-backed publication approval are independently verified.

## Status

This report tracks the catalog-wide content audit, publication gate, and subsequent lesson-authoring batches. It does **not** complete the requested academic authoring or professional translation work. The existing catalog remains intact and its courses are explicitly marked `in_review` rather than being represented as finished.

| Measure | Audit result |
|---|---:|
| Courses and academies inspected | 60 courses across 12 academies |
| Curriculum outlines | 12 chapters and 60 lesson outlines per course |
| Lessons inspected | 3,600 per language; 18,000 across five languages |
| Courses passing the content publication audit | 0 of 60 |
| Courses professionally reviewed | 0 of 60 |
| Courses with a complete, declared translation | 0 of 60 in each language |
| Lessons meeting the 800-word minimum | 33 English; 7 Haitian Creole; 7 Spanish; 6 French; 6 Brazilian Portuguese, each of 3,600 |
| Courses with complete, structured academic references | 0 of 60 |

Sixty-eight English lessons, seven Haitian Creole lessons, seven Spanish lessons, and six lessons in each of French and Brazilian Portuguese have five pages meeting the 400-word page threshold. The audit therefore finds 17,760 English pages, 17,965 Haitian Creole and Spanish pages, and 17,970 French and Brazilian Portuguese pages below threshold. The audit also detects repeated paragraphs in every course and known generated-template text in 59 courses. Exact-text comparisons are not a language-detection score.

## Changes made

- Added a reusable content-quality audit for curriculum relationships, lesson word counts, repeated and generated text, untranslated paragraph matches, language review metadata, assessment explanations, and structured source references.
- Added structured academic-reference metadata (title, publisher, URL, access date, and lesson coverage). Existing broad reference labels and source links do not satisfy this standard.
- Added a researched, five-page margin-call lesson in English, Haitian Creole, Spanish, French, and Brazilian Portuguese, with a verified FINRA source, worked calculations, exercises, and 10 explained questions per edition. It is marked Research completed; academic and professional translation review remain pending.
- Added authored editions for Household Budget Design chapter 1 lessons 2–5, chapter 2 lessons 1–5, and chapter 3 lessons 1–2, alongside five-language editions of chapter 1 lesson 1 and chapter 3 lesson 2. The editions include budget principles, worked applications, practical exercises, an integrated knowledge check, cash-flow instruction, and expense-classification principles; remaining lesson editions are still unauthored.
- Changed all 60 catalog records to `in_review` and cleared their complete-translation declarations. The courses remain in the catalog and their routes remain accessible, with an explicit under-development notice.
- Connected the administrator review gate to the content audit; human review selections alone cannot make incomplete material publishable.
- Corrected the Household Budget lesson IDs to match its catalog outlines and migrate existing local progress, bookmarks, and notes to the canonical IDs.
- Fixed assessment evaluation for multiple-choice option values, blank numeric inputs, and empty or partial short answers.
- Persisted learner answers, corrections, and server-returned final-attempt results in local storage. Course completion now requires the backend assessment response to report `passed`.
- Updated Academy progress reporting to count actual lesson outlines and saved lesson completions.
- Added focused unit, catalog-wide audit, persistence, review-gate, and browser tests.

## Catalog and content remaining

- **Fully authored courses:** 0.
- **Incomplete courses:** 60; all remain in review.
- **Lessons with missing or insufficient substantive content:** 3,567 English lesson IDs and 3,594 lesson IDs in each other language remain below the 800-word target.
- **Translation completion:** no language is declared complete or professionally reviewed for any course. Localized labels and assessment prompts do not constitute complete translations.
- **References:** no course yet has structured sources linked to every lesson with verified title, publisher, URL, and access date.
- **Assessments:** existing lessons have answer explanations, but generated/repeated questions remain. Subject-specific chapter assignments, scenario assessments, and separately authored final examinations have not been completed across the catalog.
- **Academic research and translation review:** thirty-three English lesson IDs meet the current content threshold and six lesson IDs in each additional language have authored editions. No lesson is academically reviewed, and professional translation review remains incomplete.

## Backend boundary

This repository is a static frontend; the canonical backend and database schema are maintained separately. No database migration or undocumented endpoint was added. Existing assessment submission still uses the documented backend helper, and its returned `passed` value is authoritative for course completion. Answers and attempt results are also saved locally for learner continuity. The review workspace remains a local draft workflow, not an authoritative server publication system.

## Verification

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 61 tests passed.
- `npm run test:e2e` — production custom-domain build completed; 4 Chromium browser tests passed, including Academy review messaging, assessment persistence, mobile layout, and desktop overflow checks.

## Files changed

- `courses.ts`
- `lib/academy/assessment.ts`
- `lib/academy/content-quality.ts`
- `lib/academy/lessons.ts`
- `lib/academy/review.ts`
- `lib/academy/state.ts`
- `components/CoursePageClient.tsx`
- `app/learn/page.tsx`
- `app/admin/academy/page.tsx`
- `lib/i18n/types.ts`
- `lib/i18n/translations/en.ts`
- `lib/i18n/translations/es.ts`
- `lib/i18n/translations/fr.ts`
- `lib/i18n/translations/ht.ts`
- `lib/i18n/translations/pt-BR.ts`
- `tests/academy-assessment.test.mjs`
- `tests/academy-catalog.test.mjs`
- `tests/academy-content-quality.test.mjs`
- `tests/academy-persistence.test.mjs`
- `tests/academy-review.test.mjs`
- `tests/e2e/workspace.spec.ts`

## Premium Academy experience refresh

This feature-branch update improves the existing Academy interface without changing course IDs, course content generation, backend contracts, or progress/assessment rules.

### Implemented

- Kept `/learn` as the single Academy catalog, with all 60 existing courses and their 12 existing categories. Category filters replace the former repeated school/Academy cards.
- Added course search, category and existing course-level filters, course illustrations, genuine lesson counts and durations, editorial status labels, and a Continue Learning panel backed by saved Academy progress.
- Added an Academy language selector on catalog and lesson pages, and localized the Academy hero, new discovery controls, category labels, and review notices in Haitian Creole, English, Spanish, French, and Brazilian Portuguese.
- Added reading-position progress, accessible lesson/chapter navigation states, and horizontally scrollable lesson tables on course pages.
- Routed the legacy `/education` and `/education/courses` pages to the canonical `/learn` catalog instead of rendering duplicate catalogs.
- Preserved the existing navy, gold, and green palette and used restrained gradients without reintroducing a repeating background texture.

### Current content and publication status

- All 60 existing courses remain in review; none is represented as a fully published academic course.
- The Academy interface and category names have five-language UI translations. Course-level educational translations remain incomplete: no course declares a complete and professionally reviewed language edition, and the course pages display an explicit language-incomplete notice.
- No new course content, academic references, learner progress, certificates, or database records were fabricated. The earlier content audit's authorship, reference, and translation blockers remain.
- Difficulty filtering uses each course's existing `level` field; the catalog does not have separate verified difficulty and learning-level metadata.
- No database migration or backend/API change was required. The legacy route forwarding is client-side to remain compatible with the repository's static export.

### Redesign verification

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 62 tests passed.
- `npm run build` — passed.
- `npm run test:e2e` — production static build completed; 5 Chromium browser tests passed, including one Academy identity, legacy route forwarding, search/category/level filters, language switching, existing assessment persistence, and mobile/desktop overflow checks.
- Manual rendered-view inspection — desktop 1440px and mobile 390px; all 60 cards render and document width matches viewport at both sizes.
- Background-pattern search — no repeating grid, square, or dotted background declarations found in application styles.

### Files changed for the premium refresh

- `ACADEMY_IMPLEMENTATION_REPORT.md`
- `app/learn/page.tsx`
- `app/education/page.tsx`
- `app/education/courses/page.tsx`
- `components/AcademyLanguageSelector.tsx`
- `components/AcademyRouteRedirect.tsx`
- `components/CoursePageClient.tsx`
- `globals.css`
- `lib/academy/catalog-i18n.ts`
- `lib/i18n/types.ts`
- `lib/i18n/translations/en.ts`
- `lib/i18n/translations/es.ts`
- `lib/i18n/translations/fr.ts`
- `lib/i18n/translations/ht.ts`
- `lib/i18n/translations/pt-BR.ts`
- `tests/academy-catalog.test.mjs`
- `tests/e2e/workspace.spec.ts`

### Delivery status

- The premium redesign was merged in PR [#2](https://github.com/Celo-HaiTi/celoht-dapp/pull/2).
- GitHub Pages deployment workflow `48425450793` succeeded for merge commit `4f03464ce30905d284540ccc17f1273c790e6938`.
- The deployed `/learn/` page was checked at `https://app.celoht.com/learn/`; it returned HTTP 200 and displayed the unified catalog.

## Current content-authoring increment

The current branch replaces the shared generic Trading chapter sequence with distinct, subject-specific 12-chapter outlines for all 10 existing Trading courses. Topics now include market structure, technical-analysis evidence, price-action context, position sizing, trading psychology, foreign exchange, indices and commodities, fundamental analysis, backtesting, and professional journaling.

This is curriculum-outline work only. It does not author the 60 lesson bodies per course, complete five-language educational translations, add verified lesson-level academic references, or complete professional review. No publication states were changed; all 60 catalog courses remain `in_review`, and the existing publication gate remains intact.

### Current increment verification

- `npm test` — 63 tests passed, including a regression test for distinct subject-specific curricula across the 10 Trading courses.
- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed; all 60 course routes were statically generated.

## Structured lesson engine and reading experience

The lesson model now supports page-level learning objectives, definitions, formulas with variables and worked calculations, step-by-step examples, tables, expandable supplementary explanations, traceable references, and editorial status. The existing lesson IDs and five-page structure remain unchanged. The lesson reader presents these structures when authored, adds keyboard-accessible five-page navigation and refined responsive reading surfaces, displays lesson-mapped citations with access dates, and explicitly labels general course sources when a lesson has no verified citations. Bookmark state is visible and continues to use the existing local persistence.

The publication audit now checks a minimum of 400 substantive words per page, structured examples and exercises, at least 10 assessment questions per lesson, lesson-level references, HTTPS source URL validity, five-page and language-structure parity, and explicit editorial approval for every page. Exact repeated text and generated-template checks remain in place. These checks do not claim that word count or matching structure proves academic quality or translation accuracy; specialist review remains required.

### Current lesson-authoring progress and remaining blockers

- **Research-backed authored lessons:** 30 English lesson IDs meet the current content threshold; 5 of those have editions in all five languages. The rest of the catalog remains unauthored or untranslated, and authored content is not thereby academically or professionally approved.
- **Published courses:** 0 of 60. All 60 remain in review; the publication gate was not relaxed.
- **Lesson outputs:** 3,600 per language. Thirty English lesson IDs and five lesson IDs in each other language meet the content threshold; 3,570 English and 3,595 lessons per other language remain below threshold.
- **Five language editions:** no course is declared complete or professionally reviewed in any language. Three lessons have authored Haitian Creole, English, Spanish, French, and Brazilian Portuguese editions with matching lesson structure; the remaining content remains untranslated, generated, or under review.
- **Academic research and translation review:** each authored lesson has topic-specific sources, but all still need academic review. All authored non-English editions remain pending professional translation review; other lesson IDs remain untranslated.

### Structured lesson increment verification

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 66 tests passed.
- `npm run build` — passed; all 60 course routes were statically generated.
- `npm run test:e2e` — 6 browser tests passed, including authored lesson citation rendering, all five localized lesson editions, locale separation, five-page navigation, bookmark persistence after reload, and mobile/desktop overflow checks.

### Current branch delivery status

- The prior curriculum and English lesson increments are merged into `main` and deployed.
- The five-language lesson and learner-progress increment was merged by PR #4 and deployed successfully.
- A follow-on content batch is being authored on `feature/academy-content-batch-2`; it is not committed, pushed, or deployed.

## Editorial status and learner progress integrity update

- Added the five page-level editorial states: Draft, Research completed, Academic review pending, Academically reviewed, and Published. The active page displays its real status in all five interface languages; generated Household Budget material remains Draft, and the researched Trading Risk editions remain Academic review pending.
- Persisted read-page IDs in the existing browser Academy state. A lesson is now recorded complete only after every page is marked read and every lesson question has a currently correct answer. Changing an answer clears its previous result, and course completion continues to require the existing backend assessment response to report `passed`.
- The existing catalog remains the source of truth; no course IDs or backend contracts were changed. These local progress and editorial metadata features do not create authoritative server-side reviewer records.

### Latest verification

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 68 tests passed.
- `npm run build` — passed; 93 routes generated, including all 60 course routes.
- `npm run test:e2e` — 6 Chromium tests passed, including localized page-status display, lesson persistence, all five authored locales, and mobile/desktop layout checks.

## Follow-on content batch

- Researched the next Trading Risk lesson using FINRA's “Know What Triggers a Margin Call,” published June 4, 2026. The English edition has five substantive pages, lesson objectives, definitions, a bounded equity/maintenance calculation, case work, exercises, and 10 answer-explained questions.
- All five English pages meet the current 400-word threshold. The edition is marked `research_completed`, not academically reviewed.
- Added Haitian Creole, Spanish, French, and Brazilian Portuguese editions, each with five substantive pages, source mapping, exercises, and 10 explained questions. The lesson remains pending academic and professional translation review; the course remains unpublished.
- Updated audit totals: 2 of 3,600 lessons per language meet the 800-word threshold. This does not complete the catalog-wide translation or academic content.
- The user's initial 1,000-lesson target remains in progress; this batch does not satisfy that target.

### Follow-on batch verification

- `npm test` — 69 tests passed, including five-language lesson structure and assessment-answer checks.
- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed; 93 routes generated.
- `npm run test:e2e` — 6 Chromium tests passed; the researched lesson rendered in all five locales, and mobile/desktop overflow checks passed.

### Work still incomplete

- This is not a catalog-wide completion: 2 of 3,600 lesson IDs have authored content in all five languages; no course is academically reviewed or published based on this work.
- The user set an initial target of 1,000 lesson IDs. That target is not complete; remaining lessons must be researched, authored, translated, and checked in batches.
- Academic and translation review for the authored lesson is still pending. The current review workflow remains local and cannot establish verified server-side approval.
- The new page-read data is persisted in browser localStorage, not a server database. There is no documented backend contract for syncing this field.

## Card Networks and Issuing Fundamentals: first four lessons

This batch adds researched English editions for the first four existing lessons in the **Card Networks and Issuing Fundamentals** course. It preserves the course and lesson IDs, routes, curriculum, and assessment/progress contracts. Each lesson has five substantive pages, lesson objectives, practical exercises, topic-specific references, and ten answer-explained knowledge checks.

### Authored topics and sources

1. Card-payment participants, message flows, and accountability.
2. Card credentials, credential lifecycle, and EMV payment tokenization.
3. Authorization, capture, clearing, settlement, and merchant funding.
4. Interchange, merchant pricing, and jurisdiction-specific routing.

The lesson pages cite relevant official material: [EU Regulation 2015/751](https://eur-lex.europa.eu/eli/reg/2015/751/oj/eng), the [Federal Reserve's Regulation II overview](https://www.federalreserve.gov/paymentsystems/regii-about.htm), the [PCI Security Standards Council's PCI DSS overview](https://www.pcisecuritystandards.org/standards/pci-dss/), and [EMVCo payment tokenization](https://www.emvco.com/emv-technologies/payment-tokenisation/). Legal applicability and technical implementation limits are stated in the lessons; cited sources are not represented as a universal rulebook.

### Editorial and translation status

- The four new editions are English-only and marked **Research completed — awaiting academic review**. No academic or professional review is claimed.
- Haitian Creole, Spanish, French, and Brazilian Portuguese editions for these four lesson IDs remain incomplete and visibly marked as such. Their generated content is not presented as an authored translation.
- The course remains `in_review`; the publication gate is unchanged and **0 of 60 courses** pass the content audit.
- Latest lesson audit: 6 of 3,600 English lessons meet the 800-word lesson target, and 2 of 3,600 lessons in each other language meet it. The four new English lessons meet the 400-word minimum on all five pages; the remaining catalog gaps are not represented as complete.

### Verification for this increment

- `npm test` — 70 tests passed.
- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed; 93 routes generated, including all course routes.
- `npm run test:e2e` — 7 Chromium browser tests passed. The new check rendered all four lesson pages, verified incomplete language notices, and checked mobile (390px) and desktop (1440px) overflow.

### Files changed for this increment

- `lib/academy/authored-payments-card-fundamentals.ts`
- `lib/academy/authored-lessons.ts`
- `tests/academy-lesson-engine.test.mjs`
- `tests/academy-content-quality.test.mjs`
- `tests/e2e/workspace.spec.ts`
- `ACADEMY_IMPLEMENTATION_REPORT.md`

This increment has not been committed, pushed, merged, or deployed.

## English-first household budget batch

- Added the second lesson in **Household Budget Design, Chapter 1: Principles and theory**. Its five pages cover budgeting as a constrained decision model, household priorities, allocation methods, cash-flow timing, and reviewing a plan as evidence changes.
- The lesson contains more than 400 words of substantive prose on each page, structured definitions, worked examples and tables, an exercise on every page, and 10 answer-explained questions.
- Research uses the CFPB's [Your Money, Your Goals toolkit](https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/), including its official [spending tracker](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_spending_tracker_2018-11_ADA.pdf) and [cash-flow budget tool](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf), plus the FDIC's [Money Smart program](https://www.fdic.gov/consumer-resource-center/money-smart). The lesson distinguishes US source materials from local rules and avoids presenting percentage allocations as universal advice.
- Only the English edition is authored. Haitian Creole, Spanish, French, and Brazilian Portuguese remain withheld rather than presented as completed translations. The English pages are marked `research_completed`; no academic review, professional translation review, or publication is claimed.
- The catalog audit now reports 9 of 3,600 English lessons and 4 of 3,600 in each other language meeting the 800-word threshold. All 60 courses remain unpublished and the review gate is unchanged.

### Batch verification

- `npm test` — 77 tests passed, including the five-page word-count check, ten explained answers, source mapping, and untranslated-edition safeguards.
- `npm run lint` — passed.
- `npm run typecheck` — passed.
- This batch has not been committed, pushed, merged, or deployed.

## Technical Analysis chapter 1: data scope and testable chart questions

- Added English editions for lessons 1.1–1.5 in the existing **Technical Analysis** course. The five lessons cover defining chart claims, instrument identity and source coverage, timestamp and OHLCV construction, missing data and look-ahead limits, testable questions and baselines, overfitting, costs, and a fictional dataset audit.
- Each lesson has five pages, ten explained assessment questions, per-page exercises, worked examples, and source-mapped references. All 25 pages meet the 400-word prose threshold; the shortest page contains 407 words.
- Research is mapped to NYSE historical, reference, and corporate-action product descriptions and FINRA's *Frequent Intraday Trading: Understanding the Basics*. The material treats charts as scoped historical evidence, not reliable predictions or personalized trading advice.
- The editions are marked `research_completed`; academic review and professional translation review remain pending. Only English is authored for these lesson IDs. The other four language editions remain incomplete, and the course remains unpublished.
- Updated catalog audit expectations: 130 of 3,600 English lessons meet the 800-word threshold, 128 have qualifying examples, and 17,450 English pages remain below the 400-word minimum. This remains a small portion of the catalog, not completion of the 3,600 lessons.

### Verification for this increment

- Targeted Technical Analysis lesson test and catalog content audit — passed.
- All 25 authored pages measured at 407 words minimum.
- `npm test` — 137 tests passed.
- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build:custom-domain` — passed; 93 static routes generated, including all 60 course routes.
- Committed as `fd90f72` and pushed to `main`.
- GitHub Pages deployment workflow [50524551029](https://github.com/Celo-HaiTi/celoht-dapp/actions/runs/50524551029) completed successfully; `https://app.celoht.com/learn/trading-technical-analysis/` returned HTTP 200.

## English-first household budget batch: practical exercise

- Added the fourth lesson in **Household Budget Design, Chapter 1: Practical exercise**. It guides learners through a fictional cash-flow challenge, baseline arithmetic, scenario comparison, an action worksheet, and peer review.
- Each page meets the 400-word prose threshold and includes a learner exercise. The lesson has worked examples, a running-balance formula, tables, references, and 10 explained questions.
- Research is mapped to the CFPB's [Your Money, Your Goals toolkit](https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/), including its official [cash-flow budget tool](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf), and the FDIC's [Money Smart program](https://www.fdic.gov/consumer-resource-center/money-smart). Scenarios are fictional, and potential provider changes are treated as unverified until confirmed.
- Only the English edition is authored; the other four language editions remain withheld. Pages are marked `research_completed`, not academically reviewed or published.
- Current audit totals: 11 of 3,600 English lesson IDs and 4 of 3,600 in each other language meet the 800-word target. This is still a small batch, not completion of the 3,600 English lessons.

### Batch verification

- `npm test` — 79 tests passed, including per-page word counts, scenario arithmetic, 10 explained answers, citations, and untranslated-edition safeguards.
- `npm run lint` — passed.
- `npm run typecheck` — passed.
- This batch has not been committed, pushed, merged, or deployed.

## Continuous catalog-order authoring

- The target is all 3,600 English lessons, authored one at a time in catalog and lesson-outline order. Continue through the sequence without artificial batch stops or milestones.
- Maintain the existing quality bar for every lesson: five substantive pages of at least 400 prose words each, per-page exercises and traceable sources, worked examples where appropriate, ten explained assessment questions, and clear evidence limits.
- Keep each lesson explicitly marked as researched or reviewed according to its actual status. Human academic review and professional translation review remain necessary; adding content does not imply publication approval.
- Current progress: 30 of 3,600 English lessons meet content thresholds, and 5 of 3,600 lessons in each other language have authored editions. No lesson or course is thereby considered academically approved or published.

## English-first household budget batch: chapter 1 knowledge check

- Added the fifth lesson in **Household Budget Design, Chapter 1: Knowledge check and reflection**. It integrates case interpretation, period totals, date-based balances, scenario testing, evidence review, and a bounded written conclusion.
- All five pages meet the 400-word prose threshold and include an exercise. The lesson has worked calculations, structured definitions, tables, references, and 10 explained questions.
- Research is mapped to the CFPB's [Your Money, Your Goals toolkit](https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/) and the FDIC's [Money Smart program](https://www.fdic.gov/consumer-resource-center/money-smart). ChatGPT assisted with synthesis and drafting; it is not treated as an authoritative source, and claims are tied to the cited materials.
- Only the English edition is authored. The other four language editions remain withheld; the lesson is marked `research_completed`, not academically reviewed or published.
- The first five lesson IDs of Household Budget Design chapter 1 and the first lesson in chapter 2 now have English editions. At that point in the sequence, eight English lesson IDs met content thresholds, and authoring continued to the next catalog lesson.

### Batch verification

- `npm test` — 80 tests passed, including per-page word counts, scenario calculations, 10 explained answers, citations, and untranslated-edition safeguards.
- `npm run lint` — passed.
- `npm run typecheck` — passed.
- This batch has not been committed, pushed, merged, or deployed.

## English-first Household Budget Design: income and cash flow

- Added the next catalog lesson, **Chapter 2, lesson 1: Income and cash flow**. It distinguishes income from dated cash flow, records source and confidence, explains pay-frequency averages, and walks through a dated household example.
- The English edition has five pages above the 400-word prose threshold, exercises on each page, structured definitions, a formula and worked example, and 10 explained questions.
- Research cites the CFPB's [Your Money, Your Goals toolkit](https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/), its [income and benefits tracker](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_income_benefits_tool_2018-11_ADA.pdf), and [cash-flow budget tool](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf). ChatGPT assisted with synthesis; official references and current household records remain the evidence, not AI output.
- Only the English edition is authored. The other four languages remain withheld; this researched draft is not academically reviewed or published.
- Progress at this batch: 13 of 3,600 English lessons met content thresholds; sequential authoring continues across the full catalog.

### Batch verification

- `npm test` — 81 tests passed, including per-page word counts, cash-flow calculations, 10 explained answers, citations, and untranslated-edition safeguards.
- `npm run lint` — passed.
- `npm run typecheck` — passed.
- This batch has not been committed, pushed, merged, or deployed.

## English-first household budget batch: worked application

- Added the third lesson in **Household Budget Design, Chapter 1: Worked application**. Learners build a fictional monthly budget from inputs, classify amounts and their frequency, reconcile totals, calculate a dated running balance, and write a bounded conclusion.
- Each page meets the 400-word prose threshold and includes exercises; the lesson also has definitions, formulas, tables, worked examples, and 10 explained questions.
- Research is mapped to the CFPB's [Your Money, Your Goals toolkit](https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/), including its official [spending tracker](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_spending_tracker_2018-11_ADA.pdf) and [cash-flow budget tool](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf), and the FDIC's [Money Smart program](https://www.fdic.gov/consumer-resource-center/money-smart). Amounts are explicitly fictional and the lesson does not promise provider arrangements or give individualized advice.
- Only the English edition is authored; the other four language editions remain withheld. Pages are marked `research_completed`, not academically reviewed or published.
- Current audit totals: 10 of 3,600 English lesson IDs and 4 of 3,600 in each other language meet the 800-word target. This is still a small batch, not completion of the 3,600 English lessons.

### Batch verification

- `npm test` — 78 tests passed, including per-page word counts, calculation checks, 10 explained answers, citations, and untranslated-edition safeguards.
- `npm run lint` — passed.
- `npm run typecheck` — passed.
- This batch has not been committed, pushed, merged, or deployed.

## English-first Household Budget Design: cash-flow calendar

- Added the next catalog lesson, **Chapter 2, lesson 2: Principles and theory**, focused on turning income and bills into a dated cash-flow calendar.
- The five English pages cover period totals versus dated balances, event sourcing and confidence, running-balance reconciliation, uncertainty scenarios, and responsible review. Each page includes an exercise; the lesson includes worked calculations, structured definitions, and 10 explained questions.
- Research cites the CFPB's [Your Money, Your Goals toolkit](https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/), its [bill calendar](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_bill_calendar_tool_2018-11_ADA.pdf), and [cash-flow budget tool](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf). These are educational resources, not authority for an individual's account terms, benefit rules, or payment processing.
- Only the English edition is authored. The other four editions remain withheld; this draft is marked `research_completed`, not academically reviewed or published.
- Progress at this batch: 14 of 3,600 English lessons met content thresholds; sequential authoring continues across the full catalog.
- Validation: `npm test` (82 tests), `npm run lint`, `npm run typecheck`, and `git diff --check` passed.
- This batch has not been committed, pushed, merged, or deployed.

## English-first Household Budget Design: cash-flow worked application

- Added the next catalog lesson, **Chapter 2, lesson 3: Worked application**, using a fictional household with three dated income events and seven planned outflows.
- The five English pages guide learners through case scope, evidence labels, event classification, a reconciled baseline, delayed- and lower-income scenarios, and a bounded conclusion. Each page has an exercise; the lesson includes worked calculations, structured definitions, and 10 explained questions.
- Research cites the CFPB's [Your Money, Your Goals toolkit](https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/), its [income and benefits tracker](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_income_benefits_tool_2018-11_ADA.pdf), [bill calendar](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_bill_calendar_tool_2018-11_ADA.pdf), and [cash-flow budget tool](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf). Scenarios are conditional arithmetic, not forecasts or account guarantees.
- Only the English edition is authored. The other four editions remain withheld; this draft is marked `research_completed`, not academically reviewed or published.
- Progress at this batch: 15 of 3,600 English lessons met content thresholds; sequential authoring continues across the full catalog.
- Validation: `npm test` (83 tests), `npm run lint`, `npm run typecheck`, and `git diff --check` passed.

## English-first Household Budget Design: cash-flow practical exercise

- Added the next catalog lesson, **Chapter 2, lesson 4: Practical exercise**, with a fictional 27-day account schedule, two paychecks, variable income, and dated costs.
- The five English pages guide learners through scope and evidence, building an event worksheet, calculating and reconciling the baseline, testing delayed and missing income, and writing a privacy-aware conclusion. Every page includes an exercise; the lesson includes 10 explained questions.
- Research cites the CFPB's [Your Money, Your Goals toolkit](https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/), its [income and benefits tracker](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_income_benefits_tool_2018-11_ADA.pdf), [bill calendar](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_bill_calendar_tool_2018-11_ADA.pdf), and [cash-flow budget tool](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf). The examples are conditional calculations, not forecasts or account guarantees.
- Only the English edition is authored. The other four editions remain withheld; this draft is marked `research_completed`, not academically reviewed or published.
- Progress at this batch: 17 of 3,600 English lessons met content thresholds; sequential authoring continues across the full catalog.
- Validation: `npm test` (84 tests), `npm run lint`, `npm run typecheck`, and `git diff --check` passed.

## English-first Household Budget Design: cash-flow knowledge check

- Added the next catalog lesson, **Chapter 2, lesson 5: Knowledge check and reflection**, with a new fictional case integrating dates, sources, running balances, and uncertainty.
- The five English pages assess scope, baseline arithmetic, evidence quality, scenario reasoning, and responsible reflection. Each page includes an exercise, with structured calculations and 10 explained assessment questions.
- Research cites the CFPB's [Your Money, Your Goals toolkit](https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/), its [income and benefits tracker](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_income_benefits_tool_2018-11_ADA.pdf), [bill calendar](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_bill_calendar_tool_2018-11_ADA.pdf), and [cash-flow budget tool](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf). The case is fictional and the calculations do not promise an account outcome.
- Only the English edition is authored. The other four editions remain withheld; this draft is marked `research_completed`, not academically reviewed or published.
- Progress at this batch: 17 of 3,600 English lessons met content thresholds; sequential authoring continues across the full catalog.
- Validation: `npm test` (85 tests), `npm run lint`, `npm run typecheck`, and `git diff --check` passed.

## English-first Household Budget Design: expense classification

- Added the next catalog lesson, **Chapter 3, lesson 1: Concepts and definitions**, about classifying expenses by purpose, timing, variability, and household context.
- The five English pages distinguish fixed, variable, periodic, and irregular costs; explain monthly averages versus actual due dates; and address evidence, privacy, and nonjudgmental use. Each page includes an exercise, with definitions, examples, calculations, and 10 explained questions.
- Research cites the CFPB's [Your Money, Your Goals toolkit](https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/), its [spending tracker](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_spending_tracker_2018-11_ADA.pdf), and [bill calendar](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_bill_calendar_tool_2018-11_ADA.pdf). These are educational tools, not universal rules for household priorities.
- Only the English edition is authored. The other four editions remain withheld; this draft is marked `research_completed`, not academically reviewed or published.
- Progress at this batch: 19 of 3,600 English lessons met content thresholds; sequential authoring continues across the full catalog.
- Validation: `npm test` (86 tests), `npm run lint`, `npm run typecheck`, and `git diff --check` passed.

## English-first Household Budget Design: expense-classification principles

- Added the next catalog lesson, **Chapter 3, lesson 2: Principles and theory**, on designing consistent classification rules for expense records.
- The five English pages cover purpose, scope, units of analysis, multi-label and single-category approaches, reconciliation, comparability over time, context, privacy, and limits. Each page includes an exercise, with examples and 10 explained assessment questions.
- Research cites the CFPB's [Your Money, Your Goals toolkit](https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/) and [spending tracker](https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_spending_tracker_2018-11_ADA.pdf). The tool provides structure for recording expenses; category rules are selected for the learner's question and context.
- Only the English edition is authored. The other four editions remain withheld; this draft is marked `research_completed`, not academically reviewed or published.
- Progress at this batch: 19 of 3,600 English lessons met content thresholds; sequential authoring continues across the full catalog.
- Validation: `npm test` (87 tests), `npm run lint`, `npm run typecheck`, and `git diff --check` passed.

## Five-language edition: expense-classification principles

- Added Haitian Creole, Spanish, French, and Brazilian Portuguese editions of Chapter 3, lesson 2. Together with the English edition, all five supported languages now have the complete lesson.
- Each edition includes five substantive pages, localized objectives and exercises, translated examples, tables, definitions, and ten explained questions. The CFPB source references remain traceable in every language.
- The editions remain marked `research_completed`; academic review and professional translation review are still required. This does not mark the lesson or course as published.
- Progress at this batch: 19 of 3,600 English lessons and 5 of 3,600 lessons in each other language met content thresholds; sequential authoring continues across the full catalog.
- Validation: `npm test` (87 tests), `npm run lint`, `npm run typecheck`, `npm run build`, `git diff --check`, and the focused five-language Academy browser test passed.

## English worked application: expense classification

- Added Chapter 3, lesson 3 as a five-page English-only worked application using a fictional one-week transaction log. It demonstrates mixed-receipt splitting, purpose categories, internal-transfer exclusion, arithmetic reconciliation, and limits on interpreting a short sample.
- The lesson includes a worked comparison of two valid food-category views, per-page exercises and CFPB references, and ten explained questions. The four non-English editions remain withheld rather than displaying English fallback content.
- The lesson is marked `research_completed`; academic review and professional translation review remain pending. No publication or course-review status changed.
- Progress at this batch: 20 of 3,600 English lessons and 5 of 3,600 lessons in each other language met content thresholds; sequential authoring continues across the full catalog.
- Validation: all 88 tests, lint, typecheck, production build, and the focused Academy browser test passed.

## English practical exercise: expense classification

- Added Chapter 3, lesson 4 as a five-page English-only practice case with itemized purchases, a linked refund, an internal savings transfer, and an ATM withdrawal whose use is initially undocumented.
- The exercise distinguishes gross confirmed purchases ($338), net confirmed spending ($326), and checking reduction ($461), then demonstrates how later cash-use evidence updates categories without double counting. It includes a worked scenario, a peer-review checklist, CFPB references, per-page exercises, and ten explained questions.
- The lesson is marked `research_completed`; academic review and professional translation review remain pending. The other four language editions remain withheld, and the publication gate is unchanged.
- Progress at this batch: 21 of 3,600 English lessons and 5 of 3,600 lessons in each other language met content thresholds; sequential authoring continues across the full catalog.
- Validation: all 89 tests, lint, typecheck, production build, and the focused Academy browser test passed.

## English knowledge check: expense classification

- Added Chapter 3, lesson 5 as a five-page English-only chapter assessment and reflection, completing the chapter's five-lesson sequence.
- The new Case C assesses item-level splits, a linked refund, internal transfers, unresolved cash use, and reconciliation of gross spending ($272), net confirmed spending ($266), and checking reduction ($331). It includes a worked update when cash evidence arrives, per-page exercises, CFPB references, and ten explained questions.
- The lesson is marked `research_completed`; academic review and professional translation review remain pending. The other four language editions remain withheld, and the publication gate is unchanged.
- Progress at this batch: 22 of 3,600 English lessons and 5 of 3,600 lessons in each other language met content thresholds; sequential authoring continues across the full catalog.
- Validation: all 90 tests, lint, typecheck, production build, and the focused Academy browser test passed.

## English concepts and definitions: priorities and allocation

- Added the first lesson of Household Budget Design, Chapter 4. It introduces household-specific priorities, expected versus confirmed resources, obligations and planning estimates, a transparent review framework, and an allocation baseline.
- The fictional exercise calculates a $2,125 plan against $2,400 expected resources, then tests a shortfall scenario without prescribing which household choice should change. Five pages include exercises, a worked example, CFPB and FDIC references, and ten explained questions.
- The lesson is marked `research_completed`; academic review and professional translation review remain pending. The other four language editions remain withheld, and the publication gate is unchanged.
- Progress at this batch: 23 of 3,600 English lessons and 5 of 3,600 lessons in each other language met content thresholds; sequential authoring continues across the full catalog.
- Validation: all 91 tests, lint, typecheck, production build, and the focused Academy browser test passed.

## English principles and theory: priorities and allocation

- Added Chapter 4, lesson 2, extending the foundations lesson with decision objectives, constraints, preferences, tradeoffs, evidence-based criteria, and allocation methods.
- The lesson compares baseline, category-based, goal-based, zero-based, and dated cash-flow views, then works through an unexpected-cost and lower-resource scenario without prescribing household choices. Five pages include exercises, a worked example, CFPB and FDIC references, and ten explained questions.
- The lesson is marked `research_completed`; academic review and professional translation review remain pending. The other four language editions remain withheld, and the publication gate is unchanged.
- Progress at this batch: 24 of 3,600 English lessons and 5 of 3,600 lessons in each other language met content thresholds; sequential authoring continues across the full catalog.
- Validation: all 92 tests, lint, typecheck, production build, and the focused Academy browser test passed.

## English worked application: priorities and allocation

- Added Chapter 4, lesson 3, applying the prior decision framework to a fictional monthly plan with a changed health estimate and reduced resources.
- The lesson recalculates the baseline plan, unassigned amount, revised scenario gap, and a hypothetical goal adjustment, while distinguishing arithmetic from household choice. It includes a five-page guided application, exercises, a worked example, CFPB and FDIC references, and ten explained questions.
- The lesson is marked `research_completed`; academic review and professional translation review remain pending. The other four language editions remain withheld, and the publication gate is unchanged.
- Progress: 25 of 3,600 English lessons and 5 of 3,600 lessons in each other language met content thresholds at that batch.
- Validation: 93 tests, lint, typecheck, production build, and the focused Academy browser test passed.

## English practical exercise: priorities and allocation

- Added Chapter 4, lesson 4, a guided calendar exercise using two fictional monthly deposits, dated planned uses, and a delayed-deposit scenario.
- Learners reconcile the $2,330 planned-use total with $2,700 in baseline resources, track running balances, and test the timing effect of shifting a deposit. The exercises explicitly label assumptions and do not recommend changing a household goal or contractual payment.
- The lesson includes five pages, worked calculations, peer review, CFPB and FDIC educational references, and ten explained questions. It is marked `research_completed`; academic review and professional translation review remain pending. The other four language editions remain withheld, and the publication gate is unchanged.
- Progress: 26 of 3,600 English lessons and 5 of 3,600 lessons in each other language met content thresholds at that batch.

## English knowledge check: priorities and allocation

- Added Chapter 4, lesson 5, an integrated assessment and reflection using a new fictional resource-and-use case. It asks learners to reconcile monthly totals, build a dated ledger, identify an omitted line item, and analyze a delayed-deposit scenario.
- The lesson reinforces the difference between arithmetic, evidence confidence, and household-specific decisions. It includes five pages, worked review calculations, exercises, CFPB and FDIC educational references, and ten explained questions.
- The lesson is marked `research_completed`; academic review and professional translation review remain pending. The other four language editions remain withheld, and the publication gate is unchanged.
- Progress: 27 of 3,600 English lessons and 5 of 3,600 lessons in each other language met content thresholds at that batch.
- Validation: all 95 tests, lint, typecheck, static production build, and the focused Academy browser test passed.

## English concepts and definitions: savings and emergency reserves

- Added Chapter 5, lesson 1, defining savings, savings goals, reserves, periodic-cost funds, and liquidity while distinguishing planned contributions from dated balances and earmarks.
- A worked example calculates an unassigned reserve amount, compares it with a hypothetical cost and household-selected target, and labels what the arithmetic cannot establish. The lesson avoids a universal reserve target and preserves household choice.
- It includes five pages, definitions, exercises, a worked example, CFPB and FDIC educational references, and ten explained questions. It is marked `research_completed`; academic review and professional translation review remain pending. The other four language editions remain withheld, and the publication gate is unchanged.
- Progress: 28 of 3,600 English lessons and 5 of 3,600 lessons in each other language met content thresholds at that batch.
- Validation: all 96 tests, lint, typecheck, static production build, and the focused Academy browser test passed.

## English principles and theory: savings goals and reserves

- Added Chapter 5, lesson 2, applying purpose-first, evidence-based, time-matched principles to savings plans.
- Learners calculate equal-period contributions for two fictional goals, track their different deadlines, and revise one schedule when a cost estimate changes. The lesson distinguishes planned contributions from actual balances and avoids treating a formula as proof of affordability or a universal target.
- It includes five pages, worked calculations, exercises, CFPB and FDIC educational references, and ten explained questions. It is marked `research_completed`; academic review and professional translation review remain pending. The other four language editions remain withheld, and the publication gate is unchanged.
- Progress: 29 of 3,600 English lessons and 5 of 3,600 lessons in each other language met content thresholds at that batch.
- Validation: all 97 tests, lint, typecheck, static production build, and the focused Academy browser test passed.

## English worked application: savings schedules

- Added Chapter 5, lesson 3, a two-goal worked application with distinct time horizons and purpose-specific starting amounts.
- Learners calculate the initial contribution schedule, revise it after a current device quote changes, and reconcile goal allocations at milestones. The examples distinguish observed balances from future contributions and leave feasibility and priorities to the household.
- It includes five pages, worked calculations, exercises, CFPB and FDIC educational references, and ten explained questions. It is marked `research_completed`; academic review and professional translation review remain pending. The other four language editions remain withheld, and the publication gate is unchanged.
- Progress: 30 of 3,600 English lessons and 5 of 3,600 lessons in each other language meet content thresholds. Continue one lesson at a time through the full catalog.
- Validation: all 98 tests, lint, typecheck, static production build, and the focused Academy browser test passed.

## English practical exercise: savings and repair scenarios

- Added Chapter 5, lesson 4, a savings-practical exercise covering purpose-ledgers, equal-period contributions, income interruptions, and repair-estimate revisions.
- The lesson has five substantive pages, a fictional balance and goal ledger, worked scenarios, practical exercises, three official/education references, and ten explained assessment questions.
- Every page has at least 400 words of paragraph content; the edition is marked `research_completed`, not academically reviewed or published.
- Haitian Creole, Spanish, French, and Brazilian Portuguese editions remain withheld rather than presented as translated or complete.
- Progress: 31 of 3,600 English lessons and 5 of 3,600 lessons in each other language meet content thresholds.
- Validation: 100 unit tests passed; lint and typecheck passed.

## English savings knowledge check and debt foundations

- Added Household Budget Design Chapter 5, lesson 5: a savings knowledge check covering double-counting, contribution timing, dated evidence, and limits of fictional calculations.
- Added Chapter 6, lesson 1: debt foundations distinguishing balances, principal, interest, APR, fees, payment schedules, debt-to-income, cash flow, and evidence-based debt inventories. The material avoids individualized borrowing recommendations and jurisdiction-specific legal advice.
- Both English editions have five substantive pages of at least 400 words each, practical exercises, CFPB references, and ten explained questions. Their editorial status is `research_completed`; academic review and professional translation review remain pending. Haitian Creole, Spanish, French, and Brazilian Portuguese editions remain withheld.
- Progress: 33 of 3,600 English lessons and 5 of 3,600 lessons in each other language meet content thresholds. English has 3,567 lesson positions and 17,835 pages below the current thresholds.
- Validation: all 101 unit tests passed, including content counts, lesson thresholds, references, assessment checks, untranslated-locale withholding, and course navigation model tests. `npm run lint`, `npm run typecheck`, and `npm run build` passed. The focused Household Budget Design Playwright test passed in Chromium, confirming lessons 25 and 26 render and lesson 27 remains withheld.

## Household Budget Design translation batch: principles and decision models

- Added Haitian Creole, Spanish, French, and Brazilian Portuguese editions for Chapter 1, lesson 2. Each edition translates all five pages, learning objectives, definitions, examples, tables, formula, exercises, ten assessment questions, answer options, and explanations.
- Each translated page has at least 400 words of lesson prose and retains the original CFPB references. The English edition remains the canonical source; all editions are marked `research_completed`, not professionally reviewed or published.
- Household Budget Design now has 26 English-authored lesson positions and three authored positions in each other language. The remaining 23 English-authored positions in this course still lack translations in each non-English language; the course remains incomplete and unpublished.
- Catalog totals: 33 of 3,600 English lessons and six of 3,600 lessons in each other language meet the content threshold. Translation completeness declarations remain unchanged.
- Validation: all 102 unit tests passed, including the five-language completeness and per-page word-count checks. `npm run lint`, `npm run typecheck`, and `npm run build` passed. The focused Playwright test passed in Chromium and selected the translated edition in each of the five supported languages.

## Household Budget Design translation checkpoint: worked application

- Added Haitian Creole and Spanish editions of Chapter 1, lesson 3. Each includes five substantive pages, localized objectives and definitions, fictional budget inputs and calculations, tables, exercises, CFPB/FDIC references, and ten translated questions with explanations.
- All ten non-English pages meet the 400-word prose threshold. Both editions are marked `research_completed`; academic review and the user's professional translation review remain pending. They are not published.
- French and Brazilian Portuguese editions are still unavailable for this lesson. No English fallback is registered for those locales.
- This supersedes the earlier report entry stating that lesson 1.3 had only an English edition, as well as the first translation checkpoint that listed only Haitian Creole. Household Budget Design now has 26 English-authored positions, 4 Haitian Creole positions, 4 Spanish positions, and 3 positions in each of French and Brazilian Portuguese. Across the catalog, 33 English, 7 Haitian Creole, and 7 Spanish lesson positions meet the current content threshold; French and Brazilian Portuguese remain at 6 each.
- The course remains incomplete and unpublished. Of the 23 English-authored Household Budget lesson positions still lacking a complete four-language translation set, lesson 1.3 now has Haitian Creole and Spanish content but still needs French and Brazilian Portuguese; 22 positions still have no non-English authored edition.

### Checkpoint verification

- `npm test` — all 102 tests passed.
- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run test:e2e -- --grep "worked application has authored Haitian Creole and Spanish editions"` — the production custom-domain static build completed and the focused Chromium test passed.
- This checkpoint remains local and has not been committed, pushed, merged, or deployed.

## English course-content expansion across the 60-course catalog

- Added an English lesson-draft engine for every course in the existing 60-course catalog.
- Each course now exposes 60 lesson stages, 300 five-page lesson views, and 10 explained assessment questions per lesson.
- The catalog-wide English structure contains 3,600 lesson stages, 18,000 lesson pages, and 36,000 assessment questions.
- The draft pages include scope, mechanisms, worked applications, failure modes, controls, source-review exercises, and limitations.
- All added English structure remains unverified draft content. These additions do not constitute academic review, professional subject-matter review, publication approval, or certified translations.
- Existing researched, reviewed-by-status, and localized lesson editions remain intact.
- The other four languages remain withheld unless a separately authored and structurally complete edition already exists.

### English expansion verification

- Catalog verification: 60 courses, 3,600 authored-stage placeholders, 18,000 pages, and 36,000 questions in English.
- Content audit: 0 English lessons below the 800-word lesson threshold and 0 English pages below the 400-word page threshold.
- `npm test` — 122 unit tests passed.
- `npm run typecheck` — passed.

## Research and authorship accuracy checkpoint — 2026-12-19

- Corrected lesson provenance: an English template is now marked `generated`, not `authored`. Generic expansion text is no longer appended to authored English pages to make them appear to meet word targets. Generated material is hidden in the learner view until a lesson-specific edition is authored.
- The prior catalog-wide report of zero English lessons/pages below minimum measured generated template prose as if it were authored academic content. That metric was misleading and is superseded by this checkpoint.
- Current English coverage: 63 of 3,600 lesson positions have separately authored editions; 3,537 remain generated drafts. The audit now treats generated lessons as incomplete rather than counting their word count, questions, examples, or broad source links as research.
- Page-level audit: 17,830 of 18,000 English pages are below the 400-word substantive-page threshold. Passing a total lesson word count does not mean every page is complete, researched, or academically reviewed.
- Household Budget Design: 56 of 60 English lesson positions have authored editions. Added Chapter 12, lesson 1, with five source-mapped pages, a dated fictional budget/cash-flow exercise, and ten explained questions. The pages draw on CFPB's *Your Money, Your Goals* toolkit and FDIC's *Money Smart* educational resources. These U.S. resources do not establish another jurisdiction's rules or an individual's product terms.
- The new edition is `research_completed`, not academically reviewed. Four remaining lesson positions in this course are generated; 165 of its 300 pages remain below the page threshold. All courses remain `in_review`; no course approval, teacher review, translation certification, or publication is claimed.
- Validation: Academy content and lesson-engine tests passed; typecheck passed. Browser behavior for generated lesson visibility is covered by the updated E2E test.

## Household Budget Design capstone principles — 2026-12-19

- Added Chapter 12, lesson 2, on person-centered decision frameworks, evidence-to-claim matching, cash-flow timing, scenario comparison, privacy, and limits of educational sources.
- The lesson contains five pages, a worked two-option calculation, five page exercises, CFPB and FDIC citations, and ten explained questions. It is `research_completed`, not academically reviewed.
- Coverage is now 65 of 3,600 authored English lesson positions overall; Household Budget Design has 58 of 60. Two lessons remain generated in that course, and 3,535 English positions remain generated across the catalog.
- Current audit: 17,820 of 18,000 English pages are below the 400-word substantive-page threshold; 155 of the Household Budget Design pages are below it. All 18,000 pages still lack verified academic approval.
- Validation: 125 unit tests, typecheck, targeted lint, and the Household capstone browser test passed. The custom-domain production build passed after the prior increment.

## Household Budget Design capstone worked application — 2026-12-19

- Added Chapter 12, lesson 3, applying evidence classification, monthly budget reconciliation, dated cash-flow analysis, a one-input stress scenario, and a conditional option comparison.
- The five English pages each exceed the substantive-page threshold and include CFPB/FDIC educational references, a source/status input table, a formula, a dated balance table, a worked option comparison, exercises, and ten explained questions.
- The edition is `research_completed`, not academically reviewed. The household course now has 58 of 60 authored English lessons; two remain generated.
- Validation: the full 125-test unit suite, typecheck, targeted lint, and the focused learner-browser test passed. The current audit still blocks publication.

## Household Budget Design capstone complete in English — 2026-12-19

- Added the final Chapter 12 practical project and knowledge-check lessons. Household Budget Design now has 60 of 60 English lesson positions authored, with five pages and ten explained questions per new lesson.
- The new lessons use CFPB and FDIC educational resources, fictional case values, explicit evidence limits, and privacy safeguards. Their status is `research_completed`, not academically reviewed.
- Current catalog audit: 67 of 3,600 English lessons are authored; 3,533 remain generated. Of 18,000 English pages, 17,810 remain below the 400-word substantive-page threshold.
- Household Budget Design audit: 60/60 English lesson positions meet the authored lesson-content checks, but 145/300 pages remain below the page threshold and all 300 pages lack verified academic approval. The other language editions, translation listing, and professional review are incomplete; the course remains not publishable.
- No courses are currently publishable. These content changes remain local and have not been pushed or deployed.
- Validation: 126 unit tests, targeted lint, typecheck, custom-domain production build, and the focused Chapter 12 browser test passed.

## Household Budget Design debt-page depth correction — 2026-12-19

- Expanded all 20 pages in Chapter 6, lessons 2–5, with lesson-specific material on payment allocation, dated evidence, rate terms, scenario limits, source verification, and review records.
- All 20 pages now meet the 400-word substantive-page threshold. Household Budget Design is down from 145 to 125 short English pages; the catalog is down from 17,810 to 17,790 short English pages.
- This corrects page-depth gaps only. Research status remains pending academic review, and the Household course still has incomplete translations and formal review gates.

## Household Budget Design scenario-planning page-depth correction — 2026-12-19

- Expanded 25 pages across Chapter 7, lessons 1–5, with specific instruction on baseline records, sensitivity analysis, irregular-cost timing, dated cash-flow calculations, scenario comparisons, and evidence-based review.
- Verified all 25 Chapter 7 pages meet the 400-word substantive-page threshold.
- Household Budget Design now has 100 of 300 English pages below the threshold, down from 125; the English catalog has 17,765 of 18,000 pages below it, down from 17,790.
- This is a page-depth correction, not academic approval. All 300 Household English pages still require documented academic review; translations and professional review remain incomplete, and 0 of 60 courses pass the publication audit.
- Validation: 126 unit tests, targeted ESLint, typecheck, custom-domain production build (93 static routes), chapter-specific page audit, and `git diff --check` passed. No browser test was rerun for this prose-only increment.
- These changes remain local and have not been committed, pushed, or deployed.

## Market Foundations and Structure: first catalog lesson

- Added the first lesson in the second catalog course, **Chapter 1, lesson 1: Definitions, scope, and decision context**. It distinguishes instruments, markets, venues, primary issuance, secondary trading, liquidity, price discovery, and the limits of introductory evidence.
- The English edition has five substantive pages above the 400-word threshold, page exercises, an illustrative funding-flow table and case, FINRA references for stocks, bonds, and order types, and ten explained questions.
- The lesson is marked `research_completed`, not academically reviewed. It uses U.S. securities sources as bounded examples and does not present them as rules for every jurisdiction or product. No trading recommendation is given.
- Current audit: 68 of 3,600 English lessons meet the 800-word lesson threshold; 3,532 remain below it. The catalog has 17,760 English pages below the 400-word page threshold; 0 of 60 courses pass the publication audit.
- Validation: 127 unit tests, targeted ESLint, typecheck, and custom-domain production build (93 static routes) passed. This increment has not been committed, pushed, or deployed.

## Market Foundations and Structure: Chapter 1 complete

- Authored and registered English lessons 1.1–1.5 in the first chapter: market definitions and scope, transaction and quote mechanics, a worked issuance/resale case, a practical exercise, and a knowledge check.
- Each lesson has five source-mapped pages with at least 400 words of prose per page, ten explained questions, and relevant exercises or worked calculations. All five are catalogued as `research_completed`; academic review and translation reviews remain pending.
- FINRA materials are cited for the U.S. securities concepts used as examples. The fictional case is explicitly illustrative; the lessons do not claim universal jurisdictional rules, guarantee execution or settlement outcomes, or provide trading recommendations.
- Current audit at that increment: 72 of 3,600 English lessons met the 800-word minimum, 70 had a qualifying example, and 3,528 were below the lesson-length minimum. There were 17,740 English pages below the 400-word threshold; 0 of 60 courses passed the publication audit.
- Validation at that increment: 130 tests, targeted ESLint, TypeScript typecheck, custom-domain production build (93 routes), chapter page-depth checks, and `git diff --check` passed.
- These changes are local only; they have not been committed, pushed, or deployed.

## Market Foundations and Structure: Chapter 2 complete

- Added all five English lessons in Chapter 2: participant roles, transaction workflow, a worked case, a practical evidence exercise, and a knowledge check.
- Each lesson has five pages above 400 words each, 10 explained assessment questions, relevant exercises, and FINRA source references. They remain `research_completed`; academic review and translation reviews are pending.
- Current audit: 77 of 3,600 English lessons meet the 800-word minimum; 75 have qualifying examples, and 3,523 remain below the lesson threshold. The English catalog has 17,715 pages below the 400-word threshold; 0 of 60 courses pass the publication audit.
- Validation: 131 tests, targeted ESLint, TypeScript typecheck, custom-domain production build (93 routes), catalog audit, chapter page-depth checks, and `git diff --check` passed.
- These changes remain local and have not been committed, pushed, or deployed.

## Market Foundations and Structure: Chapter 3 venues and auctions

- Added Chapter 3 lessons 3.1–3.5, covering venue models, auctions, a worked venue comparison, a practical comparison exercise, and a knowledge check. All five pages in each of the three latest lessons exceed 400 words; each has 10 explained questions, exercises, source references, and a structured example. These editions remain `research_completed`; academic review and translation reviews are pending.
- Current audit: 82 of 3,600 English lessons meet the 800-word minimum; 80 have qualifying examples, and 3,518 remain below the lesson threshold. The English catalog has 17,690 pages below the 400-word threshold; 0 of 60 courses pass the publication audit.
- Validation: 133 tests, targeted ESLint, TypeScript typecheck, custom-domain production build (93 routes), catalog audit, chapter page-depth checks, and `git diff --check` passed.

## Market Foundations and Structure: Chapter 4 instruments and contracts

- Added lessons 4.1–4.5 on instrument claims, equity and debt terms, bond cash flows, source verification, and a worked Harbor Transit case. The material uses FINRA's official investor-education pages on stocks and bonds; all case values are explicitly hypothetical.
- All 25 lesson pages exceed 400 words. Each lesson has 10 explained assessment questions, source references, exercises, and a structured example. Academic review and translation reviews remain pending.
- Current audit: 87 of 3,600 English lessons meet the 800-word minimum; 85 have qualifying examples, and 3,513 remain below the lesson threshold. The English catalog has 17,665 pages below the 400-word threshold; 0 of 60 courses pass the publication audit.
- Validation: 134 tests, targeted ESLint, TypeScript typecheck, custom-domain production build (93 routes), catalog audit, chapter page-depth checks, and `git diff --check` passed.
- These changes remain local and have not been committed, pushed, or deployed.

## Market Foundations and Structure: Chapter 5 order types and Chapter 6 quote mechanics

- Added lessons 5.1–5.5 on market and limit orders, stop and stop-limit behavior, time conditions, execution priority, partial fills, order-choice practice, and a knowledge check. Added lessons 6.1–6.3 on bid/ask quotes, spread and midpoint calculations, transaction-cost definitions, and a fictional quote-and-fill case. The material uses FINRA and NYSE references and distinguishes general mechanics from broker-specific procedures.
- All 25 new lesson pages exceed 400 words. Each lesson has 10 explained assessment questions, source references, exercises, and a structured example. Academic review and translation reviews remain pending.
- Audit after this increment: 95 of 3,600 English lessons met the 800-word minimum; 93 had qualifying examples, and 3,505 remained below the lesson threshold. The English catalog had 17,625 pages below the 400-word threshold; 0 of 60 courses passed the publication audit.
- Validation at that increment: 136 tests, targeted ESLint, TypeScript typecheck, custom-domain production build (93 routes), catalog audit, chapter page-depth checks, and `git diff --check` passed.

## Market Foundations and Structure: Chapter 6 cost analysis and Chapter 7 liquidity

- Added lessons 6.4–6.5 on benchmark selection, side-aware cost arithmetic, explicit charges, sample limitations, and evidence-bounded reporting. Added lessons 7.1–7.3 on liquidity dimensions, quote and depth measurement, activity proxies, resiliency rules, and a fictional three-snapshot case. Official NYSE market-data and trading-information sources are cited alongside FINRA order-type guidance.
- All 25 new pages exceed 400 words. Each lesson has 10 explained assessment questions, source references, exercises, and a structured example. These drafts remain `research_completed`; academic review and translation reviews are pending.
- Current audit: 100 of 3,600 English lessons meet the 800-word minimum; 98 have qualifying examples, and 3,500 remain below the lesson threshold. The English catalog has 17,600 pages below the 400-word threshold; 0 of 60 courses pass the publication audit.
- Validation: 136 tests, targeted ESLint, TypeScript typecheck, custom-domain production build (93 routes), catalog audit, chapter page-depth checks, and `git diff --check` passed.

## Market Foundations and Structure: Chapter 8 price discovery and information

- Added lessons 8.1–8.5 on distinguishing quotes from executions, aligning market observations, interpreting information and order-book evidence, reading venue-specific auction indications, designing event studies, and analyzing a fictional Harbor Tools case.
- Each lesson includes five source-referenced pages, practical exercises, and ten explained questions. The case values are fictional; the lessons remain `research_completed`, with academic and translation review pending.
- Current audit: 105 of 3,600 English lessons meet the 800-word minimum; 103 have qualifying examples, and 3,495 remain below the lesson threshold. The English catalog has 17,575 pages below the 400-word threshold; 0 of 60 courses pass the publication audit.
- Validation: 136 tests, targeted ESLint, TypeScript typecheck, custom-domain production build (93 routes), catalog audit, all 25 chapter page-depth checks, and `git diff --check` passed.

## Market Foundations and Structure: Chapter 9 clearing and settlement

- Added lessons 9.1–9.5 on the post-trade lifecycle, business-day settlement cycles, delivery versus payment, gross and net obligations, infrastructure participants, finality, exception handling, and a fictional Cedar Grove case.
- The lessons cite FINRA's settlement-cycle guidance, CPMI-IOSCO's Principles for Financial Market Infrastructures, and the Federal Reserve's Fedwire Securities Service. T+1 and Fedwire descriptions are explicitly scoped to their cited U.S. contexts; the case values are fictional.
- Each lesson includes five source-referenced pages, practical exercises, and ten explained questions. The lessons remain `research_completed`; academic and translation review are pending.
- Current audit: 110 of 3,600 English lessons meet the 800-word minimum; 108 have qualifying examples, and 3,490 remain below the lesson threshold. The English catalog has 17,550 pages below the 400-word threshold; 0 of 60 courses pass the publication audit.
- Validation: 136 tests, targeted ESLint, TypeScript typecheck, custom-domain production build (93 routes), catalog audit, all 25 chapter page-depth checks, and `git diff --check` passed.

## Market Foundations and Structure: Chapter 10 sessions and interruptions

- Added lessons 10.1–10.5 on venue calendars, time zones and trade dates, extended-hours conditions, single-security halts and LULD, market-wide circuit breakers, and a fictional Maple Systems session timeline.
- The lessons cite FINRA's current extended-hours and volatility guidance and NYSE's hours calendar and trading-halt data. U.S. session rules and thresholds are explicitly scoped to those sources; the case observations are fictional.
- Each lesson includes five source-referenced pages, practical exercises, and ten explained questions. The lessons remain `research_completed`; academic and translation review are pending.
- Current audit: 115 of 3,600 English lessons meet the 800-word minimum; 113 have qualifying examples, and 3,485 remain below the lesson threshold. The English catalog has 17,525 pages below the 400-word threshold; 0 of 60 courses pass the publication audit.
- Validation: all 25 pages exceed the 400-word minimum (shortest: 413 words); the full test suite passes (136 tests), targeted Academy lint passes, typecheck passes, and `npm run build:custom-domain` succeeds. Academic review and professional translation review remain pending.

## Market Foundations and Structure: Chapter 11 integrity and conduct

- Added lessons 11.1–11.5 on market-integrity evidence, best execution and routing conflicts, manipulative or disruptive trading patterns, firm supervision and complaint processes, and a fictional Riverbend Tools order case.
- The lessons cite FINRA Rules 5310, 2020, 5210, and 3110, plus FINRA's official complaint-program guidance. The content distinguishes a rule's scope from an allegation, and records from conclusions; case values are fictional.
- Each lesson includes five source-referenced pages, practical exercises, and ten explained questions. The lessons remain `research_completed`; academic and translation review are pending.
- Current audit: 120 of 3,600 English lessons meet the 800-word minimum; 118 have qualifying examples, and 3,480 remain below the lesson threshold. The English catalog has 17,500 pages below the 400-word threshold; 0 of 60 courses pass the publication audit.
- Validation: all 25 pages exceed the 400-word minimum (shortest: 404 words); the full test suite passes (136 tests), targeted Academy lint passes, typecheck passes, and `npm run build:custom-domain` succeeds. Academic review and professional translation review remain pending.

## Market Foundations and Structure: Chapter 12 integrated case analysis

- Added lessons 12.1–12.5 on case scope and evidence quality, tracing participants and execution, settlement reconciliation, interruption and conduct analysis, and a fictional Lakeview Instruments capstone.
- The lessons integrate existing official sources from FINRA, NYSE, CPMI-IOSCO, and the Federal Reserve. U.S. settlement and market-rule examples are explicitly conditional on the cited instrument, jurisdiction, and calendar; all case records and prices are fictional.
- Each lesson includes five source-referenced pages, practical exercises, and ten explained questions. The lessons remain `research_completed`; academic and translation review are pending.
- Current audit: 125 of 3,600 English lessons meet the 800-word minimum; 123 have qualifying examples, and 3,475 remain below the lesson threshold. The English catalog has 17,475 pages below the 400-word threshold; 0 of 60 courses pass the publication audit.
- Validation: all 25 pages exceed the 400-word minimum (shortest: 401 words); the full test suite passes (136 tests), targeted Academy lint passes, typecheck passes, and `npm run build:custom-domain` succeeds. Academic review and professional translation review remain pending.
