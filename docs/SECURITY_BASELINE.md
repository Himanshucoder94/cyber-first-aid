# Security Baseline

## Dependency Security Decision

The repository remains on Next.js 15 to avoid an unnecessary major-version migration. Official Next.js July 2026 security guidance lists patched releases for `15.5` and `16.2`; this project uses the current `15.5.22` backport release.

`package-lock.json` pins the resolved dependency tree. `package.json` also pins direct dependency versions and uses targeted overrides for vulnerable transitive `postcss` and `sharp` versions.

Production audit policy: `npm audit --omit=dev` must pass before release. Full `npm audit` is reviewed separately because it can include development-only toolchain findings.

## Headers Implemented

The application sets these default response headers in `next.config.ts`:

- `Content-Security-Policy`
- `Referrer-Policy: no-referrer`
- `X-Content-Type-Options: nosniff`
- `Permissions-Policy`
- `X-Frame-Options: DENY`
- `frame-ancestors 'none'` in CSP

These headers reduce common browser-side risk, but they do not make the application secure by themselves.

## Current Data Handling

- Questionnaire data is local browser state with session-storage restore.
- Action completion is local browser state only.
- Incident history is seeded from local TypeScript demo data.
- No data is sent to Supabase or any external service.

## Persistent Evidence Storage

There is no file upload, evidence upload or persistent evidence storage in Phase 1. Evidence choices are labels in local questionnaire state only.

## Threat Assumptions

- Phase 1 has no authenticated users and no trusted server-side user data.
- The app should avoid misleading safety claims and avoid official-contact claims.
- Curated playbooks are deterministic source code, not model-generated emergency advice.
- Invalid local incident routes should fail with a clear local-demo message.

## Known Limitations

- No server-side authorization exists yet.
- No database or row-level security exists yet.
- Session storage is not appropriate for sensitive production incident records.
- Action completion resets on page refresh.
- There is no operational logging, alerting or abuse monitoring.
- Full `npm audit` still reports development-only ESLint/minimatch advisory paths; production audit passes.

## Required Before Public Deployment

- Supabase or PostgreSQL schema with migrations.
- Server-side authorization and row-level security.
- Secure incident persistence and audit logs.
- Evidence metadata design and upload security review if uploads are added.
- Privacy policy, data retention policy and incident deletion flow.
- Accessibility testing on real devices.
- Security review for any official-reporting integration.
- Monitoring, rate limiting and abuse controls.
