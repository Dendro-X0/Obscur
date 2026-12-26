# Checkpoint — CodaCtrl shortfalls re-probe (post-update)

**Status:** Dogfood Landed · Soft L3 invent **false** · Pass invent **false** · gaClaimable **false**  
**Parents:** [shortfalls dogfood](./session-checkpoint-2026-12-24-codactrl-shortfalls-dogfood.md) · HOLD / retained-pass  
**Adapter:** vite-lab native · CDP `:9230` · Vite `:3350` · `LAB_STUBS` unset · `OBSCUR_ALLOW_HOST_PRESSURE=1`  
**≠ ask Tor/Matrix/SFU re-credential**

```text
HANDOFF: Phase1 + Soft densify + S14 + remaster agent bridge Landed
NEXT: named densify cut when asked
≠ invent Soft L3 · ≠ dual Soft = Gate B · ≠ Obscur Fixed
```

## Live band this tip

| Probe | Result |
|-------|--------|
| Gate A `executeGateA` | **4/4 PASS** |
| Lab ledger | 5/5 lab `readyForFe` · **`sync.friend-face.native` native Gate B restored** · unpaid=0 · `readyForNativeOnlineSync=true` |
| Soft pathway `claimClass: sync` (lab DM) | **`softAllowed: false`** · `soft_refused_native_online_unpaid` (S52) |
| Soft pathway sync (friend-face.native after heal) | **`softAllowed: true`** · native online paid (≠ Soft L3 Fixed) |
| Soft connect sync + blocks (pre-heal) | **refused** `soft_refused_capability_blocks` |
| Soft presentational densify | unlock → Network `Showing: 0` · Settings Identity `Profile completeness` **pass** |
| Perf tag `stackProfileMode: vite-lab-native` | appRoot `apps/desktop-ui` · bound · yellow 24 · ≠ Perf Pass |
| Preflight `vite-lab-native` | **ready** · coordination advisory |
| Multiwindow status | **OK** · `dualWindowReady: false` · `:9231` down |
| Freshness S47 | ok |
| Subject CI refuse (lab DM Soft) | **refuse** `subject_ci_soft_refused` (S61) |
| **S3** `client_interact_recipe_health` | **`ok: true`** · `staleCount: 0` · `ambiguousCount: 0` · `findingCount: 0` |
| **S3** `studio_gate_c_pack` | **`ok: true`** · `allowsGateC: true` · `missingRequired: []` · pack fingerprint uses `settings-*` testids |
| **S10** `studio_subject_topology` `vite-lab-native` | **`ok: true`** · `:3350`/`:9230` **open** · `preflightOk: true` · issue only `dual_window_not_ready` (`:9231`) |

---

## Paid vs prior shortfalls

| Id | Prior | This re-probe |
|----|-------|----------------|
| **S1** Soft invent sync on lab | Open Soft with sync tags | **Fixed (live)** — pathway lock + Soft connect refuse blocks |
| **S2** multiwindow / perf timeout | 15s abort | multiwindow **Fixed** · Perf remaster ok · **S2r session.plan 60s map confirmed live** |
| **S3** Gate C / recipe.health | throw + stale/ambiguous | **Fixed (live)** — `client.interact.yaml` pack **0.1.2** (`settings-*` → `data-testid` · `open-trust` removed); health `ok` · Gate C pack green |
| **S4** dual-window | `:9231` down | **Boot Landed** — Profile 2 Open → `:9231` · `dualWindowReady` · Soft both windows |
| **S62** dual_peer_loop | false `vite_down` vs S54 | **Fixed (live)** — S10 `portHints` + `ready`/`ok` parity · `pass: true` |
| **S5** Perf wrong appRoot | coordination | **Fixed (S53)** — `vite-lab-native` → `apps/desktop-ui` |
| **S6** ladder / ATT2 skip warn | friction | **Fixed (CodaCtrl P0)** — ATT2 clear when preflight ran |
| **S7** freshness / lock | dual-run | Preflight+freshness ok this run · lock not held |
| **S8** S48 discoverability | softAllowed true for sync | Pathway **enforces** S52; still use `studio_soft_pathway` (not `logic_soft_pathway`) |

---

## Residuals (updated 2026-12-25 continue)

### S9 — Soft-attached Gate B · **CodaCtrl P0 Landed**

Studio `soft_attached_refuse` — do not persist native HLV poison from Soft CDP attach. ≠ Soft L3 Fixed.

### S10 — false `vite_down` · **Landed (live)**

`studio_subject_topology` `vite-lab-native` with vite-lab up: `:3350`/`:9230` **open** · `ok: true` · `preflightOk: true`. Residual issue only `dual_window_not_ready` (`:9231`) → **S4**.

### S11 / S12 — stackProfile alias + yaml default · **CodaCtrl P0 Landed**

`resolveConnectStackProfile` honors `stackProfile` ≡ `stackProfileMode`; subject yaml default applied. Prefer `stackProfile: "vite-lab-native"` on Soft connect.

### S13 — HLV-S23 honesty scrub · **Landed (subject + studio)**

Subject harness wording healed; studio ignores honesty/negation CDP phrases. Gate B native pass retained.

### S14 — state-oracle scaffold · **Landed** (2026-12-25)

See [S14 tip](./session-checkpoint-2026-12-25-codactrl-s14-state-oracle.md). Template tip + Obscur config · live `status: ok`. ≠ Gate B · ≠ Soft L3 Fixed.

### S4 — dual-window · **Boot Landed** (2026-12-25)

See [S4 tip](./session-checkpoint-2026-12-25-codactrl-s4-dual-window.md). Subject boot + S54 `dualWindowReady` + Soft `:9230`/`:9231` attach proved.

### S62 — dual_peer_loop false vite_down · **Landed** (2026-12-25)

See [S62 tip](./session-checkpoint-2026-12-25-codactrl-s62-portHints.md). S62 now shares S54 `portHints` / `ready` preflight. Live `pass: true`. ≠ Gate B · ≠ Soft L3 Fixed.

### Phase 2 IDE

`.cursor/rules/anti-thrash-debug-ladder.mdc` **Landed** (alwaysApply) · canonical `docs/program/solo-fullstack-debug-workflow-upgrade-2026-12.md`.

---

## Suggested CodaCtrl / remaster pay-order (remaining)

```text
1. Named remaster densify cut when maintainer asks
```

### Remaster agent bridge · **Landed** (2026-12-25)

See [bridge tip](./session-checkpoint-2026-12-25-remaster-agent-bridge.md). DEV `__codactrlAgentBridge` · `openProfileSlot` / `listWindows` live.

## Subject-owned

- **`sync.friend-face.native` Gate B Landed** (headless dual bus · wording heal for S13) — ≠ Soft L3 Fixed · ≠ remaster dual-window Soft  
- **`client.interact.yaml` pack 0.1.2** — settings `data-testid` · `open-trust` removed · recipe.health + Gate C pack green  
- **S4 dual-window boot** — Profiles → Open Profile 2 → `:9231` · Soft both windows (see S4 tip)  
- **Remaster agent bridge** — DEV `__codactrlAgentBridge` · `openProfileSlot` / `listWindows` (see bridge tip)  
- Soft L3 / Continuity / Tor Verified invent **false** · live-secret HOLD

## Non-claims

≠ Soft L3 Fixed · ≠ Obscur Fixed · ≠ Continuity/Tor Verified  
≠ readyForNativeOnlineSync Closed · ≠ densify / tip Landed as product Pass  
≠ dual Soft = Gate B (S62 pass ≠ invent Gate B)
