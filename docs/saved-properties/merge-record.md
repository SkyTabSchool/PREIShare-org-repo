# Saved Properties merge record

This file is the receipt for moving Saved Properties from the side branch onto main. It does not turn on branch protection. It does not deploy the site. It does not replace the pull request on GitHub.

## Sources I read before deciding

- docs/ci/branch-protection-checklist.md
- docs/saved-properties/human-review-record.md
- docs/saved-properties/pr-ci-run-log.md
- docs/saved-properties/pr-description.md

I did not ask an AI assistant to approve or merge.

## Branch protection on main

- Date I checked the checklist and GitHub: 2026-12-10. The enforcement record in the checklist is dated 2026-12-09. I read that record. I did not change Settings while writing this file.
- GitHub user: SkyTabSchool
- Could I change Settings on this repo: yes. The enforcement record says the person who tried is an admin.
- What the enforcement record says is actually saved for main: Require a pull request before merging (saved). One required approving review (saved; GitHub does not label that reviewer "Human reviewer of record"). Required status check `Install Dependancies` (saved). Limit merge to the Maintainer with admin access (not saved, so not enforced).
- Required status check name the checklist tried to require, from the existing workflow .github/workflows/pr-ci.yml, not a new workflow: `Install Dependancies` (job `name` in that file). The job id `ci` and the workflow name `PR CI` are not the check name.
- If I could not change settings, the maintainer must confirm: not needed

Writing this file does not turn a rule on. A rule that did not save is not enforced.

## Gate 1 — existing pr-ci check

- Pull request: #3, https://github.com/SkyTabSchool/PREIShare-org-repo/pull/3. GitHub title: Feature/saved properties. State: merged. The first draft of this receipt was written while the pull request was open.
- Head branch: feature/saved-properties
- Base branch: main
- Result on the latest commit before merge: green. Head at merge: 7ff2e46e71833a87bdee51f966a47b2755364dda.
- Run id or run URL from GitHub, compared with docs/saved-properties/pr-ci-run-log.md: https://github.com/SkyTabSchool/PREIShare-org-repo/actions/runs/48684524437/job/149643688210 (run 48684524437). Check name on that run: `Install Dependancies`. Conclusion: success. Completed 2026-12-10 17:46 MST, before the merge at 17:48 MST. The run log does not name this run. An earlier draft of this receipt named commit 9c6d4b319e4c4d9fa2a841fe3dfa5dc247e5467b (run 48682320986). That commit is not the head that was merged. An earlier receipt also named 5cf14f117989486692bd0e1160f5d3d6dda2bb59. That commit is not the head.
- Commit id that the green check covered: 7ff2e46e71833a87bdee51f966a47b2755364dda
- I merged while pr-ci was red or not run: no

## Gate 2 — human review

- Was docs/saved-properties/human-review-record.md complete before merge: yes. The record is filled. Its gate result is not a pass.
- Human reviewer name, a person and not an AI tool: Kory Anderson
- Review date: 2026-12-10
- Open blockers at merge time: product intent is fail (listing cards no longer save, and `/saved` has no remove control). Sign-in is needs-info. Privacy is needs-info, and no second person checked the database policies. The record says ready for the later merge step: no.

## Merge decision

- Both gates passed: no. Gate 1 is green on 7ff2e46e71833a87bdee51f966a47b2755364dda. Gate 2 is not passed.
- I clicked Merge: yes. GitHub user SkyTabSchool merged pull request #3.
- If I did not merge, the gate that failed and why I stopped: not applicable. The merge happened while Gate 2 was not passed. docs/saved-properties/human-review-record.md still marks product intent fail and sign-in and privacy needs-info, and it says ready for the later merge step: no. That file says a green pr-ci check is not permission to merge. docs/saved-properties/pr-description.md still says not merged.
- Merge method GitHub showed: Create a merge commit. The commit has two parents. It is not a squash and not a rebase.
- Merge commit id GitHub showed after merge: 8784bb8b279f3aad8556b29c7da35014d0e703ef
- If squash or rebase created a different id than the commit pr-ci checked, both ids: not a squash or rebase. The merge commit is 8784bb8b279f3aad8556b29c7da35014d0e703ef. The commit the green check covered is 7ff2e46e71833a87bdee51f966a47b2755364dda. Those ids differ because GitHub added a merge commit.
- Date and time merged: 2026-12-10 17:48:06 -0700
- How this receipt reached the repo: the first draft was on feature/saved-properties and reached main inside pull request #3, still saying not merged. This update is an edit on main after that merge. It is not pushed. There is no follow-up pull request number.

## What this step did not do

- Did not create a new Vercel project or treat a Preview URL as the ship.
- Did not add a second workflow beside .github/workflows/pr-ci.yml.
- Did not rebuild the shortlist, the properties table, or pgvector.
- Did not paste secrets, keys, or passwords.
