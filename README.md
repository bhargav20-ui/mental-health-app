# Mental Health Support Platform

A React application backed by Supabase for student wellbeing check-ins, mood tracking, self-help resources, account profiles, and a supportive chat companion.

> This is a student project, not a medical device or clinical service. It does not diagnose, treat, monitor emergencies, or replace qualified mental-health support.

## Current application

- Supabase email/password authentication.
- Protected dashboard, profile, settings, resources, mood tracker, and support companion routes.
- Mood reflections and recent mood history.
- A rule-based conversational support companion with basic keyword-based crisis messaging.
- Supabase-backed chat and mood data, subject to the project's database Row Level Security (RLS) policies.

**Important implementation note:** The active route imports `src/pages/Chatbot.js`, which currently generates deterministic template-based responses. The separate `AIChatbot.jsx` and Supabase Edge Function are experimental code and are not the active chat route. Do not describe the active companion as an LLM-powered chatbot until that integration is completed and tested.

## Technology

- React 18
- Create React App / `react-scripts`
- React Router
- Supabase Auth and Postgres
- Recharts and Lucide React

## Run locally

Use Node.js 18 or 20.

```bash
npm install
cp .env.example .env
npm start
```

On Windows PowerShell:

```powershell
npm install
Copy-Item .env.example .env
npm start
```

Open http://localhost:3000.

Set these values in `.env`:

```dotenv
REACT_APP_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
REACT_APP_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

The Supabase anon/publishable key is designed to be present in a browser application. It does **not** protect data by itself. Never use a Supabase `service_role` key in this repository or in browser code.

## Database and privacy requirements

Before deploying or using real student data, verify that Row Level Security is enabled on every table and that policies restrict reads, inserts, updates, and deletes to the authenticated owner. Review at least:

- `profiles` — owner should match `auth.uid()`.
- `moods` — `user_id` should match `auth.uid()`.
- `chat_messages` — access must be limited to the authenticated user's conversation.
- `chat_conversations` — `user_id` should match `auth.uid()`.
- `crisis_alerts` — do not expose crisis notes to other students or anonymous users; define a narrowly scoped, authorized staff workflow before enabling this table.

The repository does not currently contain a complete Supabase schema and RLS migration set, so the database policies have not been independently verified. Do not deploy with real student information until those policies have been reviewed in the Supabase project.

## Safety boundaries

- The support companion is not a therapist, diagnosis tool, or emergency response service.
- Keyword matching can miss crisis language and can also produce false positives. It must never be treated as a reliable risk assessment.
- Do not promise that a counselor or administrator has been notified unless a real, tested alert workflow exists.
- Use locally verified crisis and emergency resources, and direct users at immediate risk to local emergency services and trusted people.
- Store only the minimum data needed. Provide clear retention and account-deletion procedures before production use.

## Scripts

```bash
npm start
npm test
npm run build
```

## Deployment status

The React application can be built as a static site, but this repository is not yet marked deployment-ready. First verify the Supabase RLS policies, remove the unused experimental authentication path, and test the active application end-to-end. Configure the two `REACT_APP_*` environment variables in the chosen hosting provider; these values are embedded in the public frontend bundle, so only the anon key belongs there.

## Author

Bhargav · https://github.com/bhargav20-ui
