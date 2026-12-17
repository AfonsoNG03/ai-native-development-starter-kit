# Verification matrix

## Required for every project

In an adopted repository, use the host commands and gate status recorded during [adoption](EXISTING_PROJECT.md). The command names below belong to the standalone starter.

Run `npm run check` at the repository root. It runs Biome, the source-comment parser, strict TypeScript checks, the import graph, the foundation tests and discovered workspace checks. Run individual gates with `npm run lint`, `npm run comments`, `npm run typecheck`, `npm run architecture`, `npm test` and `npm run check:products`. `npm run format` applies formatting and safe fixes; review its diff.

Product type checks also reject unused locals and parameters. The compiler does not establish whether an exported API or a file has real consumers. Audit those consumers before removing code.

The foundation tests deliberately exercise invalid dependency edges, comment syntax and exceptions, handbook links, and instruction discovery. A product workspace must define an executable test command. Deployables must also build. Begin with at least one meaningful acceptance or contract test. A missing script, failing test or build failure must stop integration. The hosted job also runs `npm audit --audit-level=high`. Record lower-severity findings and evaluate exposure.

The documentation suite checks literal `npm run <name>` references against nonempty root scripts in AGENTS.md, README, getting-started instructions, immediate AI guides, the architecture guide and repository skills. Workspace/prefix-qualified commands belong to their declared project context. Historical records and product command execution retain their own verification evidence. Keep this check's scope aligned when adding a new active guide.

The same suite follows local links from README, AGENTS.md, getting-started instructions, the PR template, repository skills and workspace instructions. Durable handbook pages must be reachable. Work briefs are temporary roots and must declare an active or blocked Status line. A completed or unclassified brief fails the gate. Human review still determines whether prose duplicates existing guidance, a status is truthful or a linked page is useful. Adopted projects should map these checks to their own guide paths and planning conventions.

## Required when the capability exists

| Trigger | Evidence to produce | Remaining judgment |
| --- | --- | --- |
| Pure business rule or refactoring | Fixed examples, boundary values and a counterexample. For refactors, compare the same cases on base and candidate. | Do the examples express the intended behavior? |
| API or persistence | Test representative valid/invalid payloads, unavailable service, old data, retry and partial failure. Run migration/rollback or recovery on realistic test data. | Are deployed clients compatible? Can the data actually be restored? |
| Web UI | Drive a fresh production build with a browser, using semantic locators. Check primary and failure paths, focus, keyboard, narrow/wide layouts and the supported browsers. Playwright is one option. | Meaning, readability and screen-reader experience. |
| Visual contract | Compare baseline and candidate screenshots on a controlled OS, browser, fonts and fixture. Retain diffs. Approve the first baseline and intentional changes separately. | Does the new appearance satisfy the task? |
| Native UI or device integration | Type check, export/bundle the selected targets and drive the built app on a simulator or physical device. Cover touch, safe areas, software keyboard, background/resume and permissions as relevant. Maestro is one option. | OS-specific behavior, VoiceOver/TalkBack and actual hardware. Record device and OS. |
| Identity, accounts or tenants | Exercise denied access, two independent principals/tenants, expiry, logout and server-side resource ownership. | Whether authorization reflects product policy. |
| Performance change | Record hardware, release mode, realistic input and repeatable baseline before/after. | Whether the improvement matters for the user. |
| CI, dependencies or release policy | Review the permission and lockfile diff, run negative checks and verify the published artifact in its intended environment when authorized. | Least privilege and acceptable residual risk. |

Add conditional checks to CI when their supporting runtime becomes part of the product. Keep quick checks reproducible locally. A web screenshot at phone width verifies the responsive web UI. Device execution provides the evidence for native behavior. Capture the environment and first causal error when a check cannot run. [Playwright visual comparisons](https://playwright.dev/docs/test-snapshots) · [React Native testing](https://reactnative.dev/docs/testing-overview) · [Maestro](https://docs.maestro.dev/)

Use the [UI/UX checklist](FRONTEND_UX.md) for runtime errors, accessibility, visual states and user observation. For large input spaces, property tests or fuzzing can check invariants such as serialization round trips. For a replacement implementation, differential tests compare identical cases against an independent trusted path. Keep fixed examples for intended semantics and preserve failing seeds.

## Independent evidence and review

Specify the expected outcome outside the code that computes it. Test a public entry point and confirm at least one known defect would be caught. Record self-review, fresh-context review and human approval separately. Use the original spec and base revision in a second session. Report command, runtime, outcome and acceptance criterion. Redact logs, screenshots and traces before sharing them.
