# Agent working agreement

Run `npm test` before and after each change. Run `npm run demo` to see the synthetic journey.

## Scope
- One ticket = one observable outcome. Read templates/task.md first.
- No production access, credentials, migrations, new dependencies or broad refactors without explicit approval.
- Never infer identity, permissions or unknown timestamps. Fail closed.
- Reuse the canonical record lookup and existing UI components.

## Evidence required
- Report changed files, commands and actual outcomes.
- Include a failing-then-passing regression test when fixing a bug.
- Separate observations, hypotheses and missing evidence.
- Stop and ask for review before release. Green unit tests are not production acceptance.
