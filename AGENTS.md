# AGENTS.md — DevSee Website

## Scope and source of truth
This repository is the institutional DevSee website, not the Flutter application or the Remotion project. Read `docs/PROJECT_OVERVIEW.md`, `docs/DECISIONS.md` and the relevant specifications before changing anything. User-approved page choices are binding. Proposed details are defaults, not authorization to override approvals. If documents conflict, prefer the latest explicitly approved decision and report the conflict. Do not invent product features, release dates, user metrics, authors, biographies, legal identities, or asset availability.

## Technical constraints
- Astro + React + TypeScript, static-first. Use Astro components by default and hydrated React islands only where interaction requires them. Use native routes, Tailwind + CSS, MDX, typed content collections and locale-specific HTML.
- Hosting TBD; do not select Vercel/Cloudflare or add a provider-specific deployment configuration without explicit approval. Keep the server boundary portable. No React Router, Redux, CMS or Three.js by default.
- EN default; PT-BR parity. Keep official slogan in English as a brand element. No hardcoded repeated product status, release metadata or social links. Centralize data and derive views.
- Preserve official identity. Use approved assets from `public/`; never substitute stock assets or invent app UI. `assets-review/` is not public; verify candidates with owner first. Missing assets may use clearly labeled local development placeholders, never shipped as real assets.
- App status: v0.1 UI prototype with local demonstration content; no public app. Roadmap is a plan, not a release promise. Changelog is App only, based on verified completed changes.
- Waitlist: never expose privileged keys, direct public DB writes or personal data. No actual e-mail or production DB setup until authorized. Legal copy drafts are not final. No analytics/ad trackers by default.
- Respect keyboard accessibility, semantic HTML, visible focus, reduced motion and mobile layouts. Do not delay navigation for animation or autoplay audio. Use real HTTP 404 in production.

## Working method
Implement only the requested stage. Inspect existing files and git state; do not delete or overwrite unrelated work, rename repositories or publish without approval. Choose current compatible stable dependency versions based on official docs and lockfile; do not invent version numbers. Keep strict TypeScript. Use small, testable components and avoid unused dependencies. Run applicable checks/build/tests; report failures honestly. Update progress with commands, results, changed files, next steps and unresolved decisions; do not mark stages complete unless verified. No commits, pushes, deployments or external side effects unless requested. Never put secrets in git; use `.env.example` with variable names only.
