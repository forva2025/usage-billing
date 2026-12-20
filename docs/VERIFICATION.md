# Local verification · Usage billing

## Latest local verification

The application code at `2c6b1e9ba9f1` passed 17 tests with synthetic data and PGlite. The following commands ran from this checkout using installed dependencies. No remote CI or staging system was used.

| Command | Exit | Finished UTC |
|---|---:|---|
| `npm.cmd run build` | 0 | 2026-12-20T09:22:52.764Z |
| `npm.cmd test` | 0 | 2026-12-20T09:23:23.303Z |
| `npm.cmd run smoke` | 0 | 2026-12-20T09:23:46.269Z |

## Earlier run and screenshot provenance

The following results are retained from the previous local run. The browser workflow was not repeated for this documentation update.

Windows with Node.js v26.15.1, existing dependencies, installed Chrome and synthetic fixtures. The tests use embedded PGlite. These runs do not verify standalone PostgreSQL or deployment. Times are UTC completion times. Selected result lines follow each command.

## npm.cmd run build

Exit 0 · 2026-12-20T09:13:38.658Z

    Done in 319ms

## npm.cmd test

Exit 0 · 2026-12-20T09:14:11.089Z

    ✔ deduplicate batch and rate overage (3.4805ms)
    ✔ late usage crosses threshold without rewriting invoice (0.6751ms)
    ✔ atomic batches, source collisions and annual rollover (5.0636ms)
    ✔ workers require IPC and relay routes are private (184.7ms)
    ✔ external database settings cannot start a demo (1.2962ms)
    ✔ service connection scopes reject shared databases (4.0256ms)
    ✔ command limits reset and isolate principals (0.4434ms)
    ✔ usage-billing contract maps public commands to actual handlers (5.7608ms)
    ✔ migrate legacy rows once, preserve history and enforce balance constraints (3941.4691ms)
    ✔ malformed event and changed rows roll back together (2957.7895ms)
    ✔ stable key survives changed business state but not a different payload or caller (7930.3959ms)
    ✔ each protected retry authenticates again including revocation (8.727ms)
    ✔ absent users, unknown routes, mismatched workspaces and fake relay sources fail closed (0.7453ms)
    ✔ token expiry, audience, revocation and private child environment (7.8168ms)
    ✔ runtime runs no DDL and refuses a different workspace binding (4841.2942ms)
    ✔ PostgreSQL rollback, duplicate delivery and outbox acknowledgement (7268.9403ms)
    ✔ React dashboard usage-billing (160.8148ms)
    ℹ tests 17
    ℹ suites 0
    ℹ pass 17
    ℹ fail 0
    ℹ cancelled 0
    ℹ skipped 0
    ℹ todo 0
    ℹ duration_ms 30596.3162

## npm.cmd run smoke

Exit 0 · 2026-12-20T09:14:22.539Z

    PASS Usage billing renew

## npm.cmd run test:browser

Exit 0 · 2026-12-20T09:15:07.440Z

    UI open Saved
    UI ingest Saved
    UI freeze Saved
    UI finalize Saved
    PASS browser Usage billing desktop + mobile

## Captured screenshots

- dashboard.png · 73287 bytes · SHA-256 7a8bcf67e55a4ed2d43bbeb011491ac34110543d5d2b6b5b253e184e4e5c4157
- mobile.png · 46573 bytes · SHA-256 1988c4cec336aec87286add132712a0e05e00be7c5bc16dec2a5d0ef63f4023c

The browser workflow checked saved state after reloading and horizontal overflow at 1440 × 1120 and 412 × 915. It covers selected actions in desktop Chrome with two viewport sizes.
