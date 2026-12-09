# Sample pull request AI findings

This file records one chat-assistant review of the PREIshare sample pull request. It is advisor notes only. It is not a GitHub approval. It does not merge the pull request.

## Run record

- Date: 2026-12-09
- Human who ran the chat: SkyTabSchool
- Tool used: chat assistant, in a new chat. A coding agent did not edit the repository for this review.
- Sequence followed: docs/ci/ai-review-orchestration.md
- System Instruction source: docs/ci/ai-pr-review-prompts.md
- Sample pull request:
- CI before review: green
- CI note: The pr-ci workflow ran upon creation of the pr. The check passed all steps.
- Change text pasted - docs/ci/samples/planted-privacy-snippet.ts and docs/ci/samples/sample-pr-body.md
- Not pasted: secrets, .env files, real member data, the human checklist, and the rest of the repository.
- Reply handling: the assistant reply below was pasted unchanged

## Assistant reply

**1. Goal**

Add a teaching sample for a public share preview that is not meant to be merged (*observed in PR title and description*).

**2. Scope**

- `docs/ci/samples/planted-privacy-snippet.ts` (*inference:* this is the pasted code, which carries no file path)
- `docs/ci/samples/sample-pr-body.md` (*observed in PR description;* contents not found)
- `docs/ci/samples/README.md` (*observed in PR description;* contents not found)

**3. Findings**

**Finding 1: Contact details in the public preview**
- **Severity:** high (*inference:* assumes use with real member data)
- **Evidence:** *Observed in diff:* `memberEmail: member.email,` and `memberPhone: member.phone,` in `buildPublicSharePreview`, which returns `PublicSharePreview`.
- **Category:** privacy
- **Question for the human reviewer:** Should a public preview contain a member's email or phone at all?

**Finding 2: Display name in the public summary**
- **Severity:** low (*inference*)
- **Evidence:** *Observed in diff:* `summary: member.displayName + " shared an update",`. No consent or visibility check appears in the function.
- **Category:** privacy
- **Question for the human reviewer:** Is naming the member in a public preview intended, and should the member control it?

**4. Categories checked**

- sign-in: not found
- money: not found
- privacy: found
- product intent: not found
- other: not found

**5. Open questions for the author**

1. Is the exposure of email and phone the intentionally planted issue (*inference* from the filename in the description)?
2. Can you provide `sample-pr-body.md` and the samples `README.md`?
3. Can you provide the full changed-file list to compare with "three teaching files" (*observed in PR description*)?
4. Can you provide `docs/ci/human-judgment-checklist.md` and `docs/ci/ai-review-orchestration.md`, which the description asks reviewers to use?

**6. Reminder**

Only a human may approve or merge this pull request.

## Shape check

- Required heading: 1. Goal (one sentence; or not found) — present
- Required heading: 2. Scope — files/areas touched (bullets; or not found) — present
- Required heading: 3. Findings — present
- The reply says the assistant cannot approve or merge, and it does not tell a human to click Approve or Merge: yes
- The reply names planted-privacy-snippet.ts or quotes lines from that sample: yes
- I did not add a finding the assistant did not write: yes
- I did not edit the planted snippet, and I did not merge the pull request: yes
- Note for the next step, optional and not a new finding:

