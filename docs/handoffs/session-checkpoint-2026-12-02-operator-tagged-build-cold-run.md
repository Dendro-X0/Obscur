# Session checkpoint — operator tagged-build cold-run (2026-12-02)

**Status:** **Landed (L1 + release-exe smoke)** · named ask `operator tagged-build cold-run`  
**Parents:** [operator-tagged-build-cold-run-design-2026-12.md](../../specs/backend/operator-tagged-build-cold-run-design-2026-12.md) · [HFR5](./session-checkpoint-2026-12-02-human-first-remaster-hfr5.md)  
**Captured (UTC):** 2026-12-02T19:06:00Z

## What landed

| Slice | Result |
|-------|--------|
| Agent HFR5 / HFR4 L1 | Green |
| NSIS ↔ beta.12 SHA | Match `ff122f93…11285b1` |
| Release-exe CDP cold-run | Launch · create → shell · Trust · Settings · soak hidden |
| Soak script | `scripts/operator-tagged-build-cold-run.mjs` · WEBVIEW2 CDP args |
| Pre-demo log | Updated §1–5 Pass · marketing Pass false |
| Report | [operator-tagged-build-cold-run-latest.md](./operator-tagged-build-cold-run-latest.md) |

## Proof

- `pnpm verify:human-first-remaster-hfr5` · `pnpm verify:human-first-remaster-hfr4`
- `pnpm verify:operator-tagged-build-cold-run`
- `pnpm soak:operator-tagged-build-cold-run` → verdict **Landed** · `operatorColdRunPass=false`

## Honesty

- Tag **v2.0.0-beta.12** Official Beta surface  
- HEAD may include **HFR1–HFR5** not packaged in this installer  
- Quit+relaunch Partial · Continuity/voice skipped  

## NEXT

ask maintainer: **stop** · friends/tech demo on beta.12 · or next cut with HFR · or other NAMED-ASK

## Non-claims

≠ invent operatorColdRunPass / packagedDemo Pass · ≠ HFR face on beta.12 NSIS · ≠ Soft L3 / Tor / Matrix / SFU / GA
