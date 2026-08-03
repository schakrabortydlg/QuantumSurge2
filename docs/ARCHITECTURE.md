# Quantum Surge MVP architecture

## Target structure

```
app/                    Route-level UI and server handlers
  (marketing)/          Public program and information pages
  (app)/                Authenticated learner routes
  admin/                Restricted content-manager routes
  api/tutor/            Server-only OpenAI tutor handler
components/             Accessible reusable interface components
lib/                    Curriculum data, recommendation rules, validation, Supabase clients
supabase/migrations/    Versioned schema, indexes, RLS policies, seed curriculum
content/                Team-owned CSV import template and guide
tests/                  Unit and flow-verification tests
```

## Data model and migration plan

1. **Foundation** – create `profiles`, `user_preferences`, role enum and update timestamp helper.
2. **Curriculum** – create versioned `exam_versions`, `domains`, `objectives`, `lessons`,
   `lesson_objectives`, `resources`, `questions`, `question_objectives`, and `assessments`.
   Curriculum records have a status and version number; joins retain their original IDs so
   learner history remains attributable after an update.
3. **Learning records** – create `assessment_attempts`, `assessment_answers`,
   `learner_objective_mastery`, `study_plans`, `study_plan_items`, and `lesson_progress`.
4. **Private AI and operations** – create `tutor_conversations`, `tutor_messages`,
   `content_imports`, and `audit_logs`, with indexes for dashboard queries and message lookup.
5. **RLS** – learners can read published curriculum and only their own learning, profile and
   tutor data. Admins may manage curriculum/imports. Advisors can view only learners explicitly
   granted through `advisor_learner_access`.
6. **Seed data** – insert the SY0-701 exam version, its five weighted domains, representative
   original objectives, lessons, resources and diagnostic questions.

## Implementation sequence

1. Deliver the brand foundation, public pages and accessible app shell.
2. Add onboarding, diagnostic scoring, explainable mastery rules and six-week plan generation.
3. Deliver dashboard, lesson player, quizzes, rescheduling and progress feedback.
4. Add protected route boundaries, Supabase integration, RLS migration and imports.
5. Add the server-only Quantum tutor with approved-content context, rate limits and citations.
6. Verify core learner flows, authorization, keyboard use and mobile layouts; document local and
   Vercel deployment.

## MVP execution note

The interface ships with local demo data so reviewers can use the whole learner flow before a
Supabase project is configured. Production persistence is supplied through the accompanying
Supabase schema and environment configuration.
