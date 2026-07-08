# Release Contract

Use this as the default merge and deploy bar for public repos. Tighten it for paid products, data pipelines, and apps with customer state.

## Before Opening A PR

- Work from a branch with one clear outcome.
- Stage only files that belong to the change.
- Run the repo's strongest cheap checks:
  - `npm run build` when it exists.
  - `npm test` when it exists.
  - `npm run lint` when it exists.
  - `npm run typecheck` when it exists.
- If the local checkout is dirty before the work starts, use a clean clone or worktree for verification.
- Note any skipped check in the PR body with the reason.

## Before Merging

- CI is green, or the PR explains why a check is unavailable.
- The PR body says what changed and how it was verified.
- User-facing behavior has been checked in a browser when the change touches UI.
- Deploy config, environment variables, and scheduled jobs are called out when they change.
- Generated files are intentional and reproducible.

## Before Deploying

- Confirm the deployed branch and commit SHA match the intended merge.
- Check the first deploy log for install, typecheck, build, and route errors.
- Open the primary route and one changed route after deployment.
- For data apps, confirm the latest data refresh still succeeds or fails loudly.
- For paid apps, confirm checkout, entitlement, and restore paths were not touched accidentally.

## If A Build Fails

- Read the first real compiler or bundler error, not only the final exit code.
- Reproduce from a clean checkout when local state might be masking the problem.
- Fix only the failing surface unless the repo clearly needs a broader cleanup.
- Push a small follow-up commit and rerun the failed check.

## Weekly Repo Sweep

Run the command center from the profile repo:

```sh
node scripts/repo-health.mjs
```

Then clear the queue in this order:

- Pull stale local `main` branches that have no local edits.
- Review dirty worktrees and either commit, stash, or document why they are intentionally parked.
- Add CI to repos with npm scripts but no workflow.
- Add READMEs to repos that need a public handoff.
- Leave paused repos out of the sweep until they become active again.
