# Starter verification and bootstrap dry runs

## Four independent requests

These are design walkthroughs through the five bootstrap phases. They exercise the instructions on paper. No product implementation or release is implied by the examples.

| Request and acceptance example | First architecture and data owner | First milestone and evidence | Deferred or conditional |
| --- | --- | --- | --- |
| **A. Simple web-only to-do app.** A user adds an item, completes it and reloads. Assume one browser and local retention. | One `apps/web` workspace with React and Vite, local state and a small storage adapter. Keep the rule inside the feature. | A pure test checks add/complete. A browser test exercises keyboard entry, completion, reload and empty state against the built site. | Native UI, accounts, shared packages and server storage enter only if requested. If retention is unnecessary, keep state in memory. |
| **B. Mobile fitness tracker.** A user records a workout offline and retrieves the history after restart. Assume on-device use. | One `apps/mobile` workspace with RN and Expo after SDK/module compatibility checks. Start with a local persistence adapter. Choose SQLite if history queries or transactional edits warrant it. | Test durable writes and old records. Build the selected OS target. Verify logging and restart on device, including larger text and software keyboard. | Health integrations require their own consent and device tests. A web client, cloud sync and identity add no value to the stated first milestone. |
| **C. Full-stack project-management SaaS.** Members collaborate in organizations. A member of organization A must be denied access to B's project. | Web and server capabilities with a relational store and server-side authorization. A full-stack framework or web + modular API is appropriate depending on deployment ownership. Start with an organization-scoped operation. | Test two tenants using a real test database, apply a migration, verify denied access and drive the user flow in a browser. Record data recovery and operational ownership. | Add billing only for a paid subscription requirement, using provider sandbox events and idempotency tests. Mobile and microservices need independent justification. |
| **D. Cross-platform personal finance app.** A user records an expense and sees the same total on both connected clients. Assume private, synchronized records and the same currency. | Web and mobile clients share money rules and validated contracts. Own rendering and secure credential storage per platform. A server owns private records, checks identity and validates writes. Compare a universal UI with two shells before choosing. | Check integer minor-unit totals, currency and rounding boundaries. Test two users, duplicate submissions and a web-to-device update. Record both platform runs. | External bank feeds, investment integrations and offline conflict resolution require additional product intent and threat analysis. For local-only requirements revisit the backend choice. |

Each scenario starts from the same root package and creates only its selected workspaces. Bootstrap requests a verifiable outcome, a trust decision and a conditional check before adding each capability. A workspace is an ownership convention. It does not require another platform or shared package.

## Verification evidence

Local verification on Windows x64 used Node 24.19.0 and npm 12.0.2 on November 19, 2026.

| Check | Observed outcome |
| --- | --- |
| `npm ci --ignore-scripts --offline --no-audit --no-fund` | Installed successfully using the local npm cache. The root has five direct development dependencies and zero runtime dependencies. |
| `npm run check` | Biome, comment checks, strict tooling type checks and the import graph passed. All eight foundation tests passed. The empty starter correctly reported zero product workspaces. |
| Import graph and parser fixtures | Eight forbidden edge types detected, legal public and internal usage accepted. The JS/TS parser detected real comments, preserved lookalike literals and JSX text, and scoped exceptions by file and exact text. Malformed source produced an error. |
| Workspace fixture in `npm test` | An isolated temporary workspace ran its test and build. A type error, failing product test, missing test/build scripts and a failing build returned nonzero. |
| `npm ls --depth=0` and `npm audit --audit-level=high` | Installed direct dependencies matched the manifest. The online advisory check returned zero known vulnerabilities at the time of execution. |
| Distribution and language review | Reviewed owned sources, tests, manifests, configuration, Markdown and packaged paths for prior domain assumptions, obsolete platform dependencies and leftover non-English material. English prose quality remains a review responsibility. |
| Extracted ZIP | Installed 52 packages from the locked tree using the local cache in a clean temporary directory. The full root gate passed again. `npm run feature -- distribution-smoke` created a byte-identical copy of the brief template and refused a second creation with the same name. |

The walkthroughs are architectural decisions. No generated application, hosted GitHub Actions run, production deployment or device session was used as evidence. CI branch protection and required reviews must be configured on the eventual host. Automated comment enforcement covers JS/TS syntax, including JSX/TSX. Other source languages require manual review or a parser-specific check once selected. [Verification matrix](ai/VERIFICATION.md)

## Existing-project adoption

On November 20, 2026, the full `npm run check` passed on Windows x64 with Node 24.19.0 and npm 12.0.2. Biome, the comment policy, TypeScript and the dependency graph all passed. All 12 tests passed, including four adoption tests.

| Scenario | Observed result |
| --- | --- |
| Install in a flat project with its own source tree, lockfile, instructions and CI | Preview listed planned changes. Apply preserved the existing files and instruction text, including its BOM and line endings. The host's behavior check passed before and after installation. A second apply preserved a locally edited adoption record. |
| Discover the installed handbook | A new root instruction file and an existing active override both linked the adoption record. The fixture resolved local Markdown links in the installed handbook. |
| Encounter an occupied or linked destination | A different local handbook file caused preflight to stop before copying files. A linked destination was refused and the external directory stayed empty. |
| Adapt a real enforcement tool to the host layout | The analyzer accepted an import from `src/ui` to `src/core`. A change importing UI into core failed with the expected rule name. The fixture used the kit's analyzer installation. |

These runs used temporary repositories. Each adopting team still needs to exercise its actual product, review local policy conflicts and verify required jobs on its CI provider. [Adoption workflow](ai/EXISTING_PROJECT.md)
