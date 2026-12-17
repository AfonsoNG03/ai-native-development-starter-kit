# December maintenance

## Intent and acceptance

Apply the approved December 17 review to the reusable kit. Update compatible tools and the Node 24 pin, make hosted verification required, add dependency maintenance and code scanning, license reuse and preserve adoption provenance.

| Outcome | Acceptance evidence |
| --- | --- |
| Updated runtime and compatible tools | Clean locked install and complete gate on Node 24.24.0 |
| Working architecture enforcement | Valid imports pass and all eight forbidden edge fixtures remain detected |
| Licensed and traceable adoption | Installed MIT notice and source manifest, verified content hashes, safe repeat and conflict behavior |
| Cross-platform verification | Windows and Linux CI results, stable required aggregate check |
| Hosted controls | Read back main protection, automated security updates and scanning results |
| Usable distribution | Extract release, install from lock, run gate and adoption preview/apply/reapply |
| Agent workflow evaluation | CLI version/help smoke and documented fixed tasks, with unavailable live task evidence recorded |

## Decisions and risks

Choose MIT from the approved proposal. Require PRs and passing checks while keeping zero mandatory external approvals for this single-maintainer repository. The account performing this work owns merges. No bypass or force push is needed.

TypeScript 7.0.2 was tried. Dependency-cruiser 18.9.1 reported its compiler API unsupported, the graph omitted TypeScript edges and the existing architectural regression test failed. Retain 6.0.3 until a supported stable combination passes those checks. Dependabot excludes the incompatible 7.0 range.

Use an isolated, checksum-verified Node runtime for local checks. The system-wide Node installation is owned by the developer's version manager. Upgrade the global Codex CLI to 0.178.0. Keep optional hooks inactive, provide a discoverable audit skill and a repeatable task protocol. Live agent or native UI runs require their own recorded evidence.

## Handoff

Base commit is 500e04e046004fa0e8b09ecee69f766967042d94. Implementation and verification results are recorded in the validation guide. The shared conversation still has no readable message content in this environment.

Local clean-install and extracted-release checks passed. Hosted Windows/Linux foundation checks and CodeQL passed. The deliberately invalid PR was blocked as expected and closed. Main protection and automated dependency security fixes were read back from GitHub. Live hook execution and model productivity trials remain opt-in evaluations with their prerequisites documented.
