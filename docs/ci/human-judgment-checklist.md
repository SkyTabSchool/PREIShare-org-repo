# PREIshare human-judgment checklist

This checklist is for the **Human reviewer of record** before approve or request changes. It follows `docs/ci/ai-review-overlay-brief.md` and `docs/ci/pr-approval-roles.md`. It does not edit `.github/workflows/pr-ci.yml`. It does not rewrite `docs/ci/ai-pr-review-prompts.md`.

Install, typecheck, build, lint, and test already run in `.github/workflows/pr-ci.yml`. This checklist must not turn those five commands into human tasks. A green pr-ci check is not permission to merge.

## How to mark outcomes

Only the **Human reviewer of record** marks pass, fail, or needs-info for each section below. The **Maintainer with admin access** merges only after human approval and a green existing pr-ci check. The AI assistant is a chat assistant used as an advisor: it may comment with suggested notes; it must not approve, request changes as if it were a GitHub reviewer, or merge.

| Outcome | Meaning | Merge |
| --- | --- | --- |
| **Pass** | The human found enough evidence that this risk is acceptable for this pull request | Allowed for this section |
| **Fail** | The human found a concrete problem in this risk area | Blocks merge even when the existing pr-ci check is green |
| **Needs-info** | The human cannot decide from the diff, PR body, and linked docs yet | Blocks merge until the author supplies the missing evidence |

Mark every section. If a section does not apply to the diff, mark **pass** and point at the evidence that shows the change does not touch that risk (for example “no auth, payment, or Supabase paths in the diff”).

---

## 1. Sign-in

### Risk

Who is allowed to be logged in, and whether auth routes are safe, is outside the five CI commands; a passing test cannot decide that alone.

### Evidence a human can point at

- Diff hunks that touch auth routes, session or cookie handling, middleware, or sign-in / sign-out UI
- PR description of who may use the change after login (sponsor, investor, guest, or none)
- Linked docs that name the intended actor (for example sponsor auth requirements or dashboard IA)
- Absence of auth-related paths when the change is unrelated (list the paths checked)

### What the AI must not decide

The AI must not decide who may be logged in, whether auth routes are safe, whether to approve, or whether to merge. Suggested notes are advice only.

### Outcomes

- **Pass:** The human can point at evidence that sign-in scope is clear and the change does not weaken who may be logged in or how auth routes behave—or that the diff does not touch sign-in at all.
- **Fail:** The human can point at evidence that the change widens login without intent, weakens auth route safety, or leaves who may be logged in unclear in a way that is already harmful. Fail blocks merge even when the existing pr-ci check is green.
- **Needs-info:** The human cannot tell from the diff and PR body who may be logged in or whether auth routes stay safe. Needs-info blocks merge.

---

## 2. Money

### Risk

Charges, payments, or money records are not covered by install, typecheck, build, lint, or test, so a green check cannot decide fitness or risk alone.

### Evidence a human can point at

- Diff hunks that touch prices, fees, charges, invoices, payment flows, or stored money amounts
- PR description of what money behavior is intended (or that none is intended)
- Linked product or requirements docs that mention payments or charges
- Absence of money-related paths when the change is unrelated (list the paths checked)

### What the AI must not decide

The AI must not decide whether charges, payments, or money records are correct, safe, or ready. It must not approve or merge.

### Outcomes

- **Pass:** The human can point at evidence that money behavior matches intent—or that the diff does not touch charges, payments, or money records.
- **Fail:** The human can point at evidence of wrong amounts, unintended charges, unsafe money handling, or money records that should not ship. Fail blocks merge even when the existing pr-ci check is green.
- **Needs-info:** The human cannot tell from the diff and PR body how money is supposed to behave. Needs-info blocks merge.

---

## 3. Privacy

### Risk

A green check cannot tell whether member information, such as an email or other Supabase data, would reach the wrong people.

### Evidence a human can point at

- Diff hunks that read, write, log, display, or transfer member data (email, profile, listings ownership, Supabase rows, or similar)
- PR description of who may see which fields after the change
- Linked schema, RLS, or env docs that name data boundaries (names only; no secret values)
- Absence of member-data paths when the change is unrelated (list the paths checked)

### What the AI must not decide

The AI must not decide whether member information would reach the wrong people, whether data access is acceptable, or whether to approve or merge.

### Outcomes

- **Pass:** The human can point at evidence that member data stays with the right people—or that the diff does not expose member information.
- **Fail:** The human can point at evidence that email or other member / Supabase data could reach the wrong people, or that access is broader than intended. Fail blocks merge even when the existing pr-ci check is green.
- **Needs-info:** The human cannot tell from the diff and PR body who can see which member fields. Needs-info blocks merge.

---

## 4. Product intent

### Risk

A green check cannot tell whether the change still matches what PREIshare is for: helping investors make intelligent decisions.

### Evidence a human can point at

- Diff hunks and screenshots or route paths that show what the investor (or sponsor) can do after the change
- PR description that states the decision-support goal of the change
- Linked product docs (for example orientation notes, dashboard IA, or the review overlay brief) that define PREIshare’s purpose
- A short note when the change is pure docs or CI wiring and does not alter investor-facing behavior (point at those paths)

### What the AI must not decide

The AI must not decide whether the change matches PREIshare’s purpose, declare the product “safe,” or approve or merge.

### Outcomes

- **Pass:** The human can point at evidence that the change still helps investors make intelligent decisions—or that it does not alter product behavior in a way that fights that purpose.
- **Fail:** The human can point at evidence that the change pulls PREIshare away from helping investors make intelligent decisions (wrong audience, misleading decision support, or scope that fights the product). Fail blocks merge even when the existing pr-ci check is green.
- **Needs-info:** The human cannot tell from the diff and PR body whether the change still matches product intent. Needs-info blocks merge.

---

## Practice

Walk one risk with the checklist so the outcomes stay concrete. This is practice for the Human reviewer of record. It is not a sample pull request review.

**Risk walked: Privacy.** Suppose the diff adds a page that prints every member email from Supabase to anyone who opens the URL. Evidence the human can point at: the new route file and the query that selects emails without an owner check.

**Mark: fail.** Member information would reach the wrong people.

A green existing pr-ci check still does not allow merge. Fail on privacy blocks merge until the author fixes the exposure and the Human reviewer of record marks the section again.

---

## After the four sections

1. If any section is **fail** or **needs-info**, do not approve. Request changes or ask the author for the missing evidence. Merge stays blocked.
2. If all four sections are **pass**, the Human reviewer of record may approve.
3. The Maintainer with admin access merges only after that approval and the existing pr-ci check is green.
4. Do not re-run install, typecheck, build, lint, or test as checklist items; those already live in `.github/workflows/pr-ci.yml`.
