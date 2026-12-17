# Releasing canvas-lms-mcp

## How releases work

Releases are fully automated via [release-please](https://github.com/googleapis/release-please). Push conventional commits to `main`; release-please opens a PR bumping the version and updating CHANGELOG.md. Merging that PR triggers the Release workflow, which:

1. **`release-please`** — creates the GitHub release and tag (e.g. `canvas-lms-mcp-v1.16.0`).
2. **`npm-publish`** — publishes to npm via OIDC Trusted Publisher (no token stored in secrets).
3. **`registry-publish`** — publishes to the MCP Registry at `registry.modelcontextprotocol.io` as `io.github.bruchris/canvas-lms-mcp`.
4. **`enhance-notes`** — enriches the GitHub release body with AI-written highlights.

## Release PR checks

`main` requires the `ci` check. A release PR opened with the workflow's `GITHUB_TOKEN` never gets one on its own: GitHub parks CI for such a pull request as **awaiting approval**, so no job starts, no `ci` check is reported, and the PR stays blocked. A run nobody approves expires after 30 days and shows as failed. See [When `GITHUB_TOKEN` triggers workflow runs](https://docs.github.com/en/actions/concepts/security/github_token#when-github_token-triggers-workflow-runs).

The Release workflow therefore opens the release PR with a GitHub App token once the App below is configured. CI then runs on the release PR like on any other pull request.

### GitHub App setup (one time)

1. Create a GitHub App owned by the repository owner. It needs no webhook and two repository permissions: **Contents** and **Pull requests**, both read and write.
2. Install the App on this repository only.
3. Add the App's client ID as the repository variable `RELEASE_APP_CLIENT_ID`.
4. Generate a private key for the App and add it as the repository secret `RELEASE_APP_PRIVATE_KEY`.

The workflow mints a short-lived token from these on every run. An App is used instead of a personal token because a personal token from the repository owner carries the owner's ability to merge past branch protection.

Until the variable is set, the workflow falls back to `GITHUB_TOKEN`, and someone has to select **Approve workflows to run** on the release PR. If that run has expired, the next push to `main` creates a fresh one.

### Merging the release PR

Release PRs are merged without a human step once `ci` has passed on the PR's current head. Each push to `main` rewrites the release PR and starts a new run, so wait for the run on the final head.

Never merge the release PR while `ci` is missing or failing: that publishes a commit CI never ran on.

Stop and ask the owner before merging when either of these holds:

- It is unclear that the functionality in the release fits the product.
- The release changes behaviour in a breaking way that no user clearly needs and the owner has not accepted.

Running CI by hand (`workflow_dispatch`) on the release branch does not help: GitHub [does not count](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/collaborating-on-repositories-with-code-quality-features/troubleshooting-required-status-checks) checks from that event toward a required check.

## MCP Registry publish

### Authentication

The `registry-publish` job uses **GitHub OIDC** (`mcp-publisher login github-oidc`). No token or secret is required — GitHub Actions mints a short-lived OIDC token automatically when the job has `id-token: write` permission. The MCP Registry trusts GitHub's OIDC issuer and maps the `io.github.bruchris/*` namespace to the `bruchris` GitHub account.

**No `MCP_REGISTRY_TOKEN` secret is needed.** OIDC is the recommended approach for CI.

### First-time setup

OIDC publish is gated on the registry recognising the GitHub repository. On first publish from a new repo, the registry may require a one-time GitHub App authorisation. If the first automated publish fails with an authorisation error:

1. Install the [MCP Publisher CLI](https://github.com/modelcontextprotocol/registry/releases/latest) locally.
2. From the repo root, run:
   ```bash
   mcp-publisher login
   mcp-publisher publish
   ```
   This opens a browser to authorise the `bruchris` GitHub account with the registry.
3. Subsequent CI runs will succeed via OIDC without any manual step.

### server.json

`server.json` at the repo root is the manifest read by `mcp-publisher publish`. The `version` field is synced to the release tag by the workflow's "Sync server.json version" step before publishing, so the checked-in file always reflects the latest published version.

### Failure policy

`registry-publish` runs after `npm-publish` and a failure turns the Release run red. If it fails after `npm-publish` succeeded, the npm package is still live and is the source of truth. Re-run the failed job from the Actions tab; the propagation poll re-checks npm visibility before retrying the registry step.

## Manual publish (dry-run / backfill)

To publish a specific tag to the MCP Registry without going through CI, install `mcp-publisher` locally and run:

```bash
git checkout canvas-lms-mcp-v1.16.0
# edit server.json version to match, then:
mcp-publisher login
mcp-publisher publish
```

## npm publish

npm publish uses OIDC Trusted Publishing configured in the [npm package settings](https://www.npmjs.com/package/canvas-lms-mcp) under "Trusted Publisher". No `NPM_TOKEN` secret is stored; the `npm-publish` job's `id-token: write` permission supplies the OIDC grant.
