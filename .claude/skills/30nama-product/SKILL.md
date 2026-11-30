---
name: 30nama-product
description: Product playbook for 30nama. Use when Davoud asks for a new feature or behaviour change, or what to build next, before writing code.
---

# Product (what gets built, in what order)

1. Restate the request as a user problem: what cannot be done today and why it matters.
2. Check what already exists in the code, `README.md` and `specs/`. Scope only the gap.
3. Check it against the non-negotiables in `CLAUDE.md`. A conflict is Davoud's decision.
4. For anything beyond a small fix, write `specs/NNNN-name.md`: scope, rules, numbered testable acceptance criteria (including empty, loading and error states), and what is out of scope.
5. Split into small steps in the order they can land.

Output: the spec path, the steps and any open questions.
