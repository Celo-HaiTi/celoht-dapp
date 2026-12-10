# CeloHT Academy Quality Assurance

## Publication gates

A course cannot be published until:

- all curriculum and lesson relationships are valid;
- every lesson has the required pages and substantive content;
- exercises and at least ten explained questions exist;
- references are structured and HTTPS-verifiable;
- no repeated or generated-template content remains;
- five-language structure and translation completion pass;
- academic review is approved;
- professional translation review is approved for all five languages.

## Reviewer evidence

Record reviewer identity, status, date, and revision history through a server-backed, authorized workflow. Browser-only review records are drafts, not approvals.

## Test commands

- `npm test`
- `npm run lint`
- `npm run typecheck`
- `npm run build`
- `npm run test:e2e`

Tests must cover catalog structure, missing translations, duplicate content, lesson navigation, progress, assessments, server validation, authorization, responsive layouts, and accessibility. A passing unit suite does not prove academic accuracy or backend persistence.
