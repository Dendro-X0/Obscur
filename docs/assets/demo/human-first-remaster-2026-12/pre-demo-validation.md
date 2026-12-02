# Pre-demo validation — human-first remaster (HFR5)

**Purpose:** Agent L1 + operator tagged-build cold-run **before** friends/tech demo.  
**Parents:** [README.md](./README.md) · [human-first-remaster-hfr5-design-2026-12.md](../../../specs/backend/human-first-remaster-hfr5-design-2026-12.md) · [operator-tagged-build-cold-run-design-2026-12.md](../../../specs/backend/operator-tagged-build-cold-run-design-2026-12.md)  
**Surface:** Remaster · demo face ON · Tor OFF · prefer tagged release exe  
**L1:** `pnpm verify:human-first-remaster-hfr5` · soak `pnpm soak:operator-tagged-build-cold-run` · **≠ Pass invent**

```text
HANDOFF ATOMIC STEP: operator tagged-build cold-run · v2.0.0-beta.12 (Landed smoke)
PAUSED / CANCELLED: invent operatorColdRunPass · invent GA · Soft L3 / Tor / Matrix / SFU Pass ·
  claim HFR1–HFR5 face on beta.12 NSIS
PROOF BEFORE RECORD: Agent L1 green · operator §1–5 smoke · no P0 hitch on camera path
```

## 0. Claim bounds

| Say | Do not say / do not demo |
|-----|--------------------------|
| Native desktop · private-trust · everyday doors | Tor Verified · Soft L3 Fixed · Matrix promote |
| Demo face · lab tools hidden | Cue-mine / soak panels as product |
| 1:1 audio optional | SFU video / conference Pass |
| Official Beta for feedback | Fully featured GA · HFR polish inside beta.12 installer |

## 1. Agent preflight

| # | Check | Command | Result |
|---|-------|---------|--------|
| A | HFR5 L1 | `pnpm verify:human-first-remaster-hfr5` | **Pass 2026-12-02** |
| B | HFR4 retained | `pnpm verify:human-first-remaster-hfr4` | **Pass 2026-12-02** |
| C | Demo kit shelf present | `docs/assets/demo/human-first-remaster-2026-12/` | **Pass** |
| D | Tag / SHA recorded | `v2.0.0-beta.12` · NSIS `ff122f93…11285b1` | **Pass** |
| E | Tor preference | Tor **OFF** for takes | **Pass** (soak env) |
| F | Cold-run tip L1 | `pnpm verify:operator-tagged-build-cold-run` | **Pass 2026-12-02** |

**Tag:** `v2.0.0-beta.12`  
**NSIS:** `release-assets/windows/Obscur_2.0.0_x64-setup.exe` · SHA256 `ff122f936f257acc7d531ae585db70040e19ac26d67fd33f20cd5abda11285b1`  
**HEAD at tip (may be ahead of tag):** `150f5700` + HFR1–HFR5 — **not** inside beta.12 installer  
**Soak report:** [operator-tagged-build-cold-run-latest.md](../../../handoffs/operator-tagged-build-cold-run-latest.md)

## 2. Operator cold run (Tor OFF)

| # | Step | Result | Notes |
|---|------|--------|-------|
| 1 | Launch tagged exe or remaster · no crash | **Pass** | release-exe CDP `:9240` |
| 2 | Unlock → human shell · no soak flood | **Pass** | authStep=`created` · labSoakVisible=false |
| 3 | Empty / list thread human | **Pass** | |
| 4 | Trust door human | **Pass** | |
| 5 | Settings glance · soak hidden | **Pass** | |
| 6 | Optional Continuity honesty | Skip | |
| 7 | Optional 1:1 voice · no video claim | Skip | |
| 8 | Quit + relaunch unlock | Partial | not automated this tip |

## 3. Hitch classes

| Class | Action |
|-------|--------|
| P0 camera-blocker | Stop — fix before any take |
| P1 segment-cut | Skip optional · keep VO honest |
| P2 polish | Note · may still demo for feedback |

## 4. Outcome

| Field | Value |
|-------|--------|
| **Validation verdict** | **Landed (smoke)** · marketing Pass false |
| **OK to demo / record** | ☑ Yes — on **v2.0.0-beta.12** surface · say Official Beta · do not claim HFR polish in this installer |
| **Blockers** | none for §1–5 |
| **Segments skipped** | Soft L3 · Tor · Matrix · SFU video · Continuity optional · voice · quit+relaunch |
| **Maintainer sign-off** | agent soak Landed · eyes still welcome |
| **Date (UTC)** | 2026-12-02T19:05:04Z |
| **operatorColdRunPass** | **false** |
| **packagedDemoClaimable** | **false** |

_Smoke Landed ≠ invent Pass · next cut may ship HFR1–HFR5 face_
