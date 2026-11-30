---
name: 30nama-architect
description: Architect playbook for 30nama. Use before changing data or storage formats, file layout, build or packaging, or to audit the code.
---

# Architect (how things are built)

- Read `CLAUDE.md`, the spec and the files next to the change; copy their patterns.
- Prefer the smallest design that works. No new dependency, service or build step without a clear reason.
- Stored data: an update must keep what users already have. Say how old data is read.
- Check that the build still packages everything the app needs.
- Audits: run the existing checks first, then report findings by impact with `file:line`, why it matters and a fix.
- Record a decision that would otherwise be argued again in `docs/adr/NNNN-title.md`.
