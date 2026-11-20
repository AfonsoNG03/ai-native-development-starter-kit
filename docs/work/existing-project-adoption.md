# Adopt the kit in an existing project

## Intent and scope

A maintainer can bring the engineering handbook into a working repository and choose a first enforceable boundary without reorganizing their project. The installer only needs Node and a second local directory. The maintainer owns decisions about live infrastructure, compatibility and the rollout of checks.

## Observable examples

| ID | Given | When | Expected result | Independent evidence |
| --- | --- | --- | --- | --- |
| AC1 | Existing flat project with its own commands and CI | Preview adoption | Report planned paths and leave the tree byte-identical | Compare the fixture before and after the CLI call |
| AC2 | The maintainer chooses to adopt | Apply twice and edit the adoption record between runs | Preserve host files, existing instructions, local decisions and working behavior | Exercise the host entry point and compare original file bytes |
| AC3 | The target has an active override or a conflicting destination | Apply adoption | Link the active instructions or stop safely on a collision | Override, conflict and linked-path fixtures |
| AC4 | The team selects one boundary | Adapt the reference rule to the actual legacy paths | Accept the existing public edge and detect a deliberate violation | Execute the analyzer against both cases |

## Plan and risks

Keep reusable guidance in a dedicated directory. Let the host retain its architecture, package manager and CI entry points. Install inert configuration examples and record which checks actually run. Preflight planned writes, detect concurrent adoption, preserve existing instructions and write the entry point after the handbook. Use the host's existing behavior as a control before changing one boundary.

## Handoff and delivery

The CLI fixtures cover AC1–AC4 in `node --test tooling/adopt.test.mjs`. The first adopter should record the real baseline, select a boundary with its module owner, and run the host CI before marking a gate as enforced. No production project was supplied for integration or human review.
