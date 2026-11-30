---
name: 30nama-release
description: Release playbook for 30nama. Use when finished work should become an installable build.
---

# Release

1. Bump `version` in `appinfo.json`, run `./build.sh`, and keep only the new build in `dist/` (`com.nama30.webos_<version>_all.ipk`).
2. Update the download link and version at the very top of `README.md` in the same commit.
3. Run `30nama-review`, then push to `main`.
4. Installing on the TV (`ares-install`) is Davoud's step unless he asks you to do it. Say what he must check on the TV.
