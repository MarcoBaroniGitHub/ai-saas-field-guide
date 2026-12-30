# AI SaaS Field Guide — a starter for humans and agents
A reusable, clean-room skeleton inspired by lessons from eight weeks of building Revelio. MIT. No client code, records, screenshots or credentials. Start with one vertical slice, then adapt it to your business.
## 5-minute start
Requires Node 22+. Run `npm run check` and `npm run demo` (no install required).
For the Nuxt 4 web interface: `npm install`, then `npm run dev`. The app has an example records page and a small design-system catalogue. The dependency-free domain tests cover scope, identity, date provenance, batch requests, event ordering and environment guard. The UI is a scaffold, not a production application.
## Give this to your agent
"Read AGENTS.md and project.policy.json. Run npm run check. Propose a single bounded task using the issue template. Do not access production. Stop for review with evidence."
## Where to build
- app/ — pages, reusable components and design tokens
- server/api/ — HTTP adapter
- server/modules/ — domain and environment boundaries
- database/migrations/ — illustrative PostgreSQL schema, not wired or production-ready
- test/ — dependency-free regression tests
- docs/decisions/ — architecture decisions
- .github/ — task, PR and CI templates
- .agents/skills/ — portable review procedure
## Before production
Real auth, server-side membership checks, RLS, isolated credentials, database migrations, secret handling, backups and manual acceptance must be implemented and verified. The demo guard rejects production; do not remove it to ship the demo. This is not a compliance certification. Set main branch protection in GitHub; the policy file merely describes it.
