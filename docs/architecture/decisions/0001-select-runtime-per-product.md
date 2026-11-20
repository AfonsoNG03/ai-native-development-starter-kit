# 0001 — Select product runtimes during bootstrap

**Accepted, 2026-11-19.** Applies to the starter distribution and future product bootstrap.

A developer may request one native app, one web app, a service or several coordinated targets. Shipping example applications in the base makes their dependencies, tests and release assumptions part of every new project.

Keep tooling, instruction discovery, architecture rules and verification in the base. Create deployables and shared packages only after selecting the product's target and ownership model. A runnable sample per platform would shorten the first launch, but would require removal and dependency surgery for every other target. An empty folder of prompts would leave quality and boundaries untested.

The initial install has no application runtime. A new workspace opts into the same root gates through its directory, manifest, TS project, tests and build contract. Reconsider providing an optional, separately distributed profile if repeated bootstrap failures demonstrate a missing capability. A profile must verify its own runtime and leave the core independent.
