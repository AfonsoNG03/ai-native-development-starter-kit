# Architecture and evolution

The starter ships an engineering control plane: root instructions, versioned guidance, a work-brief generator, strict TypeScript settings and executable quality gates. Product runtime code starts with the first request. The unit of change can be a monorepo while each app remains independently deployable. [Founding decision](decisions/0001-select-runtime-per-product.md)

## Core, conditional and optional

| Class | What belongs here | Consequence |
| --- | --- | --- |
| Core for every project | English engineering language, comment policy, reproducible installation, strict types, meaningful tests, review, permission boundaries and a verified handoff | Keep the root checks and CI working from the first commit onward. |
| Conditional requirements | Server-side authorization for private server resources, migration tests for durable data, accessibility for UI, actual runtime checks for each deployed target | Add checks when the capability arrives and record the evidence in its PR. |
| Optional capabilities | Web, mobile, backend, database, identity provider, billing, real-time transport, caching and multi-agent workflows | Select each from a requirement and an operational owner. |

## Directory and dependency model

For an established repository, map these responsibilities to existing directories and enforce rules against real resolved imports. The [adoption workflow](../ai/EXISTING_PROJECT.md) provides a staged path for doing this within the current layout.

```text
AGENTS.md                      persistent entry for agents
README.md / GETTING_STARTED.md onboarding and operational commands
docs/ai/                       bootstrap, standards, delivery, security and verification
docs/architecture/             this guide and accepted architectural decisions
docs/templates/                feature/plan and ADR templates
docs/work/                     created when a persistent brief is needed
docs/RESEARCH.md               evidence and limits behind the engineering practices
docs/PROMPTS.md                short task prompts
docs/VALIDATION.md             dry runs and verification record
tooling/                       reusable checks, their regression tests and brief generator
.github/                       CI and PR evidence template
apps/<name>/                   created for each selected deployable
packages/<name>/               created for a shared contract or reusable responsibility
```

```mermaid
flowchart LR
  U[User request] --> B[Brief and architecture decision]
  B --> A[Selected application workspace]
  A --> F[Feature and platform presentation]
  F --> D[Domain rule or public package contract]
  F --> I[Adapter when I/O exists]
  I --> E[Storage or external service]
  G[Root quality checks] -. verify .-> A
  G -. verify .-> D
```

A web-only product may have just `apps/web/src/features/<feature>/`. A mobile-only product can start under `apps/mobile/`. A server is another deployable, typically `apps/api/`. Create a second client, adapter, domain directory or shared package only when it has work to own. A source-consumed package exposes `src/index.ts` through npm `exports` and declares dependencies in its own manifest. Introduce additional public subpaths deliberately and test the changed boundary.

Place components, hooks, types and tests with the owning feature. Keep domain rules independent of presentation and I/O. At a network boundary decode untrusted input, convert transport models into domain values, return explicit success/failure states and let each UI own presentation. Keep support for existing consumers during contract changes. A package published outside the workspace needs built JavaScript, declaration files, versioning and consumer compatibility tests.

### Machine-enforced boundaries

- The graph rejects cycles, unresolved imports, dependencies between deployables and an import inside a package that resolves to an application.
- A feature in one app cannot reach into its sibling feature. Compose them in the shell or extract a genuine shared contract. Imports across a package boundary use its public entry point; internal package imports remain available to that package.
- A `src/domain/` module cannot import recognized presentation frameworks or modules under the adapter, infrastructure, feature or UI paths. Pure behavior and any additional platform restrictions still require design and review.
- A feature-local `src/features/<name>/domain/` has the same isolation from presentation frameworks and recognized UI/I/O directories. Imports among its own pure modules remain valid.
- Root verification finds immediate directories under `apps/` and `packages/`. Each gets a manifest, a TypeScript project and executable tests. Apps also get an executable build. The shared strict config is reusable alongside framework base configs. The graph examines statically resolvable imports; dynamic dispatch, runtime permissions and contractual compatibility need separate tests.

The built-in graph handles ordinary JS/TS module resolution. When adding path aliases, platform suffixes, asset loaders or multiple export conditions, align the analyzer with the selected compiler/bundler and add positive and negative fixtures. Keep acceptance checks through the real build. The small-workspace runner assumes shared packages can be consumed from source. If consumers require compiled dependencies in topological order, introduce a build graph with tests for that dependency order.

The root type command also enforces unused locals and parameters across product workspaces. TypeScript checks references inside a module. Detecting unused exported APIs or whole files requires consumer analysis and review, or a separately configured reachability tool.

