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

## Foundation verification

Recorded on December 17, 2026 with Node 24.24.0 and npm 12.0.2 on Windows. The root gate is `npm run check`. It covers the following checks.

| Check | Evidence |
| --- | --- |
| Formatting, lint and types | Biome, strict tooling TypeScript and discovered product type checks pass. Product fixtures reject invalid types, unused locals and unused parameters. |
| Import boundaries | The resolved graph passes for the kit. Negative fixtures reject cycles, unresolved imports, app/package leakage and top-level or feature-local domain coupling. Pure internal reuse remains valid. |
| Comment policy | Syntax-aware fixtures reject actual comments, preserve lookalike literals and scope technical exceptions to the named file and text. |
| Documentation | Active root npm references exist, local inline links resolve and instruction budgets pass. Temporary fixtures reject missing scripts, orphaned handbook pages and completed/unclassified briefs, while accepting reachable guides and active/blocked briefs. |
| Product gate | Temporary workspaces run tests and builds. Missing commands and failing type, test or build checks return nonzero. |
| Existing-project adoption | Preview, apply, repeat and conflict fixtures preserve host content and project decisions. Installed license, source hashes and portable links are checked. A host-native boundary rejects a deliberately invalid import. |

Windows/Linux CI and CodeQL run through the existing GitHub workflows. Associate hosted evidence with the candidate commit and its PR. Historical runs, release checks and completed delivery briefs remain available in Git history and GitHub Actions.

The starter has no product runtime. Browser journeys, native execution, API contracts and model behavior need evidence from the selected application and environment. The four scenarios above are architectural walkthroughs. Use the [verification matrix](ai/VERIFICATION.md) for conditional checks and the [agent evaluation protocol](ai/AGENT_EVALUATION.md) for model/workflow comparisons.
