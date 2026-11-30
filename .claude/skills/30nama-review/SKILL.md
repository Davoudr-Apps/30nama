---
name: 30nama-review
description: Self-review gate for 30nama. Use on the finished diff before pushing to main.
---

# Review (the last check before pushing)

Review `git diff origin/main` as if someone else wrote it. In this order:

1. Correctness, including error and empty cases.
2. The non-negotiables in `CLAUDE.md` and user data safety.
3. Security (`30nama-security`) when input, storage, permissions or secrets are touched.
4. Scope: only what was asked.
5. Duplication and needless complexity.

Verdict: APPROVE or REQUEST_CHANGES with `file:line`, problem and fix. Push only on APPROVE. Any later change needs a new look. Check the commit author and that the message has no AI attribution. Tell Davoud the verdict in a line; this repo has no pull requests to comment on.
