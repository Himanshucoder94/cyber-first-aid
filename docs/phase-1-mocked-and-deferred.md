# Phase 1 Mocked And Deferred Scope

Cyber First-Aid Phase 1 is a local demonstration build.

## Mocked Or Local Only

- Incident records are created from local TypeScript sample data.
- The questionnaire stores answers in browser state only.
- The questionnaire restores progress from browser session storage only.
- Action completion is stored in browser state only.
- Action completion resets on refresh.
- Incident history displays sample incidents from `lib/local-demo-data.ts`.
- Action plans come only from deterministic curated playbooks in `lib/playbooks.ts`.

## Not Connected

- Supabase is not connected.
- No authentication provider is configured.
- No server-side user authorization is implemented yet.
- No database migrations are applied.
- No external reporting portal is contacted.
- No bank, police authority or government service is contacted.
- No OpenAI API call or LLM-based recovery instruction generation is used.
- No file upload or evidence storage is implemented.
- No payment processing is implemented.

## Architecture Notes For Later Phases

- `lib/types.ts` defines incident, questionnaire, playbook and action models.
- `lib/schemas.ts` mirrors the incident data shape with Zod validation.
- The route structure leaves room for server-side authorization and database-backed incident pages.
- A future PostgreSQL schema should persist incidents, answers, action completion events and evidence metadata.
- Future Supabase work should add server-side authorization, row-level security and audited writes before real user data is stored.
- Before public deployment, replace local demo state with server-authorized persistence and clear data-retention controls.

## Safety Language Constraints

The application must not claim that something is completely safe. It must not
promise recovery of money. It must not claim that any bank, police authority,
government portal or external service has been contacted unless a real
integration confirms that action.
