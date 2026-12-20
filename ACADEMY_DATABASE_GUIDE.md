# CeloHT Academy Database Guide

## Repository boundary

This repository does not contain Supabase migrations or an Academy database implementation. The canonical backend and database are maintained separately. Do not create a parallel schema or weaken security to make local UI progress appear authoritative.

An implementation-safe migration template now exists at
`supabase/migrations/20261220000000_academy_core.sql`. It is not evidence that
it has been applied to Supabase. Before deployment, compare it with the
canonical schema inventory and existing object names to avoid duplicate tables
or conflicting policies.

## Required server state

The backend must persist user enrollment, lesson and page completion, chapter and course progress, exercise submissions, quiz and exam attempts, scores, timestamps, certificates or eligibility records, and review/revision history.

## Security requirements

- Use authenticated user identity as the authorization boundary.
- Apply RLS or equivalent server authorization to every learner record.
- Validate assessment submissions and calculate authoritative scores server-side.
- Never accept client-side final scores or completion claims as authority.
- Store service-role credentials only on the backend.
- Restrict academic and translation review operations to authorized roles.
- Log content publication and reviewer changes without exposing private learner data.

## Migration safety

Before a migration:

1. inventory existing tables and dependencies;
2. design backward-compatible constraints and indexes;
3. preserve existing learner and content records;
4. test migration and rollback on a copy;
5. verify RLS and authorization;
6. document the migration and operational status.
