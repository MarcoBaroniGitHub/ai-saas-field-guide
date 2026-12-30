# Architecture
A modular monolith: Nuxt app and server in one repository. Domain logic is independent from HTTP and persistence. Replace the synthetic records adapter only after defining organization membership and authorization. Keep one canonical lookup. Store file metadata separately from originals and distinguish capture date from import date; no actual file-system ingestion is included.
The SQL example is a starting point, not a deployed database or security control.
