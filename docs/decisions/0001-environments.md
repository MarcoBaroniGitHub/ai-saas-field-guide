# ADR 0001 — Minimal environments
Start with local, preview and production. Local and preview use synthetic data.
Production is deliberately disabled in this template: authentication, tenant
isolation, secrets, migration and rollback policies require explicit review.
Add staging/QA only for a documented need. Main protection is a repository
setting, not implemented merely by committing this document.
