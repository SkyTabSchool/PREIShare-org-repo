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

- Pull request: #3, https://github.com/SkyTabSchool/PREIShare-org-repo/pull/3. GitHub title: Feature/saved properties. State when this receipt was written: open.
- Head branch: feature/saved-properties
- Base branch: main
- Result on the latest commit before I clicked Merge: green. I did not click Merge. The latest commit is still the head of the open pull request.
- Run id or run URL from GitHub, compared with docs/saved-properties/pr-ci-run-log.md: https://github.com/SkyTabSchool/PREIShare-org-repo/actions/runs/48660978513/job/149561491514 (run 48660978513). Check name on that run: `Install Dependancies`. Conclusion: success. Completed 2026-12-10 15:19 MST. The run log does not name this run. It records earlier green runs https://github.com/SkyTabSchool/PREIShare-org-repo/actions/runs/48482481619/job/148933224406 (SHA 870d86f96647587fd255a17011671e36ba0a446f) and https://github.com/SkyTabSchool/PREIShare-org-repo/actions/runs/48485546556/job/148943386870 (SHA 0e184069ad38258dffa0528fe2111424ef43c648). Those older SHAs are not the latest commit.
- Commit id that the green check covered: 5cf14f117989486692bd0e1160f5d3d6dda2bb59
- I merged while pr-ci was red or not run: no

## Gate 2 — human review

- Was docs/saved-properties/human-review-record.md complete before merge: yes. The record is filled. Its gate result is not a pass.
- Human reviewer name, a person and not an AI tool: Kory Anderson
- Review date: 2026-12-10
- Open blockers at merge time: product intent is fail (search save failed in the rehearsal, `/saved` shows "Saved property" instead of the listing title, and `/saved` has no remove control). Sign-in is needs-info. Privacy is needs-info, and no second person checked it. The record says ready for the later merge step: no.

## Merge decision

- Both gates passed: no. Gate 1 is green on 5cf14f117989486692bd0e1160f5d3d6dda2bb59. Gate 2 is not passed.
- I clicked Merge: no
- If I did not merge, the gate that failed and why I stopped: Gate 2. docs/saved-properties/human-review-record.md marks product intent fail and sign-in and privacy needs-info. That file says a green pr-ci check is not permission to merge, and that fail blocks merge. docs/saved-properties/pr-description.md still says not merged. I stopped.
- Merge method GitHub showed: not merged
- Merge commit id GitHub showed after merge: not merged
- If squash or rebase created a different id than the commit pr-ci checked, both ids: not merged. The commit the green check covered remains 5cf14f117989486692bd0e1160f5d3d6dda2bb59.
- Date and time merged: not merged
- How this receipt reached the repo: not pushed to main. This file is on feature/saved-properties for the still-open pull request #3. There is no follow-up pull request number.

## What this step did not do

- Did not create a new Vercel project or treat a Preview URL as the ship.
- Did not add a second workflow beside .github/workflows/pr-ci.yml.
- Did not rebuild the shortlist, the properties table, or pgvector.
- Did not paste secrets, keys, or passwords.
