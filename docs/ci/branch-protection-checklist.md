# Branch protection checklist (PREIshare PR CI)

## Purpose
Connect the automated green/red signal from `.github/workflows/pr-ci.yml` to merge policy on protected branches. This document is for maintainers with admin access. Contributors without admin rights prepare and verify the checklist only.

## Protected branches
- [ ] Protect `main` (add other merge-target branches only if listed in `docs/ci/pipeline-design.md`)

`docs/ci/pipeline-design.md` lists one merge target: `main`. No other branch belongs in this rule until that design doc names it.

## Required status checks
After the workflow has run at least once on a PR, GitHub will show the check name.
- [ ] Require status checks to pass before merging
- [ ] Required check name must match the job that runs quality gates: `Install Dependancies` (job `name` in `.github/workflows/pr-ci.yml`; the job id `ci` and the workflow name `PR CI` are not the check name). Confirm it matches the exact name shown on a real PR check run, including spelling.
- [ ] Prefer “Require branches to be up to date before merging” so the last CI run reflects the merge base

Enable “Require branches to be up to date before merging” once `Install Dependancies` has reported on a pull request into `main`. A green run should mean the gates passed against current `main`, not against the `main` that existed when the pull request opened. Updating the branch starts a new run. The workflow cancels the older in-progress run for that same pull request.

## What CI already enforces (automated)
- Dependency install (`npm ci`)
- Typecheck (`npm run typecheck`)
- Production build (`npm run build`)
- Lint (`npm run lint`)
- Tests (`npm run test`)

## What humans still own (not optional)
- [ ] At least one human review/approval before merge
- [ ] AI-assisted review prompts (later step) are helpers only — never auto-merge on AI output alone
- [ ] Secret/config and product intent review outside pure CI green

AI review prompts never replace human approval. A person still approves or requests changes, and a person still owns the merge. A green `Install Dependancies` check is not permission to merge.

## What not to require yet
- [ ] Do not require optional or flaky jobs that are not in `pr-ci.yml`
- [ ] Do not require deploy/production jobs on pull requests
- [ ] Do not store secrets in the PR CI workflow just to satisfy a check

## Readiness sign-off
- [ ] Workflow file path: `.github/workflows/pr-ci.yml`
- [ ] Triggers: `pull_request` (`opened`, `synchronize`, `reopened`) to the protected branch list above (`main`)
- [ ] Concurrency: cancel in-progress runs for the same PR when new commits land (`group` includes `github.event.pull_request.number`, `cancel-in-progress: true`)
- [ ] Maintainer who can edit branch protection: __________________
- [ ] Date verified against a real PR check run: __________________

## Notes for Sprint 6 handoff
A red required check should block merge. A green check means automated quality gates passed — not that product review is done.

## Enforcement record

This section was added after the existing checklist. The sections above stay in this file. They describe the rules we intended. This section records what GitHub actually saved. Branch protection is a GitHub website setting, not code. Writing this file does not turn a rule on. A rule that did not save is not enforced. Do not describe it as on.

- Date: 2026-12-09
- GitHub user who tried: SkyTabSchool
- Repository visibility seen on the repo page: public
- Could open Settings and change rules: yes, I am an admin
- Screen used: classic branch protection
- Branch name pattern: `main`
- Paid upgrade: No paid GitHub upgrade was purchased.

### Intended rules versus what saved

From `docs/ci/pr-approval-roles.md`: approver is **Human reviewer of record**; merger is **Maintainer with admin access**; approval count is **at least 1**. The AI assistant is not an approver and must not merge.

- Require a pull request before merging. Wanted: yes. Result: saved. What I saw after refresh: “Require a pull request before merging” remained enabled for `main`.
- Human approvals before merge. Count and approver roles from `docs/ci/pr-approval-roles.md`: at least 1 approval by the Human reviewer of record. Count is at least 1. The AI assistant is not an approver. Result: saved. What I saw after refresh: required approving reviews set to 1; GitHub does not label that reviewer as “Human reviewer of record.”
- Required status check from the existing workflow `.github/workflows/pr-ci.yml`. Exact check name selected, or exact name searched if it was not listed: `Install Dependancies`. No new workflow was added. Result: saved. What I saw after refresh: required status check listed as `Install Dependancies`.
- Who may merge, from `docs/ci/pr-approval-roles.md`: Maintainer with admin access. Did GitHub limit merge to those people? no. If no, this limit is not enforced by GitHub.

### Gaps

- Restrict merge to Maintainer with admin access only: not enforced by GitHub. Classic branch protection saved the pull-request, one-approval, and `Install Dependancies` gates; it did not show a control that names or limits merge to the Maintainer with admin access role from `docs/ci/pr-approval-roles.md`. That limit remains a human process rule.

### What humans still do

People still follow `docs/ci/human-judgment-checklist.md` and `docs/ci/ai-review-orchestration.md` before merge, including when GitHub did not save the rule. The sample review in `docs/ci/sample-pr-review/critique-and-prompt-revision.md` is advice only and is not a required status check. The AI assistant does not approve or merge. The existing pr-ci workflow remains the only automated check this record tried to require.
