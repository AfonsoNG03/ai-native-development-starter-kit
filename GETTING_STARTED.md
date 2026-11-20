# From download to a running project

Already have a product? From the kit, run `node tooling/adopt.mjs "../your-project"` to preview the portable handbook installation. Continue with the [existing-project adoption guide](docs/ai/EXISTING_PROJECT.md). The steps below initialize a new product.

## 1. Establish a clean baseline

Use the clone command in the [README](README.md). For a ZIP download, extract it and open the directory containing `package.json` and `AGENTS.md`. Run `git init -b main` to start local history if the directory is outside an existing Git project. Review and commit the initial files before generating a substantial product.

Use the Node version in `.node-version`. Run `node --version` and `npm --version`. With the selected Node installation active, `npm install --global npm@12.0.2` aligns npm if needed. From the repository root:

```sh
npm ci
npm run check
```

The first install needs registry access or a populated local cache. The lockfile records the dependency tree and `.npmrc` disables installation lifecycle scripts. The baseline includes engineering tools only. A green baseline verifies these tools. Product evidence begins with the first generated workspace.

## 2. Open the repository with Codex

Install the CLI using the official instructions and sign in with an account or credentials authorized by your organization. Start it from this project's root. In an IDE or desktop client, open the same directory and check its permissions. [Codex CLI](https://developers.openai.com/codex/cli)

```sh
codex --version
codex login
codex -s workspace-write -a on-request
```

Codex builds its instruction chain from global guidance and from the project root down to its starting working directory. A local `AGENTS.override.md` can take precedence over `AGENTS.md` at the same level. A session started at the root should consult any local instructions for the workspace it edits. After changing persistent instructions, start a fresh session to verify discovery. The root file links just the procedures needed for each kind of task. [Instruction discovery](https://developers.openai.com/codex/guides/agents-md)

## 3. Give the application request

Describe the users, outcome, target platforms and constraints you already know. For example:

> Create an Android app for recording field observations without a connection. Keep entries after an app restart. A user can correct an observation and export the day's entries. Keep internal documentation in English and localize the interface into German.

The [bootstrap procedure](docs/ai/PROJECT_BOOTSTRAP.md) tells the agent to identify unknowns, record a proportional plan, implement and verify. Review decisions that affect data retention, paid services or user rights. Provision and approve only the services actually selected.

## 4. Run the result and ask for changes

The generated README must give exact, tested installation and start commands for each selected target. For example, if the generated workspace at `apps/web` defines `dev`, run `npm run dev --workspace ./apps/web`. Use the actual generated manifest to choose the command. For Expo, follow its SDK's device setup and retain the tested platform/SDK versions. [Expo environment setup](https://docs.expo.dev/get-started/set-up-your-environment/)

Use `npm run feature -- data-export` for a larger follow-up. It creates `docs/work/data-export.md` and refuses to overwrite existing work. Define what counts as success, the failure cases and a check for each milestone. A later session can resume from the brief, Git diff and last recorded check. [Copyable prompts](docs/PROMPTS.md)

## 5. Review and adopt CI

Read the original brief, then the diff and test changes. In a Git project use `git status --short` for new files and `git diff main` for changes against the intended base. Use `codex -s read-only review --base main` for a separate review of a branch, or `codex -s read-only review --uncommitted` for local changes. Record what each reviewer actually verified.

The supplied workflow runs the same gates locally and on GitHub. After its first hosted run, enable required PR reviews and the `verify` check in branch rules. Configure repository owners, deployment environments, credentials and protection rules in the host. When adding a platform, extend CI with its integration, browser or native verification before relying on it for releases. [Verification](docs/ai/VERIFICATION.md) · [Security](docs/ai/SECURITY.md)

## 6. Maintain the foundation

When a runtime, platform or contract changes, update the relevant manifest, lockfile, code, tests and run instructions together. Test on a clean checkout. Revisit rules after repeated failures or tool upgrades and record lasting decisions in an ADR. Keep product-specific guidance in its workspace. The root continues to apply across the project.
