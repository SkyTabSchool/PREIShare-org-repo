# Saved Properties pr-ci run log

## What this log proves
This file records the existing PR CI run for the Saved Properties pull request.
It is not a merge record. It is not a Production deploy check.
No second workflow was added. The only workflow that counts is `.github/workflows/pr-ci.yml`.

## Pull request
- Branch: feature/saved-properties
- Base branch: main
- Pull request URL: https://github.com/SkyTabSchool/PREIShare-org-repo/pull/3
- Pull request title: Feature/saved properties - #3
- Body source: docs/saved-properties/pr-description.md (pasted into the pull request; not rewritten here)

## Commit the green run tested
- Commit SHA tested by the green quality run: 870d86f96647587fd255a17011671e36ba0a446f
- Short SHA (first 7 characters): 870d86f
- Commit message: Fix CI failures
- This SHA is the snapshot PR CI actually ran, not only the branch name.

## Workflow
- Workflow file: .github/workflows/pr-ci.yml
- Workflow name on GitHub: PR CI
- Job name: Install Dependancies
- Trigger that started the recorded run: synchronize
- Run URL (the Checks / Actions link for this run): https://github.com/SkyTabSchool/PREIShare-org-repo/actions/runs/48482481619/job/148933224406
- Date and time you observed the result (include timezone): 2026-12-09 22:50 MDT

## Step results on that run
Record what the quality job showed. Use passed or failed. Overall must be passed before this log is done.

| Step | Result | Notes |
| --- | --- | --- |
| install | Passed | |
| typecheck | Passed | |
| build | Passed | |
| lint | Passed | |
| test | Passed | |

- Overall pr-ci result: passed
- First run passed with no earlier failure: no

## If an earlier run failed
If a run failed first, fill every line. Do not hide the failure.

- Failed step name: build
- Error in one sentence (no secrets): Client side component imported server code
- Existing file the log named and that was changed: src/server/saved-properties.ts
- What changed, in one sentence: The server side code was moved to a server function and cannot be reached from a client side process.
- Later run that passed (run URL): https://github.com/SkyTabSchool/PREIShare-org-repo/actions/runs/48482481619
- SHA of that later green run, if different: 870d86f96647587fd255a17011671e36ba0a446f

## Log commit after the green feature run
Pushing this file starts another pr-ci run. Do not pretend this log commit is the feature SHA above.

- Log commit SHA: 0e184069ad38258dffa0528fe2111424ef43c648
- Newest quality run after the log push: https://github.com/SkyTabSchool/PREIShare-org-repo/actions/runs/48485546556/job/148943386870
- Newest quality result: passed

## What this step did not do
- Did not add a second workflow file.
- Did not edit branch protection.
- Did not merge the pull request.
- Did not treat a Vercel Preview URL, localhost, or a 404 as the pr-ci result.
- Did not paste secrets, .env values, or service-role keys.