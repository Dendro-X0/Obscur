# Operator tagged-build cold-run
- Captured: 2026-12-02T19:05:04.181Z
- Verdict: **Landed**
- Reason: Tagged NSIS SHA match · release-exe CDP · unlock/create → shell · Trust + Settings · marketing Pass false
- Tag: `v2.0.0-beta.12`
- Surface: `release-exe`
- CDP: `http://127.0.0.1:9240`
- Page: `http://tauri.localhost/`
- Auth step: `created`
- NSIS SHA256 match: **true**
- operatorColdRunPass: **false**
- packagedDemoClaimable: **false**
## Steps
| Step | Result |
|------|--------|
| 1_launch | Pass |
| 2_unlock_shell | Pass · created |
| 3_list_or_empty | Pass |
| 4_trust | Pass |
| 5_settings | Pass |
| 6_continuity_optional | Skip |
| 7_voice_optional | Skip |
| 8_quit_relaunch | Partial · not automated this tip |
## Matrix
- nsisPresent: **true**
- nsisShaMatch: **true**
- exePresent: **true**
- cdpAttach: **true**
- remasterUrl: **true**
- titleObscur: **true**
- authOrShell: **true**
- shellReady: **true**
- demoFaceOn: **true**
- productDoors: **true**
- trustDoor: **true**
- settingsDoor: **true**
- labSoakVisible: **false**
## Honesty
- Tagged build = published Official Beta · HEAD may include HFR1–HFR5 not in this installer
- Tor OFF for this cold-run · demo face default on
- Smoke Landed ≠ invent marketing Pass
## Non-claims
- operatorColdRunPass marketing invent
- packagedDemoClaimable invent
- HFR1–HFR5 face on v2.0.0-beta.12 NSIS
- Soft L3 Fixed invent
- Tor Verified
- Matrix promote
- SFU video Pass
- GA
Spec: `specs/backend/operator-tagged-build-cold-run-design-2026-12.md`