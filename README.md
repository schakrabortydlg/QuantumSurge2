# Quantum Surge

An accessible, adaptive Security+ preparation MVP for veterans and adult learners. It is built
with Next.js App Router, TypeScript, Tailwind CSS, Supabase-ready Postgres/RLS migrations, and a
server-only OpenAI tutor route.

The product uses original representative curriculum content aligned to the **SY0-701** five-domain
blueprint: General Security Concepts (12%), Threats, Vulnerabilities, and Mitigations (22%),
Security Architecture (18%), Security Operations (28%), and Security Program Management and
Oversight (20%). Confirm the current blueprint before publishing production content at the
[official CompTIA objectives page](https://www.comptia.org/training/resources/exam-objectives/comptia-security-701-exam-objectives).

## Included MVP flows

- Public marketing pages, program information, veteran/adult-learner message, and FAQ.
- Account entry and accessible multi-step onboarding.
- Cross-domain diagnostic, results snapshot, explainable mastery rules, and adaptable six-week plan.
- Responsive learner dashboard, lesson player, formative knowledge check, plan completion, and resume links.
- Quantum AI tutor UI plus a secure, rate-limited Next.js server route. Without an API key it provides a safe local demo response.
- Admin content-manager and import workflow UI with a CSV starter template.
- Supabase schema, seed data, RLS policies, learner-owned records, advisor grants, and content-version fields.

## Run locally

1. Install Node.js 20+ and pnpm.
2. Copy `.env.example` to `.env.local`; the app opens in demo mode without any credentials.
3. Install packages with `pnpm install`.
4. Start with `pnpm dev`, then open `http://localhost:3000`.
5. Run `pnpm test` for the rules-engine checks and `pnpm build` before deployment.

## Supabase setup

1. Create a Supabase project and add its URL and anonymous key to `.env.local`. Keep the service-role key server-only.
2. Apply `supabase/migrations/202608020001_initial_schema.sql`, then `supabase/seed.sql`.
3. Configure Supabase Auth email/password (or your chosen provider). Create a `profiles` record after signup, defaulting to `learner`.
4. Assign `admin` only through a trusted server-side/SQL workflow. Do not set it from client input.
5. Replace demo-state components with Supabase queries/actions; use the supplied RLS policies as the database boundary, not just interface hiding.

## OpenAI setup

Set `OPENAI_API_KEY` and `OPENAI_MODEL` only in Vercel/Supabase server environment settings.
`app/api/tutor/route.ts` is the only OpenAI call site. It restricts context to approved representative
course material, rate limits requests in-process for the MVP, validates message length, and falls
back safely when the model is unavailable. In production, move rate limiting to a shared store and
persist opt-in conversation history under the supplied RLS tables.

## Content workflow

See `content/README.md` and `content/import-template.csv`. Original or team-approved content only.
Required mappings and explanations must be present before content is published. Retain the original
content version whenever existing learner attempts or completions reference it.

## Deploy to Vercel

Import this repository into Vercel, add the `.env.example` values as project environment variables,
and deploy. Keep `OPENAI_API_KEY` and `SUPABASE_SERVICE_ROLE_KEY` off the client and out of Git.

## Verification checklist

- [x] Onboarding, diagnostic completion, plan generation, lesson progress, and recommendation change are demonstrable in the UI.
- [x] Rules engine test covers remediation and higher mastery thresholds.
- [x] Core navigation, forms, progress feedback, and quiz controls have semantic labels and keyboard focus states.
- [x] RLS migration scopes learner records and gates curriculum management by role.
- [ ] Connect live Supabase Auth and run the policy checks with separate learner/admin accounts before a production release.
- [ ] Perform a final browser/device and screen-reader audit after production content and media are added.
