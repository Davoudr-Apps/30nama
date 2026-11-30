# CLAUDE.md - agent instructions for 30nama

The single source of agent guidance for this repo. The playbook for each role is in `.claude/skills/30nama-*/SKILL.md`.

## What this is

**30nama** - LG webOS TV app for the 30nama streaming service, Persian first (RTL). Runs on Davoud's LG OLED B5, sideloaded in Developer Mode.

Repo: `https://github.com/Davoudr-Apps/30nama`, public (fork of mamali6/30nama-webos; the credit stays in the README). Default branch `main`.

## Where everything is

- `webos-app/` - the app: `appinfo.json`, `index.html`, `css/`, `fonts/`
- `webos-app/js/` - `api.js`, `screens.js`, `player.js`, `subs.js`, `nav.js`, `ui.js`, `tmdb.js`, `i18n.js`, `cw.js`, `splash.js`
- `FEATURES.md` - features and release notes; `screenshots/`
- `dist/` - the latest `.ipk` only

## Commands

```bash
./build.sh   # ares-package -> dist/com.nama30.webos_<version>_all.ipk
```

## Non-negotiables

- The Android TV version was removed on purpose. Never add it back.
- `webos-app/js/tmdb-token.js` is git-ignored; only `tmdb-token.example.js` is committed.
- Watchlist/Liked cannot sync with the website: the app's API has no endpoint for it.
- Update `FEATURES.md` when features change.
- No secrets in git, ever. Scan the diff and history before every push; if you find one, stop and report it.

## Working method

1. A new feature or behaviour change starts as a short spec `specs/NNNN-name.md` with numbered, testable acceptance criteria. Small fixes need none.
2. Small steps, one concern per commit. Never mix a refactor with a behaviour change.
3. Verify against the criteria, review your own diff (`30nama-review`), then push.
4. Design changes (icons, launch screens, themes, chart styles): show preview options first; build only after Davoud picks.
5. Do only what was asked. Anything else you notice is one optional line in your report.

Skills: `30nama-product`, `30nama-architect`, `30nama-frontend`, `30nama-qa`, `30nama-review`, `30nama-security`, `30nama-release`.

## Git rules

- Pull `main` (fast-forward) before starting. Never force-push or overwrite Davoud's changes.
- Push finished, tested, self-reviewed work straight to `main`. No pull requests, no leftover branches.
- Author and committer are `Davoud <davoud.rk@gmail.com>`. No AI author or co-author and no "Generated with" lines in commits or tags.

## When to ask Davoud

Only for decisions that are his: design picks, product behaviour not covered by the request, anything public or outward-facing beyond a push to `main` (releases, new repos), and anything that deletes or migrates user data. Ask short: the question, 2-4 options, your recommendation.

## Staying inside this project

Work only in this repo. Do not touch other projects' folders. Stop only processes you started. Keep temp files out of the repo and remove them when done. This folder's path contains spaces: quote it.
