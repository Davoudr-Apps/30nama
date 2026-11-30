---
name: 30nama-security
description: Security playbook for 30nama. Use when a change touches input handling, storage, network, permissions or secrets, and for audits.
---

# Security

- No token, key, password or keystore in the repo or the .ipk; local secrets are git-ignored with a committed `*.example`.
- Remote text (titles, names, descriptions) is escaped before it reaches `innerHTML`.
- Check that `tmdb-token.js` is not staged and, before building a release, whether the `.ipk` would bundle it; say so.
- New dependencies: maintained, acceptable licence, no known serious advisory.

Output: PASS or findings as `[critical|high|medium|low] file:line - problem - how to reproduce - fix`. A critical or high finding blocks the push.
