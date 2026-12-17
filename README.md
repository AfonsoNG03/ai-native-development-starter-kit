# AI-Native Development Starter Kit

Clone this repository, open Codex at the root and describe the application you want. The kit provides the engineering instructions, architectural decision process and executable quality checks for building TypeScript products. The first product request determines the domain, delivery platforms and runtime dependencies.

Use it for a React web app, React Native mobile app, a shared web/mobile product, a TypeScript service or a full-stack system. A single-platform project starts with one application workspace. A second client, shared package, database or identity provider enters the project when a requirement justifies it.

## Adopt in an existing project

From this kit, preview the installation with `node tooling/adopt.mjs "../existing-project"`, then repeat with `--apply`. Both commands use Node built-ins. Open Codex **in the target repository** and ask it to follow the adoption record. The kit adds discoverable instructions, the handbook and reference rules. Codex then maps those rules to your existing layout, package manager and CI, baselines the project, and verifies a first guardrail. [Adoption guide and prompt](docs/ai/EXISTING_PROJECT.md)

## Start a new project

Install Git, Node **24.24.0**, npm **12.0.2** and the Codex CLI. Replace `<repository-url>` with your copy's Git URL.

```sh
git clone <repository-url> my-new-project
cd my-new-project
npm ci
npm run check
codex -s workspace-write -a on-request
```

At the Codex prompt, for example:

> Build a web-only tool for a stage manager to schedule rehearsals. Keep the schedule on this device after reload, flag overlapping bookings, and support keyboard-only editing. Deliver a working first release and show how you verified it.

Codex discovers the root instructions, establishes acceptance examples, selects the smallest suitable architecture, records a plan for substantial work and implements verifiable slices. It adds the selected runtime, tests and start commands to your project. On the first run, the quality command checks the engineering foundation and reports that there are no product workspaces. [Bootstrap workflow](docs/ai/PROJECT_BOOTSTRAP.md)

## What the kit enforces

| Control | Where it runs |
| --- | --- |
| Reproducible installation, formatting, lint and strict TypeScript | Pinned Node/npm, npm lockfile, Biome and the root check |
| Source code without explanatory comments | Parser-based JS/TS/JSX/TSX check, with reviewed technical exceptions |
| Module boundaries, dependency resolution and import cycles | dependency-cruiser and a test that deliberately violates the rules |
| Discoverable guidance and working handbook links | Documentation tests and instruction size budgets |
| Product verification once a workspace exists | Type checking and required workspace tests, plus builds for deployable apps |
| Dependency advisories | GitHub Actions on pushes, PRs and a weekly schedule |

English internal engineering content, product judgment, accessibility review and acceptance of residual risk also require human review. Authorize registry access for installation, sign in to Codex and configure your hosting provider's required checks. Product credentials, signing and release permissions belong to the project owner. [Setup and permissions](GETTING_STARTED.md)

## How to extend it

- Start a substantial feature with `npm run feature -- short-name`. Adapt acceptance criteria and verification to its risk. [Workflow](docs/ai/WORKFLOW.md) · [Prompts](docs/PROMPTS.md)
- Put deployables under `apps/<name>` and reusable, owned contracts under `packages/<name>` when sharing becomes valuable. The guide covers UI, data, identity, distribution and platform-specific tests. [Architecture](docs/architecture/ARCHITECTURE.md)
- Record a consequential change as an ADR. When a mistake recurs, improve the API or add a failing test or dependency rule. [ADR template](docs/templates/ADR.md) · [Research behind the kit](docs/RESEARCH.md)
- See how the same bootstrap handles four different requests and which checks actually ran on the starter. [Scenario walkthroughs and verification](docs/VALIDATION.md)

Use the [evaluation protocol](docs/ai/AGENT_EVALUATION.md) to compare changes to models or agent workflows with fixed tasks and recorded evidence.

For product implementation consult the [UI/UX verification guide](docs/ai/FRONTEND_UX.md) and, when needed, the [AI capability design](docs/architecture/AI_FEATURES.md). The [integration record](docs/work/master-prompt-integration.md) maps the master-prompt requirements to actual controls and conditional guidance.

## License

The kit is available under the [MIT license](LICENSE). Adoption retains the notice inside .engineering-kit.
