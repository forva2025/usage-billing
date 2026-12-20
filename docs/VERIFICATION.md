# Local verification · Usage billing

Windows, Node.js 26.15.1, npm 11.21.3, React 19.3.1, PGlite 0.6.3 and installed Google Chrome. Commands ran from this repository with synthetic local data. No managed or standalone PostgreSQL server was used. These are captured summaries of successful runs, with trace IDs and incidental output omitted.

## npm.cmd run build

Exit 0 · 2026-12-20T08:43:46.664Z

    Done in 105ms

## npm.cmd test

Exit 0 · 2026-12-20T08:48:23.784Z

    ✔ deduplicate batch and rate overage (4.2434ms)
    ✔ late usage crosses threshold without rewriting invoice (0.8026ms)
    ✔ atomic batches, source collisions and annual rollover (6.8671ms)
    ✔ workers require IPC and relay routes are private (421.4226ms)
    ✔ external database settings cannot start a demo (2.6736ms)
    ✔ service connection scopes reject shared databases (7.2347ms)
    ✔ command limits reset and isolate principals (0.8665ms)
    ✔ usage-billing contract maps public commands to actual handlers (10.9509ms)
    ✔ migrate legacy rows once, preserve history and enforce balance constraints (6339.423ms)
    ✔ malformed event and changed rows roll back together (5119.2009ms)
    ✔ token expiry, audience, revocation and private child environment (59.2578ms)
    ✔ runtime runs no DDL and refuses a different workspace binding (11541.7549ms)
    ✔ PostgreSQL rollback, duplicate delivery and outbox acknowledgement (10222.9684ms)
    ✔ React dashboard usage-billing (523.5697ms)
    ℹ tests 14
    ℹ suites 0
    ℹ pass 14
    ℹ fail 0
    ℹ cancelled 0
    ℹ skipped 0
    ℹ todo 0
    ℹ duration_ms 40216.3604

## npm.cmd run test:protected

Exit 0 · 2026-12-20T08:48:42.066Z

    PASS usage_billing 8 concurrent requests, scope, role, conflict, ownership and private operation

## npm.cmd run smoke

Exit 0 · 2026-12-20T08:51:32.327Z

    PASS Usage billing renew

## npm.cmd run test:browser

Exit 0 · 2026-12-20T08:44:05.810Z

    UI open Saved
    UI ingest Saved
    UI freeze Saved
    UI finalize Saved
    PASS browser Usage billing desktop + mobile

## Captured screenshots

- dashboard.png · 73287 bytes · SHA-256 7a8bcf67e55a4ed2d43bbeb011491ac34110543d5d2b6b5b253e184e4e5c4157
- mobile.png · 46573 bytes · SHA-256 1988c4cec336aec87286add132712a0e05e00be7c5bc16dec2a5d0ef63f4023c

The browser test used a fresh profile at two viewport sizes, submitted sample commands, checked API state and reloaded the page before capture. It does not cover all paths, assistive devices or physical mobile browsers. External database permissions, backups, TLS, crash recovery and public hosting remain unverified.
