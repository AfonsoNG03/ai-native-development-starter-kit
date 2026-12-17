# Adopt the kit in an existing project

Use this path to introduce the engineering practices into a working product. The deliverable is a usable project map, instructions that a fresh session can discover, and at least one quality check exercised on the project's real code. Keep the existing product entry points, package manager, CI provider and release process as the starting point.

## Bring the handbook into the repository

From a separate starter-kit checkout or extracted ZIP, run the following with Node 24. Substitute the actual project root. The installer uses only Node built-ins.

```sh
node tooling/adopt.mjs "../existing project"
node tooling/adopt.mjs "../existing project" --apply
```

The first command previews every path. Applying adds a local copy of the handbook, templates, an editable adoption record and inactive reference configurations under `.engineering-kit/`. It appends a short pointer to the root `AGENTS.md`, creating it if needed. It also links any nonempty root `AGENTS.override.md` so both the shared and active instructions lead to the record. If a long existing instruction file approaches the project's context budget, move the pointer near its beginning during review. The installer reads root markers and recognized script names. It leaves dependency installation, product code, CI integration and product execution to the adoption work.

Open Codex **in the existing repository** and give it this request:

> Adopt the engineering kit in this project. Read the adoption record and local instructions, trace one user journey, baseline the current checks, then implement and verify one useful missing guardrail. Keep existing commands and release behavior working. Record what is enforced and what remains advisory.

## 1. Establish the baseline

Read applicable guidance, status and existing changes, README, ADRs, manifests, lockfiles, workspace configuration and CI definitions. Identify maintainers and supported targets. Follow one representative public action from its entry point to presentation, domain rules, persistence or external I/O, and its tests. Note any deployed clients or stored data that constrain changes.

Populate `.engineering-kit/ADOPTION.md`. For each command include its working directory, runtime, prerequisites and actual exit result. Inspect command definitions before running them. If CI uses pnpm, Yarn, a Make target or a non-JavaScript toolchain, reproduce that invocation. A red baseline needs evidence, an owner and a distinction between pre-existing and introduced failures. If a required service or device is unavailable, record the blocked check and continue independent work.

## 2. Map architecture and policies

Use the [architecture guide](../architecture/ARCHITECTURE.md) to name current responsibilities and dependency direction. Translate the starter's example paths into host paths. For a single app with `src/screens`, `src/core` and `src/api`, a first boundary might prohibit an import from core into screens. A monorepo with an existing task graph should retain that graph and its public package exports.

| Practice | How to apply it to a running project |
| --- | --- |
| Agent workflow and decisions | Keep local ownership and scoped instructions. Link the record from the active entry point. Use the [work brief](../templates/FEATURE.md) and [ADR](../templates/ADR.md) within the project's existing conventions. Record conflicts and the agreed resolution. |
| Type and code quality | Inspect effective compiler/linter settings. Prefer extending an existing gate. Start strictness in a selected module or TS project. Apply English internal naming and the source-comment policy to new work. Preserve public names, localization and required legal/tooling annotations. |
| Architecture | Verify the host's aliases, package exports and actual dependency direction. Add a boundary test with one allowed edge and one deliberately invalid edge. Track existing violations separately, then expand the covered scope. |
| Testing and CI | Add characterization tests around the existing public behavior before refactoring. Run the same host command locally and in the current PR workflow. Keep existing required jobs. Add browser, native or persistence checks according to the selected surface. |
| Security, performance and review | Map secrets, privileges, trust boundaries and release ownership. Retain stronger host controls. Review config and lockfile changes, capture a meaningful performance baseline where relevant, and seek independent review for sensitive decisions. |

The files under `.engineering-kit/reference/` are exact starter examples with an `.example` suffix. They include compiler settings, graph rules and their regression test, comment checks and fixtures, documentation checks, formatting configuration, a CI example and the tool versions. Consult the relevant example when porting a missing gate. Adapt imports, guide paths, planning conventions, tool versions and commands to the host. Copying an example into the handbook does not enable enforcement. Record the actual host command and job that enforce it. [Coding standards](CODING_STANDARDS.md) · [Verification](VERIFICATION.md) · [Security](SECURITY.md)

For wider architectural adoption, record a target dependency direction alongside today's graph. For each gap choose **keep**, **adapt**, **migrate** or **defer**, with the affected consumers, owner and acceptance evidence. Order migration slices by risk and dependency. For example, characterize a screen's behavior, extract its business rule behind the existing public entry point, switch one consumer, then verify the old and new paths on the same examples. Retire the old entry only after checking all consumers. Keep data migrations and deployment changes independently reversible. Continue through the agreed slices and leave a named next action for the rest.

## 3. Prove one vertical slice

Choose the smallest change that prevents a known mistake or captures important existing behavior. Set an independent acceptance example. For instance, with a pnpm single-package React app that already uses ESLint, add an import restriction for its existing core directory, verify a legal import, then try a prohibited import in a disposable fixture. Restore the valid state and run the project's original test, build and lint commands. Record the diagnostic, paths and exit codes on the candidate commit.

If legacy violations are numerous, use a scoped first module or a reviewed baseline of individual findings. Block new violations and ensure the baseline can shrink. Do not weaken an existing gate, mass-format the repository, rename public APIs, strip existing comments wholesale or introduce new platforms as part of adoption. For a structural migration use narrow reversible slices, compatibility tests and an ADR.

## 4. Make routine work repeatable

Complete the adoption record with the project map, verified commands, active/advisory/pending controls, owner of each gap and the next slice. Link it from the team's normal onboarding. Verify a fresh session can find the effective instructions, explain the chosen boundary and run the same host command. For a feature, use [the delivery workflow](WORKFLOW.md); for a new deployment target, use the decisions in [bootstrap](PROJECT_BOOTSTRAP.md) with the host conventions from the record. Require a new CI check on the host after the team has observed it on representative changes.

## Reapply, update or roll back

The starter's Git history owns reusable engineering defaults. The adopting project's maintainer owns its ADOPTION.md, active checks and product-specific decisions. Keep local deviations and their rationale in that record or the host's scoped instructions. When changing a copied standard, record its upstream version, local owner and the reason it needs different behavior. Compare that change explicitly at the next upgrade. Propose a generally useful correction upstream through the normal reviewed Git workflow when authorized.

New installations include SOURCE.json with the kit version, upstream repository and SHA-256 hashes of installed library files. Hashes normalize CRLF to LF and then encode UTF-8. ADOPTION.md remains project-owned and is excluded from that immutable manifest. The kit license is retained under .engineering-kit/LICENSE, alongside the copied handbook.

When upgrading an older adoption, compare its handbook and reference files against the target release first. Merge the reviewed changes deliberately. Then remove the old SOURCE.json after preserving its revision in the project's change history and preview the installer to regenerate it. Installation stops on differing library content or a stale source manifest. For installations predating provenance, compare against the original release before recording the new version. Review license additions as part of the update.

Repeat the preview to inspect subsequent changes. Identical library files are reused and the project-owned record is preserved. A conflicting library file stops installation before planned changes are written. Compare it with the corresponding starter source and merge deliberately. Link local variations from the adoption record when the team wants to keep the reusable handbook pristine. If the installer was interrupted, retry after confirming no other install is running; an abandoned `.engineering-kit/.adopt.lock` can be removed after that check.

Keep the documentation installation and active guardrail changes in separately reviewable commits. To undo adoption, revert the relevant commits, preserving pre-existing instructions and later project decisions. Review required branch checks before reverting a live workflow.
