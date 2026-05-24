# Delivery Phases

ScheduleMe will be built phase by phase. A phase is only complete when its behavior works locally and the relevant automated checks pass.

## Working rule

- Do not start the next phase while the current phase has broken behavior, failing checks, or unresolved core acceptance criteria.
- Prefer small vertical slices that can be run, reviewed, and tested end to end.
- Every phase must define its own test gate before implementation starts.
- When a defect is found inside a phase, fix and retest it before adding new scope.
- Keep documentation updated when a phase resolves product language, architectural decisions, or user-facing behavior.

## Phase 0: Project Foundation

Goal: create the runnable Next.js PWA foundation with Supabase configuration and the first automated checks.

Acceptance criteria:

- The app starts locally.
- The project has linting, formatting, type checking, and a test runner configured.
- Supabase environment variables are documented without committing secrets.
- The first smoke test proves the app renders.

Test gate:

- `npm run lint`
- `npm run typecheck`
- `npm test`
- local browser smoke check

## Phase 1: Guided Intake

Goal: let the user provide the minimum inputs needed for an initial routine.

Acceptance criteria:

- The user can add fixed commitments.
- The user can add flexible activities with duration or frequency.
- The user can set availability windows.
- Defaults exist for well-being constraints.
- Incomplete inputs produce clear validation messages.

Test gate:

- unit tests for validation rules
- component tests for the guided intake flow
- end-to-end test for creating initial routine inputs

## Phase 2: Routine Suggestion

Goal: generate one suggested weekly routine from the user's inputs.

Acceptance criteria:

- Fixed commitments are preserved exactly.
- Flexible activities are placed only inside availability windows.
- Well-being constraints are respected.
- Impossible routines produce a routine conflict instead of a fake schedule.

Test gate:

- unit tests for scheduling rules
- conflict scenario tests
- end-to-end test from intake to suggested routine

## Phase 3: Routine Review and Adjustment

Goal: let the user accept or adjust the suggested routine.

Acceptance criteria:

- The user can inspect the suggested routine by week.
- The user can adjust planned blocks without restarting intake.
- The user can accept a suggestion as the active routine.
- Invalid adjustments are blocked or explained.

Test gate:

- component tests for the routine editor
- unit tests for adjustment validation
- end-to-end test for accepting an active routine

## Phase 4: Study Plan

Goal: create study sessions only after an explicit study-plan request.

Acceptance criteria:

- College commitments do not automatically create study sessions.
- The user can request a study plan for an academic goal.
- Study sessions fit into the active routine rules.
- Study sessions participate in routine conflicts when they do not fit.

Test gate:

- unit tests for study-plan creation rules
- scheduling tests with study sessions
- end-to-end test for requesting and placing a study plan

## Phase 5: Reminders and PWA Polish

Goal: make the active routine useful on mobile through PWA behavior and optional reminders.

Acceptance criteria:

- The PWA installs on supported devices.
- The active routine remains usable on mobile layouts.
- Reminders are optional and tied to planned blocks.
- Reminder setup does not block routine creation.

Test gate:

- responsive browser checks
- PWA manifest/service worker validation
- end-to-end test for enabling a reminder

## Phase exit checklist

Before a phase is considered done:

- All phase acceptance criteria are satisfied.
- All relevant automated checks pass.
- Manual smoke testing was performed for the primary user path.
- Known failures are either fixed or explicitly moved out of scope before continuing.
