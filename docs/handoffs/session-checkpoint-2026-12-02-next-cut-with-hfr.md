# Session checkpoint — next cut with HFR → v2.0.0-beta.13 (2026-12-02)

**Status:** **Published (Win NSIS)** · named ask `next cut with HFR`  
**Parents:** [v2.0.0-beta.13-cut-plan.md](../releases/v2.0.0-beta.13-cut-plan.md) · [HFR5](./session-checkpoint-2026-12-02-human-first-remaster-hfr5.md)  
**Captured (UTC):** 2026-12-02T19:44:00Z  
**GitHub:** https://github.com/Dendro-X0/Obscur/releases/tag/v2.0.0-beta.13  
**Commit / tag:** `52e9d0ec` · `v2.0.0-beta.13`

## What landed

| Slice | Result |
|-------|--------|
| HFR1–HFR5 L1 | Green pre-package |
| `pnpm desktop:package` | Win NSIS rebuilt · updater `.sig` skipped (same as prior) |
| Installer | `release-assets/windows/Obscur_2.0.0_x64-setup.exe` · 12843021 B |
| SHA256 | `5fa93d9aa9aba01225cd05034076d740c9aace046ba1d8606d22e1f4fcb3fd7f` |
| `version.json` | `releaseTag` → `2.0.0-beta.13` |
| GitHub prerelease | Asset uploaded · digest matches SHA |
| Release notes / cut plan | [v2.0.0-beta.13-release.md](../releases/v2.0.0-beta.13-release.md) |

## Proof

- `pnpm verify:human-first-remaster-hfr1` · `hfr5` · `verify:operator-tagged-build-cold-run`
- Package log: Built application + makensis Finished 1 bundle

## Honesty

- HFR face **is** in this installer (unlike beta.12)  
- `operatorColdRunPass=false` · Tor / Matrix / SFU Pass **not** claimed  
- Tor-gateway was stopped briefly to clear Cargo lock during package  

## NEXT

ask maintainer: friends/tech demo on **beta.13** · or `soak:operator-tagged-build-cold-run` against new exe · or **stop**

## Non-claims

≠ invent Tor Verified · Matrix promote · SFU video · GA · invent operatorColdRunPass  
