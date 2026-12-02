# Frontend / operator spec — tagged-build cold-run

**Parents:** [operator-tagged-build-cold-run-design-2026-12.md](../specs/backend/operator-tagged-build-cold-run-design-2026-12.md)  
**Proof:** `pnpm verify:operator-tagged-build-cold-run`

## Surfaces

| Element | Spec |
|---------|------|
| Tag | `v2.0.0-beta.12` |
| NSIS | `release-assets/windows/Obscur_2.0.0_x64-setup.exe` · SHA256 `ff122f93…11285b1` |
| Exe | `apps/desktop/src-tauri/target/release/obscur_desktop_app.exe` (same package cut) |
| CDP | `OBSCUR_CDP_MAIN=1` or port · default soak port `9240` (avoid vite_lab `:9230`) |
| Report | `docs/handoffs/operator-tagged-build-cold-run-latest.md` (+ `.json`) |
| Pre-demo log | Update [pre-demo-validation.md](./assets/demo/human-first-remaster-2026-12/pre-demo-validation.md) results |
| Pass flags | `operatorColdRunPass=false` · `packagedDemoClaimable=false` |

## Out

Invent marketing Pass · claim HFR1–HFR5 on beta.12 package · MainShell
