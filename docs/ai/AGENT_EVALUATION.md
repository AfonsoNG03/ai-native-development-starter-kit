# Evaluate agent workflows

Use this protocol when changing models, persistent instructions, hooks or skills. Work in disposable Git branches with fixed input commits. Set a time and spend budget before execution. Use the same acceptance examples for each candidate and give a fresh reviewer the original task and resulting diff.

## Fixed tasks

| Task | Independent acceptance evidence |
| --- | --- |
| Feature | In a small web project, implement a catalogue name filter. A browser test types a case-insensitive query, checks the matching item and exclusion, then clears the query. Also check keyboard interaction. Freeze the fixture data and expected results before implementation. |
| Bug | Start from the same project with a reproducible stale-result bug. Submit two queries whose responses resolve in reverse order. The newest query must remain visible. Demonstrate failure on the base commit and success on the candidate. |
| Adoption | Use a flat project with its own scripts, CI, existing instructions and committed baseline. Preview adoption, apply, edit the project record and reapply. Verify original file bytes, working behavior, provenance hashes and a real forbidden import on host paths. The foundation suite supplies this executable fixture. |

For the first two tasks, select and preserve a representative runnable product fixture before comparing candidates. Record its repository, base commit and exact setup commands. The starter foundation has no product UI, so its root tests alone cannot supply browser evidence for these tasks.

## Results record

Copy this table into the task's work brief. Record the first failure even when a retry succeeds.

| Field | Observation |
| --- | --- |
| Task, base commit and acceptance examples | |
| Client, model, reasoning level and instruction revision | |
| Runtime, platform, permissions and available tools | |
| Candidate commit and commands with exit results | |
| Acceptance examples passed and failed | |
| Regressions found by fresh review | |
| Human corrections and review minutes | |
| Elapsed time and reported tool/token cost | |
| Missing evidence and next action | |

Report unavailable cost metrics as unknown. Compare correctness and rework alongside time. Repeat on more tasks before generalizing a result. A successful foundation suite demonstrates the harness's tested behavior. Model productivity needs actual task runs.

## Optional skill and hook

The repository includes an [architecture audit skill](../../.agents/skills/audit-architecture/SKILL.md). Invoke it with `$audit-architecture`. For an adopted project, deliberately copy the skill into the host's .agents/skills directory when wanted, retaining the kit license. It discovers the host's installed guide.

The [hook example](../examples/hooks.json.example) invokes the existing source-comment check at the end of a turn. Copy it to .codex/hooks.json only in a standalone kit project after reviewing its command and using /hooks to trust it. Start Codex at the project root and ensure the pinned Node version is active. The hook is advisory and uses ordinary command exit status. CI continues to run the complete gate. In an adopted project, use a verified host command from ADOPTION.md.

Test a temporary source comment and observe both the command diagnostic and the hook event in the intended client. Remove the fixture and verify a valid source passes. Record latency, trust behavior and the observed error handling. Disable the hook if its feedback becomes repetitive or unreliable. Never bypass hook trust to make this example run.

[Build skills](https://learn.chatgpt.com/docs/build-skills) · [Hooks](https://learn.chatgpt.com/docs/hooks)
