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

## December 17 maintenance

The local release candidate uses checksum-verified Node 24.24.0 and npm 12.0.2 on Windows. A clean `npm ci --ignore-scripts` installed the locked tree and reported zero known vulnerabilities. The full root gate passed with Babel parser 8.1.8, Biome 2.6.11, dependency-cruiser 18.9.1, Node 24 types 24.19.5 and TypeScript 6.0.3. Adoption fixtures verify source hashes, license retention, unchanged repeated application and stale-manifest refusal.

An attempted TypeScript 7.0.2 upgrade caused an unsupported-compiler diagnostic and failed the existing negative import fixture. Retaining 6.0.3 restored detection. The failure was recorded before choosing the compatible version.

Codex CLI 0.178.0 starts successfully. An initial read-only non-interactive turn received the root instructions, but its file reads failed because human approval was unavailable. A resumed read-only turn using automatic approval review successfully read the manifest. The model was asked only to report its scope and configuration. This smoke test supplies no feature-implementation or productivity result.

The architecture-audit skill passed the bundled skill validator. Workflow YAML and the inactive hook example parsed successfully. Live hook trust and event execution remain client-specific setup checks described in the [evaluation protocol](ai/AGENT_EVALUATION.md). The browser feature and stale-response tasks require a selected product fixture.

The maintenance candidate passed the full foundation gate on GitHub's ubuntu-24.04 and windows-2025 runners, along with CodeQL analysis. Main protection requires PRs, resolved conversations, and the verify/codeql checks, including for administrators. Zero external approvals are required for this single-maintainer repository. Dependabot automated security fixes are enabled.

A temporary PR introduced one string-to-number assignment error. Both platform gates failed with TS2322, the aggregate verify job failed, and GitHub reported mergeStateStatus BLOCKED. The PR was closed without merging and its remote branch removed. [Blocked negative test](https://github.com/AfonsoNG03/ai-native-development-starter-kit/pull/2) · [Maintenance PR](https://github.com/AfonsoNG03/ai-native-development-starter-kit/pull/1)

The 47-file ZIP was extracted into a clean temporary directory. Node 24.24.0 and npm 12.0.2 installed its locked dependencies and passed all 12 tests and the complete gate. The extracted installer passed preview, application, repeated application, license retention and source-hash validation.

## Master-prompt integration

The local v0.4.0 candidate retains the same locked tool versions and adds conditional engineering guidance. Two regression examples failed before their fixes. The graph accepted a feature-local domain-to-UI import, and product type checking accepted an unused local. The corrected graph rejects feature-local presentation and adapter imports while accepting pure reuse. Root product type checks now reject unused locals and parameters even when the fixture disables those options.

`npm run check` passed on Windows using Node 24.24.0 and npm 12.0.2. All 12 foundation tests passed, including the expanded negative cases. The comment policy, strict types, graph and instruction/link checks passed. Adoption tests resolved the new guide links and verified their installed content hashes and safe repeated application.

The four architecture walkthroughs above were reassessed. Web-only still starts with one client and local retention. Mobile still selects native storage and actual target verification. Cross-platform shares money rules/contracts while preserving UI ownership. SaaS still introduces server-side tenant authorization and durable data only for its stated requirements.

Four isolated `node tooling/new-feature.mjs <scenario>` smoke runs generated byte-identical copies of the revised brief and rejected duplicate names. They exercised brief scaffolding, without implementing the four applications. New product APIs, model features, browser journeys and native flows have design/verification guidance only. This candidate has local verification. Earlier hosted results refer to the December maintenance release.

The local 50-file archive was extracted and installed with the locked dependencies. The complete root gate and all 12 tests passed there. The extracted installer passed preview, application, repeated application, license retention and all installed source-hash checks at version 0.4.0. No new runtime or development dependencies were added for this integration.

## Targeted guidance review

On December 17, 2026, `npm run check` passed locally on Windows with Node 24.24.0 and npm 12.0.2. All 14 tests passed. The added documentation check ran against active guides and root script definitions. Its isolated temporary repository rejected missing and empty scripts, accepted valid commands and a workspace-qualified example, and rejected an attempt to hide a missing root script behind forwarded arguments.

The test inspects literal command references. Execution behavior, documentation semantics and product-specific commands retain their existing runtime and review checks. Local links, instruction budgets, architecture and adoption fixtures also passed. This change uses the existing dependencies and CI entry point.
