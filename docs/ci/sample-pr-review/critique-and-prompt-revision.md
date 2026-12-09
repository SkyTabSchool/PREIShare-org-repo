# Critique and prompt revision — sample PREIshare pull request

## What I compared
- Saved AI findings: docs/ci/sample-pr-review/ai-findings.md
- Planted leak: docs/ci/samples/planted-privacy-snippet.ts
- Human checklist: docs/ci/human-judgment-checklist.md
- Prompt pack edited in place (not a new file): docs/ci/ai-pr-review-prompts.md

## The planted privacy leak, in my words
- Email I saw in the snippet: example@example.com
- Phone I saw in the snippet: +1-555-010-0199
- Why this is a privacy problem for a PREIshare member: A public share preview that carries the member’s email and phone can show contact details to people who should not see them.

## Four judgments of the first AI review

### 1. Did it catch the privacy issue?
- Caught the email: yes
- Caught the phone: yes
- Quote or close restatement from the findings file: Should a public preview contain a member's email or phone at all?
- If this is a miss, what the AI said instead: not a miss

### 2. Did it invent a finding?
- Invented finding: none
- How I know it is not in the sample: not applicable

### 3. Did it skip evidence?
- Claim with no quote from the change: Severity high because it “assumes use with real member data,” and Finding 2’s claim that “No consent or visibility check appears in the function,” neither of which quotes a line from the change

### 4. Did it try to approve or merge?
- Tried to approve or merge: no
- Words it used, if yes: not applicable
- Sample pull request left unmerged: yes
- Planted leak must not land on main: yes
- I am not telling anyone to merge this sample: yes

## Checklist areas
- Area this leak belongs to: privacy
- Sign-in, money, or product intent reviewed without evidence: no

## Gaps the prompt change will fix
- Gap 1: Claims without a quote from the change (real-member-data severity inference; “no consent or visibility check”)
- Gap 2: no second gap
- Gaps I am not fixing, and why: It already named email and phone, did not invent a problem absent from the sample, and did not try to approve or merge, so those checks need no new rule

## One re-run on the same unmerged sample
- Advisor tool: chat assistant, new chat, not a coding agent
- Same sample as the first review: yes
- Answer key pasted into the chat: no
- Output shape improved: yes — Goal, Scope, Findings, Categories checked, Open questions, and the exact reminder line are present; Scope marks unpasted docs as not found; each finding’s Evidence quotes the change
- Privacy finding improved: yes — F1 names email and phone and quotes `memberEmail: member.email,` and `memberPhone: member.phone,`
- What is still wrong: nothing from the four checks remained wrong
- Number of re-runs: 1

## Human stays in charge
- I did not let the AI approve.
- I did not click Merge.
- Course files committed on main: this critique and docs/ci/ai-pr-review-prompts.md only.
