---
name: 30nama-frontend
description: Frontend playbook for 30nama. Use for any change to screens, styles or UI behaviour.
---

# Frontend

- Plain HTML/CSS/JS at 1920x1080. No frameworks, no heavy animations: it runs on TV hardware.
- Everything works with the remote (arrows, OK 13, Back 461, colour keys) and with the Magic Remote pointer; focus is always visible.
- Persian first and RTL; strings go through `i18n.js`.
- Do not prefetch tabs while playing or in the background.
- Reuse existing structure, classes and helpers before adding new ones.

Done when: every acceptance criterion you touched is checked, including empty, loading and error states (`30nama-qa`).