## Selecting a runtime

| Decision | Start with | Choose differently when | Agent verification |
| --- | --- | --- | --- |
| Repository layout | One checkout and atomic changes for related consumers. A single app needs no shared package. | Separate repositories for independent access control, release ownership or public distribution. Task caching becomes useful when CI time is measured as a bottleneck. | Find every consumer of a contract and run its checks. |
| Web rendering | React + Vite for a client-only interaction if static hosting meets the brief. This leaves route architecture and server data loading to the product. | Evaluate Next.js or another React framework for first-response HTML, shareable metadata, integrated loaders or server-side secrets. Consider static generation for stable public content. | Test direct navigation, HTML, caching and hydration only where the chosen rendering mode requires them. |
| Mobile | React Native + Expo for a native product when the required modules fit the SDK. Align React, RN and native libraries with that SDK. | Evaluate a native integration or bare workflow when a specific capability or build restriction warrants the added toolchain ownership. | Run the selected platform build and a real device/simulator flow. |
| Both platforms | Compare the critical journeys. Share domain rules, validators, API contracts and appropriate clients. Choose distinct presentation where keyboard, HTML semantics, gestures or navigation diverge. | An Expo universal application is reasonable when interaction and routing converge and the team demonstrates web and native UX quality. | Retain platform-specific acceptance examples and accessibility checks. |
| Backend structure | One modular process with feature ownership if server behavior is necessary. | Extract a service only after identifying a stable boundary, independent load/deployment need and an operational owner. | Test ownership across boundaries, client compatibility and deploy/recovery procedures. |

