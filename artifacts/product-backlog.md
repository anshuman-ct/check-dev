# Product Backlog: Simple Todo Web Application

## Product Goal
Deliver a frictionless todo web app that enables users to sign up quickly and manage daily tasks with essential CRUD functionality, without feature bloat.

## Scope
- In scope: email/password authentication (no email verification), task CRUD, personal dashboard, basic account protection controls.
- Out of scope: team collaboration, labels/tags, subtasks, advanced filtering, email verification flow.

## Personas
1. **High-Intent Individual User**
   - Wants to capture tasks immediately with minimal setup.
2. **Returning Solo User**
   - Needs a clean dashboard to update daily task status quickly.

## Assumptions & Constraints
- No email verification in MVP.
- Sign-up includes confirm password to reduce credential typos.
- Throttling/rate limiting required to reduce automated account creation.
- Data model uses `users` and `todos` with `todos.user_id` foreign key.

## Milestone Plan

### Milestone 1 — Foundation & Auth
- Story 1.1 User sign-up with email/password
- Story 1.2 Confirm password validation
- Story 1.3 Login and logout flow
- Story 1.4 Sign-up throttling / abuse protection

### Milestone 2 — Core Task Management
- Story 2.1 Create todo item
- Story 2.2 View personal todo list
- Story 2.3 Mark todo complete/incomplete
- Story 2.4 Inline edit todo
- Story 2.5 Delete todo

### Milestone 3 — UX Quality & Readiness
- Story 3.1 Pending vs completed visual distinction
- Story 3.2 Keyboard submission with Enter key
- Story 3.3 Empty/error states and basic validation feedback

---

## User Stories with Acceptance Criteria

## Milestone 1 — Foundation & Auth

### Story 1.1 — Sign up with email and password
**As a** new user  
**I want** to create an account using email and password  
**So that** I can immediately access my todo dashboard.

**Acceptance Criteria (Given/When/Then)**
1. **Given** I am on the sign-up page, **when** I submit a valid email and password, **then** my account is created and I am signed in.
2. **Given** my account is created, **when** sign-up completes, **then** I am redirected to my dashboard without email verification.
3. **Given** I submit an invalid email format, **when** I attempt sign-up, **then** I see a clear validation error and account creation is blocked.

### Story 1.2 — Confirm password at sign-up
**As a** new user  
**I want** to confirm my password during registration  
**So that** I avoid account lockout caused by mistyped credentials.

**Acceptance Criteria (Given/When/Then)**
1. **Given** I am signing up, **when** password and confirm password do not match, **then** sign-up is blocked with an inline mismatch message.
2. **Given** the two passwords match and all fields are valid, **when** I submit, **then** sign-up proceeds successfully.

### Story 1.3 — Log in and log out
**As a** registered user  
**I want** to log in and log out securely  
**So that** I can access only my own tasks.

**Acceptance Criteria (Given/When/Then)**
1. **Given** I have a valid account, **when** I enter correct credentials, **then** I am logged in and taken to my dashboard.
2. **Given** I enter incorrect credentials, **when** I submit login, **then** I see an authentication error and remain logged out.
3. **Given** I am logged in, **when** I click logout, **then** my session is terminated and I am returned to the login screen.

### Story 1.4 — Throttle repeated sign-up attempts
**As a** product owner  
**I want** automated sign-up attempts to be throttled  
**So that** spam/bot account creation risk is reduced.

**Acceptance Criteria (Given/When/Then)**
1. **Given** repeated rapid sign-up attempts from the same source, **when** a configured threshold is exceeded, **then** further attempts are temporarily blocked.
2. **Given** a throttled request, **when** the block is active, **then** the user receives a generic retry-later message.
3. **Given** the cooldown period expires, **when** a new valid attempt is made, **then** sign-up can proceed.

## Milestone 2 — Core Task Management

### Story 2.1 — Create a todo with title and optional notes
**As a** logged-in user  
**I want** to add a task with a required title and optional notes  
**So that** I can capture responsibilities quickly.

