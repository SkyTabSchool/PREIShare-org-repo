# PREIshare review overlay brief

## Words we will use

- **Pull request:** A pull request is a proposal to change the shared project, not the change itself until a person accepts it.
- **CI check:** A CI check is the automatic run of install, typecheck, build, lint, and test; a green check means those commands passed.
- **Merge:** A merge is when a person accepts the proposal so it becomes part of the main shared copy.
- **Review comment:** A review comment is a note on the proposal; it is not an approval and not a merge.

## What topic 1 already finished

These pieces are done and working.

- Existing workflow (do not create another): `.github/workflows/pr-ci.yml`
- What that check already runs: `npm ci`, then `npm run typecheck`, `npm run build`, `npm run lint`, and `npm run test` (GitHub check name: `Install Dependancies`)
- Branch-protection notes already written: `docs/ci/branch-protection-checklist.md`
- Prompt pack already drafted (refine this file later; do not invent a new name): `docs/ci/ai-pr-review-prompts.md`
- Verification log already written: `docs/ci/e2e-verification-log.md`
- Stakeholder handoff already written: `docs/ci/stakeholder-handoff.md`
- Hosting: keep the existing Production URL from `docs/setup/vercel-hobby-setup.md` (`https://prei-share-org-repo-tau.vercel.app/`). Do not create a new hosting project.

## What this topic adds

Name only these. Later steps will write them. This brief only names them.

1. Who may approve a pull request, and who may merge it
2. A constrained system instruction with a required output shape, edited later inside `docs/ci/ai-pr-review-prompts.md`
3. A human-judgment checklist
4. A practice review on a sample pull request
5. An honest record of which branch-protection rules the GitHub plan actually saved

## What this topic will not rebuild

- No second workflow file
- No second CI design and no second dashboard inventory
- No second prompt-pack filename
- No new hosting project
- No claim that a green CI check is permission to merge

## Risks a green check cannot decide

- **Sign-in:** Who is allowed to be logged in, and whether auth routes are safe, is outside the five CI commands; a passing test cannot decide that alone.
- **Money:** Charges, payments, or money records are not covered by install, typecheck, build, lint, or test, so a green check cannot decide fitness or risk alone.
- **Privacy:** A green check cannot tell whether member information, such as an email or other Supabase data, would reach the wrong people.
- **Product intent:** A green check cannot tell whether the change still matches what PREIshare is for: helping investors make intelligent decisions.

## Who is allowed to decide

- The AI may suggest findings in a review comment.
- The AI may not approve a pull request.
- The AI may not merge a pull request.
- A person approves. A person merges.

## How we will direct the agent

We plan the review overlay against this brief, draft only the named additions, then critique the draft against the locked filenames and non-rebuild rules. From this step we keep only `docs/ci/ai-review-overlay-brief.md`. We do not invent a second workflow or a second prompt-pack file.
