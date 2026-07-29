# Cyber First-Aid

Cyber First-Aid is a mobile-first cyber-incident triage and recovery application for Indian consumers and families.

The Phase 1 promise is: "Something suspicious happened? Know what to do in under 60 seconds."

## Current Phase 1 Scope

- Public landing page.
- Responsive local dashboard shell.
- "I may have been scammed" questionnaire.
- Persistent urgent warning for time-sensitive answers.
- Deterministic incident-to-playbook routing.
- Local action-plan page with local action completion state.
- Local demonstration incident history.
- Tests for the deterministic playbook-routing module.

## Local Setup

Use Node.js `22.13.0` or another supported LTS version matching `package.json`.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Development Commands

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Security And Audit Commands

```bash
npm audit
npm audit --omit=dev
```

CI runs `npm audit --omit=dev` because production dependency risk blocks release. Full `npm audit` is still reviewed locally; as of Phase 1.1, the remaining full-audit finding is in development-only ESLint dependency paths and does not ship in production.

## Explicitly Mocked Features

- Incidents are local demo records only.
- Questionnaire progress is stored in browser session storage only.
- Action completion is local browser state only and resets on refresh.
- Incident history displays local sample data.
- No Supabase connection is configured.
- No authentication is configured.
- No file upload or evidence storage is implemented.
- No OpenAI or other LLM calls are used.
- No payment processing is implemented.
- No official complaint submission is implemented.

## Security Limitations

Cyber First-Aid Phase 1 is not an emergency service. It does not contact banks, police authorities or government portals. It does not promise recovery of money and does not determine that something is completely safe.

Before public deployment, the application needs server-side authorization, persistent database storage, row-level security, audited writes, abuse controls, operational monitoring and reviewed official-reporting integrations where applicable.
