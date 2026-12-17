# Delivering a change

Use [project bootstrap](PROJECT_BOOTSTRAP.md) for a new product or [adoption](EXISTING_PROJECT.md) to introduce the kit into an established repository. For routine delivery in an adopted project, use the paths, commands and required jobs in its adoption record. If there is no brief generator, copy the [feature template](../templates/FEATURE.md) into the host's planning directory.

| Change | Working record | First evidence |
| --- | --- | --- |
| Local fix or small behavior change | Acceptance criterion in the PR | Reproduction through the public entry point |
| Feature spanning consumers, platforms or sessions | Versioned work brief created by `npm run feature -- short-name` | Examples and expected outcomes before implementation |
| Migration, external contract or durable architectural choice | Brief plus an [ADR](../templates/ADR.md) | Affected consumers, alternative and reversal condition |

1. **Inspect.** Check status, local instructions, entry points and consumers. Follow a real input to its output. Establish which state survives a process restart and who can read or change it.
2. **Specify.** Write observable success and failure cases independently of the implementation. For stateful changes cover retries, existing data and concurrency where relevant. State reversible assumptions. Escalate choices that affect promised behavior or trust.
3. **Plan.** Divide substantial work into independently verifiable slices. Include expected files, interfaces, risks, acceptance checks and how to reverse a failed change. Keep the earliest usable path short.
4. **Implement.** Start a deterministic fix by reproducing the failure. Apply the smallest coherent change, exercise it and refactor with the test green. For exploratory UI, validate the interaction before freezing visual baselines.
5. **Verify.** Run focused tests, then the shared gates and the applicable platform checks. Trace the first causal failure. Record an intermittent failure even if a retry succeeds. Changing an expectation or screenshot needs a behavior decision and review.
6. **Review.** Read the whole diff, including changes to fixtures, permissions, policies and lockfiles. Give a fresh reviewer the original request, base revision, unchanged acceptance examples and candidate. Ask for evidence, impact and location of each finding. Re-run affected checks after fixes.
7. **Integrate.** Complete the [PR template](../../.github/pull_request_template.md). Obtain the required human decision for sensitive releases, privacy changes, destructive data operations or incompatible contracts. Check the latest candidate commit.

## Definition of done

Each accepted criterion maps to evidence on the candidate. The change fits its agreed scope, required checks pass, consumers remain compatible or have a migration, and durable decisions are discoverable. An essential path awaiting a device, service or human decision remains pending. Record impact, owner and next verification. Explicitly renegotiate scope if product expectations change.

## Handoff and learning

In the work brief, record branch/commit, relevant uncommitted work, last command and outcome, open hypothesis and next verifiable action. Link redacted artifacts in CI. A fresh session should reconcile the brief with status, diff and a focused test.

During implementation, a brief in docs/work must contain a `Status: active` or `Status: blocked` line. The feature generator supplies the active state. A blocked brief must name the missing input, owner and next check in its handoff. When its work is complete, move durable decisions into an ADR or the owning guide, keep acceptance behavior in tests and remove the brief from the final change. Git and the PR retain delivery history.

Before creating Markdown, identify its reader, distinct purpose and authoritative owner. Extend an existing guide when it already owns the topic. Link durable documents from an entry point or reachable guide. Keep current verification evidence in the validation guide and historical run details in CI or the PR. Keep one authoritative statement of each standard.

Use the OS temporary directory for exploratory scripts, downloaded validation tools, draft PR text and scratch reports. Keep artifacts/ for intentional handoff outputs and remove obsolete outputs before delivery. The definition of done includes retiring completed briefs and reviewing new documentation for duplication.

When a mistake recurs, find a real example. Prefer an API that rules it out, then a test or static rule with a clear remedy. Keep prose for decisions requiring judgment. Retire stale examples and duplicate instructions. Re-run representative tasks after changing the agent model or harness and compare acceptance rate, human review time, regressions and cost. The documentation tests check local inline links and keep the root guidance within 4 KiB and immediate workspace instructions within 2 KiB.

Use the [fixed-task evaluation protocol](AGENT_EVALUATION.md) to preserve the input commit and acceptance examples across comparisons.

## Independent review

Trace correctness and compatibility through the public entry points. Check authorization and data ownership, retries and races, performance evidence, accessibility, module direction and missing failure cases. Inspect changes to test expectations and generated files against the original acceptance criteria. Report confirmed findings by severity with path, impact and reproduction. Label a suspected problem as a question until evidence supports it. Record self-review, fresh-context review and human approval separately.

## Parallel work when justified

Use parallel agents only when independent tasks and available tools justify the coordination cost. Give each worker a bounded task, base commit, owned paths, acceptance examples, budget and return condition. Prefer separate branches/worktrees. Assign one integrator for shared contracts, dependency installation, lockfile changes and external effects.

Each handoff records its source revision, changed paths or commit, verified commands, unresolved work and any effect receipts. Revalidate claims against the actual candidate. A timeout leaves the worker's outcome unknown until its state is checked. Before retrying an external action, query its identity and recorded result. Use API idempotency when available. Resolve conflicting changes with affected consumers, integrate one candidate at a time and rerun the complete relevant gate.

If workers share a directory, the integrator must serialize overlapping edits and installations. Communicated ownership is a coordination convention. Filesystem isolation and actual tool permissions provide the technical controls. Recover partial work from its diff and last verified result.
