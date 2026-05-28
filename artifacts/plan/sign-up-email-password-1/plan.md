# Implementation Plan — Issue #1: Sign up with email and password

## Objective
Implement Story 1.1 from backlog: allow a new user to sign up with valid email/password, auto-sign in, redirect to dashboard, and block invalid email format.

## Current State
Repository currently only contains product docs and no application code. To satisfy the story, we need to scaffold a minimal app foundation and implement the auth sign-up flow.

## Scope for this story
1. Scaffold minimal web app structure for auth + dashboard flow.
2. Implement sign-up form with email/password fields and validation.
3. Validate email format client-side and server-side.
4. Create user account persistence (in-memory for now, pending DB stories).
5. Create session after successful sign-up.
6. Redirect authenticated user to dashboard immediately after sign-up.
7. Add tests covering acceptance criteria.

## Out of scope
- Confirm password field (Story 1.2)
- Login/logout (Story 1.3)
- Throttling (Story 1.4)
- Todo CRUD features (Milestone 2)

## Implementation Units
1. **Project bootstrap**
   - Create Node + Express + TypeScript app structure under `/workspace/app`.
   - Add test tooling (Vitest + Supertest) and lint/build scripts.
   - Ensure `.gitignore` exists at root.
2. **Auth domain + storage**
   - Create user model and in-memory user repository.
   - Add email validation utility.
3. **Session/auth handling**
   - Configure cookie-based session middleware.
   - Add helper to set authenticated session on successful signup.
4. **Sign-up API endpoint**
   - `POST /api/auth/signup` with payload `{ email, password }`.
   - Validate required fields + email format.
   - Reject duplicate email.
   - Create user and set session.
5. **UI pages**
   - `/signup` page with form and inline validation messaging.
   - `/dashboard` page requiring auth; redirect unauthenticated users to `/signup`.
   - On successful signup, redirect to `/dashboard`.
6. **Tests**
   - API tests for valid signup, invalid email, duplicate email.
   - Integration test for redirect to dashboard after signup.

## Validation Plan
- Run `npm run build`
- Run `npm run test`
- Run `npm run lint`

## Risks / Notes
- Since no DB exists yet, use in-memory store with clear abstraction so future DB migration is straightforward.
- Keep implementation minimal and aligned with backlog acceptance criteria.