# Engineering instructions

For a new application, start with [project bootstrap](docs/ai/PROJECT_BOOTSTRAP.md). To introduce this kit into an existing project, use [existing-project adoption](docs/ai/EXISTING_PROJECT.md) and map checks to that project's real commands. For routine changes after setup, follow [the delivery workflow](docs/ai/WORKFLOW.md).

- Inspect the working tree, manifests, applicable local instructions and affected entry points. Preserve unrelated work. Find the original acceptance criteria and consumers before changing behavior.
- Write all internal code, identifiers, repository documentation, fixtures and agent instructions in **English**. Use the requested locale for product-facing UI and translation resources.
- **Do not write comments in application source code.** Communicate intent with names, types, focused functions and tests. Record reasoning in Markdown. Preserve a legally or technically required annotation and justify its exact scope under [coding standards](docs/ai/CODING_STANDARDS.md).
- Select platforms, runtime dependencies and data services from demonstrated requirements. Create only the workspaces needed. Keep this file, engineering guides, quality scripts and CI in force as product code is added. Consult [architecture](docs/architecture/ARCHITECTURE.md) when a boundary or dependency changes.
- Choose reversible defaults and state assumptions. Ask when a decision materially changes user rights, data loss risk, cost or the promised behavior. Require authorization for external effects under [security](docs/ai/SECURITY.md).
- Define observable outcomes and a failure case. Use a versioned brief for substantial features, migrations and cross-session work. Keep a handoff with the last verified state and next action.
- Extend the owning guide before adding Markdown. Give durable guidance a navigation link. Keep only active or blocked work briefs. Put temporary reports and helper scripts in the OS temporary directory, and clean task artifacts before delivery.
- Run `npm run check` from the root. Add the product-specific checks in [verification](docs/ai/VERIFICATION.md) as capabilities appear. Diagnose failed checks before changing expected results or policy.
- Review the complete diff, including tests, snapshots, permissions and lockfile. Report criteria covered, commands and outcomes, what still needs independent or human review, and instructions to run the product.

Add a nested `AGENTS.md` only for recurring instructions specific to a workspace. Link those instructions from the relevant project guide so sessions started at the root can discover them.
