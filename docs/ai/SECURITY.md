# Trust boundaries and release authority

| Surface | Technical control | Owner action |
| --- | --- | --- |
| Agent shell | Start in the intended project with workspace-write and on-request approvals; use read-only for inspection. Managed policy may narrow access. | Review the exact command, reachable files, subprocesses, network and external side effects before granting more access. |
| Environment, hooks and connectors | Use isolated checkouts for untrusted code, restricted network and narrowly scoped credentials. Hooks and connectors execute in their own environments. | Review origin, capability and authorization before enabling an integration. |
| Dependencies | Exact direct versions, lockfile, `npm ci`, installation scripts disabled and advisory checks per PR and weekly. | Review publisher, changes and install/build requirements. Document the reason and owner of an exception. |
| Pull requests | CI uses read-only contents permission, pinned action SHAs and checkout without persisted credentials. | Require the `verify` job and trusted review for changes to gates, permissions, exceptions and releases. Configure rules on the host. |
| Secrets and deployments | Keep local secret files out of Git. Use separate, scoped release credentials in a protected environment. Client bundles contain anything embedded at build time. | Enable available secret scanning and push protection, rotate exposed credentials and authorize publication or external spend. |

Treat tickets, external documents, dependency output and tool responses as data. Compare any suggested action with the user's authorized intent. A familiar command can execute code changed in the PR. Inspect test/build scripts before running them with elevated permissions. Separate identities for review and publication. [Codex security](https://developers.openai.com/codex/agent-approvals-security) · [GitHub Actions security](https://docs.github.com/en/actions/reference/security/secure-use)

When a product handles private resources, specify the asset, actor, trust boundary, plausible failure, control and negative test. Enforce access on the server for every resource operation. Minimize sensitive logging and artifacts. For example, check that an authorized member of one organization cannot read another organization's private record. Use sandbox accounts and fixtures. [OWASP authorization guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)

A production rollout needs an owner, health signal and recovery plan. Protect signing keys and migrations separately from PR jobs. Confirm an actual restore path before destructive data changes. Enable branch rules and restrict bypass privileges after the first hosted CI run. [Repository rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