[React app setup](https://react.dev/learn/creating-a-react-app) · [Vite](https://vite.dev/guide/) · [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) · [Expo monorepos](https://docs.expo.dev/guides/monorepos/) · [Platform-specific RN code](https://reactnative.dev/docs/platform-specific-code) · [Monolith First](https://martinfowler.com/bliki/MonolithFirst.html)

## Growing by capability

The following tools are candidates for the selected product. Keep the existing host toolchain during adoption unless a verified gap justifies a change.

| Concern | Initial choice and trade-off | Alternative trigger |
| --- | --- | --- |
| Package manager and task graph | Keep this kit's npm workspaces and simple runner. This preserves its tested scripts with a small dependency set. | pnpm suits teams already using it or needing its workspace behavior. Migrate the lockfile, runner and CI together. Turborepo or another task graph becomes useful for measured caching or build-order needs. |
| Client state | Local React state and reducers keep ownership near use. Context distributes stable shared values. | Evaluate Zustand for cross-tree mutable state with multiple consumers. Keep server cache ownership explicit. |
| Remote data | Use framework loaders when they cover the journey. For client fetching, TanStack Query is a candidate when caching and invalidation are requirements. | A small direct request adapter can serve simple reads. Configure retry, freshness and identity-scoped keys deliberately. |
| Validation and forms | Native form semantics for simple input. Zod is a candidate for runtime schemas. React Hook Form can coordinate larger forms. | Use the host's schema library or framework form handling when it already fits. Schema generation and handwritten validation need a single owner per boundary. |
| Routing | React Router for a Vite app needing URL/navigation behavior, framework routing for Next.js, Expo Router when aligned with the selected Expo project. | A single view may need no routing library. Deep links, history and native back behavior determine the test surface. |
| Product tests and lint | Keep Node tests and Biome for this foundation. Evaluate Vitest and Testing Library for Vite/React behavior. | Use framework-supported native/component tools where appropriate. Add focused ESLint rules when a concrete React/compiler issue lacks equivalent enforcement. Avoid overlapping formatter ownership. |

[pnpm workspaces](https://pnpm.io/workspaces) · [Turborepo](https://turborepo.dev/docs) · [TanStack Query defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults) · [Zustand](https://github.com/pmndrs/zustand) · [Zod](https://zod.dev/) · [React Hook Form](https://react-hook-form.com/get-started) · [Routing modes](https://reactrouter.com/start/modes) · [Vitest](https://vitest.dev/guide/) · [ESLint configuration](https://eslint.org/docs/latest/use/configure/configuration-files)

| Trigger | Design and trade-off | Evidence at introduction |
| --- | --- | --- |
| Local and remote state | Keep UI state local, derive computed values during render and use the URL for shareable filters. Use a reducer for coupled transitions. Add a server-state cache when stale time, invalidation and request deduplication become relevant. Scope cache keys to identity where needed. | Loading/error/recovery paths, stale responses and cache clearing after a user switch. |
| Forms and navigation | Use semantic controls and the platform's navigation conventions. Add a form library for field-level orchestration, a schema at untrusted boundaries, and a router for history or deep links. | Invalid submissions, keyboard interaction, accessible errors, deep links and back navigation. |
| Repeated UI decisions | Start with native primitives and local styles. Extract semantic tokens and components per platform when patterns repeat. A new design system carries accessibility and migration obligations. | Name/role/state, focus order, contrast, text scaling, touch targets and screenshots at supported sizes. |
| External API | Version a schema at the provider boundary where appropriate. OpenAPI can serve independent HTTP clients. Shared TS types suit coordinated ownership, but incoming values still need runtime validation. | Valid and malformed payload, timeout, cancellation, backward-compatible response and useful error. |
| Persistence and synchronization | Choose local key/value for small nonsecret preferences, transactional local storage for structured offline data, or a server database for shared ownership and multi-device guarantees. Introduce a write queue only with explicit idempotency and conflict semantics. | Restart, corrupt/old data, repeated requests, concurrent updates, interrupted migration and recovery. |
| Auth and billing | Introduce identity for private resources or account sync. Keep authorization on the server for each action. Use a suitable OIDC flow, secure credential storage on device and protected sessions for web. Use a billing provider only for actual commercial requirements. | Two-user/tenant isolation, expiry and logout. For billing verify signed sandbox events, replay/idempotency and reconciliation. |
| Internationalization | Keep internal keys and technical guidance in English. Localize product copy to the requested market. Introduce locale catalogs, plural rules, formats and fallback when translations are required. | Long strings, locale-sensitive numbers/dates, missing translations and RTL where supported. |
| Observability and performance | Surface recoverable errors at I/O edges. Introduce structured events with safe correlation IDs and version. Add traces or crash reporting when operations require them. Budget performance from real usage on representative hardware. | Redacted error reproduction, actionable alert, measured baseline and release-mode comparison. |
| Distribution | Choose static hosting, a server runtime or mobile signing/distribution from the selected target. Keep release authority separate from PR verification. Mobile client upgrade lag affects API compatibility. | Candidate artifact mapped to commit, smoke check, health signal, phased promotion and tested recovery. |

[React state](https://react.dev/learn/choosing-the-state-structure) · [TanStack Query defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults) · [OpenAPI](https://spec.openapis.org/oas/latest.html) · [Native OAuth](https://www.rfc-editor.org/rfc/rfc8252) · [OAuth security](https://www.rfc-editor.org/rfc/rfc9700) · [WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/) · [RN accessibility](https://reactnative.dev/docs/accessibility) · [Expo runtime compatibility](https://docs.expo.dev/eas-update/runtime-versions/)

## Preventing drift

### API contract ownership

For independently deployed HTTP consumers, agree the operation, authorization, payloads, errors, pagination and compatibility examples before implementation. Keep an authoritative versioned OpenAPI document or a deterministic server-derived schema. Select a schema version supported by the actual generator and validator. For example, openapi-typescript documents OpenAPI 3.0/3.1 support even when the specification has a newer published version.

Generate TypeScript types from that contract and use a typed client or generated SDK if it serves the consumers. Keep generated output in an explicitly owned path. Record the pinned generator command and regeneration check in the product scripts. CI should detect added, changed and removed generated files. Review schema changes against old-client examples and execute provider contract tests with representative requests/responses. Compile all affected clients.

Static generated types do not decode runtime data. Validate untrusted responses at the boundary, handle HTTP failures and cancellation explicitly, and map transport data into domain values when their semantics differ. Avoid maintaining a second handwritten copy of the same transport type. A coordinated in-process TypeScript contract can be simpler for tightly owned modules. [OpenAPI](https://spec.openapis.org/oas/latest.html) · [openapi-typescript](https://openapi-ts.dev/introduction)

For interface work follow the [UI/UX guide](../ai/FRONTEND_UX.md). For optional product model calls use [AI capabilities](AI_FEATURES.md). Both guides name conditional checks and operational ownership.

Capture significant decisions with the [ADR template](../templates/ADR.md). Use test fixtures to prove the graph rejects an invalid edge and recognizes a valid public entry. Inspect recurring duplication and consolidate rules only when both consumers should evolve together. A human benefits from cohesive modules and executable contracts. An agent also benefits from being able to rediscover boundaries, re-run the same checks and resume from recorded evidence in a fresh session.