**Acceptance Criteria (Given/When/Then)**
1. **Given** I am on my dashboard, **when** I enter a valid title and submit, **then** a new pending todo is created and shown in my list.
2. **Given** I provide optional notes, **when** I create the todo, **then** notes are saved with the task.
3. **Given** title is empty, **when** I submit, **then** creation is blocked and a validation message is displayed.

### Story 2.2 — View my personal todo list
**As a** logged-in user  
**I want** to see a list of my todos  
**So that** I can track my workload at a glance.

**Acceptance Criteria (Given/When/Then)**
1. **Given** I am authenticated, **when** I open the dashboard, **then** I see only tasks associated with my account.
2. **Given** I have no tasks, **when** dashboard loads, **then** I see a helpful empty state.
3. **Given** I have tasks, **when** dashboard loads, **then** each task shows status, title, and available actions.

### Story 2.3 — Mark task complete or incomplete
**As a** logged-in user  
**I want** to toggle task completion with a checkbox  
**So that** I can reflect progress.

**Acceptance Criteria (Given/When/Then)**
1. **Given** a task is pending, **when** I check its checkbox, **then** its status updates to completed.
2. **Given** a task is completed, **when** I uncheck its checkbox, **then** its status updates back to pending.
3. **Given** status changes, **when** update succeeds, **then** the UI reflects the new state immediately.

### Story 2.4 — Inline edit task text
**As a** logged-in user  
**I want** to edit task text inline  
**So that** I can quickly correct or refine tasks.

**Acceptance Criteria (Given/When/Then)**
1. **Given** I choose to edit a task, **when** I update title/notes and save, **then** changes persist and display in the list.
2. **Given** I clear the title while editing, **when** I try to save, **then** save is blocked with validation feedback.
3. **Given** I cancel edit mode, **when** I exit, **then** original task content remains unchanged.

### Story 2.5 — Delete a task
**As a** logged-in user  
**I want** to delete tasks I no longer need  
**So that** my list stays focused.

**Acceptance Criteria (Given/When/Then)**
1. **Given** a task exists in my list, **when** I click delete and confirm, **then** the task is removed from my list.
2. **Given** a task is deleted, **when** I refresh the dashboard, **then** the task no longer appears.
3. **Given** I attempt to delete another user’s task via direct request, **when** authorization is checked, **then** the operation is denied.

## Milestone 3 — UX Quality & Readiness

### Story 3.1 — Distinguish pending vs completed tasks visually
**As a** logged-in user  
**I want** completed and pending tasks to look different  
**So that** I can scan status quickly.

**Acceptance Criteria (Given/When/Then)**
1. **Given** I view my list, **when** tasks include mixed statuses, **then** pending and completed items are visually distinct.
2. **Given** a task status changes, **when** update is successful, **then** its visual styling updates accordingly.

### Story 3.2 — Support Enter key for quick add
**As a** logged-in user  
**I want** to press Enter to add a task  
**So that** I can capture tasks faster.

**Acceptance Criteria (Given/When/Then)**
1. **Given** title input is focused with valid content, **when** I press Enter, **then** a new task is created.
2. **Given** title input is empty, **when** I press Enter, **then** no task is created and validation is shown.

### Story 3.3 — Show useful empty and error states
**As a** logged-in user  
**I want** clear feedback for empty lists and errors  
**So that** I understand what to do next.

**Acceptance Criteria (Given/When/Then)**
1. **Given** my list is empty, **when** dashboard renders, **then** I see an encouraging empty-state prompt.
2. **Given** a create/update/delete request fails, **when** the failure occurs, **then** I see a non-technical error message and can retry.
3. **Given** validation fails on any form, **when** I submit invalid data, **then** I see field-level guidance.

---

## Prioritization (MoSCoW)
- **Must Have:** 1.1, 1.2, 1.3, 2.1, 2.2, 2.3, 2.5
- **Should Have:** 1.4, 2.4, 3.1
- **Could Have:** 3.2, 3.3
- **Won’t Have (MVP):** Email verification, collaboration, subtasks, tags
