# AI SaaS Field Guide — starter kit

A small, runnable teaching project accompanying Marco Baroni's Revelio retrospective. It is not Revelio's source code, does not use customer data, and is not production-ready authentication or a complete SaaS.

## Start here

Requires Node.js 22+; no dependencies or API keys.

```sh
npm test
npm run demo
```

| Practice | Start with |
|---|---|
| Last-click acceptance | test/domain.test.mjs |
| Disposable prototype | templates/prototype.md |
| Bounded agent scope | templates/task.md and AGENTS.md |
| Canonical identity | src/domain.mjs |
| Component reuse | templates/task.md (name the component) |
| Evidence over guesses | templates/evidence.md |
| Request measurement | fetchSessions (adapter contract, not latency) |
| Unknown data | captureDate |
| Faithful test doubles | simulateWrite (event ordering only) |
| Review gate and lean rules | AGENTS.md and templates/release.md |

Before your first feature, fill in templates/task.md, write a failing acceptance test, implement the smallest change and return evidence. Add real browser and environment tests before claiming a deployed journey works.
