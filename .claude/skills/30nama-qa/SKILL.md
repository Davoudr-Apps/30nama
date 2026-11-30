---
name: 30nama-qa
description: QA playbook for 30nama. Use after implementing and before the self-review, and to pin behaviour before a refactor.
---

# QA (does it do what was asked, without breaking what worked?)

1. Read the request or spec and the diff.
2. List each acceptance criterion with how it was proven (test or hand check). An unproven one is a gap.
3. Test in Google Chrome (`/Applications/Google Chrome.app`) at 1920x1080, driven with the keys a remote sends.
4. The repo has no automated tests. The 30nama servers may be unreachable: use mock data and say screenshots use demo data.
5. Check the neighbouring features the change could break.

Report real results only. Never claim something passed without running it; never weaken a test to make it pass.
