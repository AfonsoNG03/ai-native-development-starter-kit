# Bootstrapping a product from a request

Use this procedure for the first substantial application request and when adding a new deployment target. Reuse any work already present. Continue from analysis through implementation for an implementation request.

## 1. Understand the outcome

Inspect the root instructions, existing manifests, CI, work briefs, ADRs and relevant entry points. Identify who needs the product, the primary action, target platforms, language, success measure and non-goals. List data owners, lifetime and sensitivity; connectivity, identity and authorization; external APIs and costs; accessibility, performance and release constraints.

Turn the primary action into a normal example and a failure or boundary example with observable outcomes. Prefer an explicit reversible assumption. Ask when the answer changes access rights, data loss, a paid integration, a public contract or a core product promise. Continue independent work while such a decision is pending.

## 2. Choose an architecture proportional to the request

Apply the [decision guide](../architecture/ARCHITECTURE.md). For each proposed capability name its requirement, operational cost, simpler alternative and verifier.

| Requirement | Initial selection |
| --- | --- |
| In-browser interaction on one device | One web workspace. Choose memory or local storage according to retention needs. |
| Native device UX or device APIs | One mobile workspace. Check Expo's SDK matrix, native module support and target OS. |
| Both web and mobile | Compare a universal app with distinct presentation layers. Share only rules or contracts that need common semantics. |
| Server-owned data, secrets or cross-user actions | Add a server or suitable managed service with an explicit trust boundary. Add identity, durable storage and access checks as required. |
| Requirements already covered by an existing module | Extend its public boundary. Add a workspace only for a genuinely separate deployable or shared responsibility. |
| Model-generated output or model-selected actions | Define a deterministic baseline and evaluate the [optional AI capability boundaries](../architecture/AI_FEATURES.md). |

## 3. Leave an executable plan

For a substantial product run `npm run feature -- initial-product` or update the existing brief. Record selected and deferred capabilities, platform workspaces, feature boundaries, data/state ownership, trust boundaries, milestones and acceptance evidence. For each milestone specify the externally observable outcome, test, failure path and stop condition. Record durable, costly-to-reverse decisions using the [ADR template](../templates/ADR.md). A small reversible change can keep its plan in the PR.

## 4. Generate the application

1. Create just the selected deployables at `apps/<name>`. Choose English names and identifiers. Add `packages/<name>` when a real second consumer or an explicit contract warrants it.
2. Give each workspace its own named npm manifest, a `tsconfig.json` inheriting the shared strict settings, and a real `test` script. Every deployable defines `build`; a native workspace can initially use a production bundle for its declared OS, with device checks tracked separately. Add a launch command where appropriate. A package with a build step declares `build` too.
3. Pin direct dependencies, update the root lockfile with `npm install` and validate a clean `npm ci`. Compose from an official platform config when required. Keep framework-generated files inside the chosen workspace and review any mandatory annotations or install scripts.
4. Implement the first end-to-end slice. Wire UI or client input through behavior and data boundaries, observe the result, then add the next slice. Add runtime validation and adversarial cases at external boundaries. Follow [coding standards](CODING_STANDARDS.md).
5. Update the product README with audience, selected architecture, setup, start commands and available checks. Preserve a prominent link to the engineering handbook. Maintain the root instructions, check scripts, CI, negative tests and links. Add platform-specific CI as soon as the feature requires it.

## 5. Verify, review and hand over

Run `npm run check`. It discovers workspaces and checks types and imports, runs every workspace's tests and builds its deployables. Then execute the conditional checks in the [verification matrix](VERIFICATION.md). Start the app through the documented command and exercise the primary path and a failure. Record the actual runtime, build, inputs and result.

Compare the diff with the original brief, review dependencies and permission changes, and seek independent review proportional to risk. Deliver run instructions, criteria covered, commands and outcomes, manual steps, unresolved checks and their impact. Keep the handoff in the brief. [Four worked architecture decisions](../VALIDATION.md)

For rendered interfaces, apply the [UI/UX verification guide](FRONTEND_UX.md) and retain evidence of both interaction and recovery.
