# Checkpoint — S4 dual-window boot Landed

**Status:** S4 boot + topology Landed · Soft L3 invent **false** · Pass invent **false** · gaClaimable **false**  
**Parents:** [S3/S10 Landed](./session-checkpoint-2026-12-25-codactrl-s3-s10-landed.md) · [shortfalls re-probe](./session-checkpoint-2026-12-25-codactrl-shortfalls-reprobe.md) · HOLD  
**Adapter:** vite-lab native · CDP `:9230` + `:9231` · Vite `:3350` · `LAB_STUBS` unset · `OBSCUR_ALLOW_HOST_PRESSURE=1`  
**≠ ask Tor/Matrix/SFU re-credential**

```text
HANDOFF: Profile-2 CDP :9231 up · dualWindowReady · Soft attach both windows
NEXT: See S62 portHints tip — dual_peer_loop pass Landed
≠ invent Soft L3 · ≠ dual Soft = Gate B · ≠ Obscur Fixed
```

## Boot recipe (proved live)

1. `pnpm -C apps/desktop dev:vite-lab` · LAB_STUBS unset  
2. Soft connect `:9230` · unlock `obscur-lab-a` (Tester 1 / Default)  
3. Titlebar Profiles menu → **Open** on **Profile 2**  
4. Host log: `[PROFILES] Profile window CDP … --remote-debugging-port=9231`  
5. Soft connect `:9231` `windowLabel: profile-2` `alwaysNewSession: true`

Agent bridge `__codactrlAgentBridge` **absent** on remaster face — UI Open path is binding for vite-lab.

## Proof (this tip)

| Probe | Result |
|-------|--------|
| curl `:3350`/`:9230`/`:9231` | all **200** · profile-2 page target present |
| `studio_subject_topology` `vite-lab-native` | **`ok: true`** · **`dualWindowReady: true`** · all three ports **open** · `issues: []` |
| `client_multiwindow_status` | **`dualWindowReady: true`** · main + profile-2 lanes ready |
| `client_stack_preflight` | **`ready: true`** · vite-lab + cdp-main ok |
| Soft main | `csess-f22955bde0d2` · `:9230` · unlocked |
| Soft profile-2 | `csess-f1ca734b348d` · `:9231` · `windowLabel: profile-2` · citeAsLiveAttach |
| **S62** `studio_dual_peer_loop` | **`pass: false`** · false `vite_down` / `stack_preflight_failed` while S54 + curl + preflight green |
| `client_dual_session_assert` | skipped — needs marker text; dual Soft attach ≠ sync invent |

## Residual (CodaCtrl) — **healed**

See [S62 portHints](./session-checkpoint-2026-12-25-codactrl-s62-portHints.md). Live `studio_dual_peer_loop` **`pass: true`** after S10 parity on S62.

## Non-claims

≠ Soft L3 Fixed · ≠ Obscur Fixed · ≠ Continuity / Tor Verified  
≠ dual Soft = Gate B native sync · ≠ invent `readyForNativeOnlineSync` from dual attach  
≠ S62 pathway Closed · ≠ agent-bridge Landed on remaster
