# Start here — operating contract
Read README.md, docs/architecture.md and project.policy.json. Choose one task using .github/ISSUE_TEMPLATE/task.md. Record scope, acceptance and stop condition. Run npm run check before and after each change.
- One active task branch; reuse existing domain logic and UI components.
- Keep secrets out of prompts, commits and logs; synthetic fixtures only.
- Never guess tenant, identity, permission or unknown dates.
- No production access, real data, auth/schema changes or dependencies without human approval.
- Include test evidence, files changed, hypotheses and missing evidence. Ask for review; do not merge or deploy. Green tests are not user acceptance.
See .agents/skills/review-pr/SKILL.md for review steps.
