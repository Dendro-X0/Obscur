# Checkpoint — CodaCtrl shortfalls (Obscur live dogfood)

**Status:** Dogfood Landed · Soft L3 invent **false** · Pass invent **false** · gaClaimable **false**  
**Parents:** [full-stack Soft retest](./session-checkpoint-2026-12-24-codactrl-fullstack-retest.md) · CodaCtrl HLV-SHORTCOMINGS / H-FSQ  
**Post-update re-probe:** [2026-12-25 shortfalls re-probe](./session-checkpoint-2026-12-25-codactrl-shortfalls-reprobe.md) (S1/S5/multiwindow Fixed · S9–S12 new)  
**Adapter:** vite-lab native · CDP `:9230` · `LAB_STUBS` unset  
**≠ ask Tor/Matrix/SFU re-credential**

```text
HANDOFF: Live dogfood named CodaCtrl gaps that still break rigorous agent full-stack QA
NEXT: See 2026-12-25 re-probe + S3/S10 Landed tip · residual S4 dual-window only
≠ invent Soft L3 · ≠ readyForNativeOnlineSync · ≠ Obscur Fixed from Studio green
```

## What already works (scope the residuals)

| Surface | Live result |
|---------|-------------|
| Gate A `executeGateA` | 4/4 PASS (S40 RPC ceiling Fixed) |
| Lab Gate B / ledger | 5/5 `readyForFe` · unpaid=0 · `labForced:false` |
| Soft Gate C smoke | unlock · invent-contacts · Network `Showing: 0` |
| Workspace binding | aligned Obscur |
| Harness honesty stamp | `harnessTier=lab_fixture` · `failureClass=harness_tier_mismatch` |

---

## Shortfalls (ranked for agent / solo rigor)

### S1 — Soft unlock ignores native-online unpaid (severity)

**Observed:** `client_session_connect` with `claimTags: ["sync","online"]`, `capabilityId: sync.friend-face`, and even `requireReadyForNativeOnlineSync: true` **still attached**.  
**S48** `studio_soft_pathway` with `claimClass: sync|online` returned `softAllowed: true` / `soft_pathway_ready` because ledger unpaidCount=0 (lab Gate B paid).  
**Gap:** “unpaid” = Gate B unpaid only — **not** `readyForNativeOnlineSync=false` / `harness_tier_mismatch`. Agents can Soft-“prove” sync/online claims on lab fixtures.  
**Also:** unknown/ignored connect args (`requireReadyForNativeOnlineSync`) silently no-op — no schema refuse.  
**capability.json** `blocks: [feWire, clientSatisfied, densify]` not enforced on Soft connect / FSA2 (`softAllowed: true` despite blocks + mismatch).

### S2 — MCP RPC ceilings still incomplete

| Method | Live fail | Cause |
|--------|-----------|-------|
| `client.multiwindow.status` | timed out **15s** | Not in `daemonRpcTimeoutForMethod` (only switch/capture get 60s) |
| `perf.explore.run` (appRoot=`apps/desktop-ui`) | timed out **15s** | Not under `PARALLEL_EXPLORE` / explore.* prefix |
| Prior S41 | was 15s until daemon rebuild | Freshness still operator-kill |

**Gap:** every long daemon path must be on the timeout map; agent path dies with opaque abort.

### S3 — Gate C recipe pack unpaid + health opaque to agents

| Probe | Result |
|-------|--------|
| `client_gate_c_run` sync.dm / continuity | **No** `ux-recipe.json` under capabilities |
| `client_interact_recipe_health` | MCP **throws** `stale=1 ambiguous=5` despite hub write + `allowOkFalse` |
| Hub findings | 5× `ambiguous_text` (has-text Matrix/Tor/…) · 1× `stale_selector` open-trust→network · live DOM health deferred |
| `trust-add-peer` testid | assert miss while “Add contact” text visible — recipe drift |

**Gap:** Gate C cannot run end-to-end; health failures don’t return structured findings to the agent (must open hub JSON); no auto-heal / suggest patch for selectors.

### S4 — Dual-window / dual-peer still agent-hard

| Probe | Result |
|-------|--------|
| `client_session_plan` | `dualWindowReady: false` · `:9231` not listening |
| Multiwindow status | RPC timeout (S2) |
| HLV `sync.dm` | `peers:2` + `mode:single` → `harness_tier_mismatch` but still `readyForFe:true` / `pass:true` |
| S42 dual_profile runner | Studio modes exist; Obscur native scripts unpaid |

**Gap:** Studio detects mismatch but does not refuse Soft sync claims or block `clientSatisfied` for sync claimClass when tier ≠ dual_profile/native. No one-click “boot profile-2 CDP” orchestration that survives remaster dual-run lock.

### S5 — Perf ↔ remaster claim wrong scope

Default / autoExplore binds **yellow** explore whose `appRoot` is `apps/coordination` (wrangler tmp fanout + ui-kit duplicate). Remaster Soft smoke is `apps/desktop-ui` / vite-lab.  
Scoped explore to desktop-ui hit 15s abort (S2).  
**Gap:** Perf tag can “bind” a capability to irrelevant structural noise → false product Perf signal; no remaster stackProfile→appRoot default.

### S6 — Ladder / session honesty friction

- New connect session often has `hasInteract=false` until driven; ladder still cites **stale** `csess-*` for complete rungs from prior Soft smoke.  
- Observation spend (HIF1) + assertKind required — recoverable but tax for agents.  
- `skipStackPreflight` warned even when preflight was green moments earlier.

### S7 — Toolchain freshness / dual-run

Second `dev:vite-lab` panicked on remaster lock while an old `obscur_desktop_app` held CDP. Preflight said “start :3350” while WebView still lived without Vite.  
**Gap:** Studio does not detect “CDP up / Vite down / lock held” as one topology chip with kill/restart recipe.

### S8 — S48 discoverability

`studio_soft_pathway` exists (HLV-S48) but is easy to miss (`logic_soft_pathway` → unknown). When found, it still opens Soft for lab-paid sync (S1) — recipe documents lock that live ledger does not enforce for native-online.

---

## Suggested CodaCtrl pay-order (Studio workspace)

```text
1. Soft lock: claimClass sync|online|carrier ⇒ require readyForNativeOnlineSync
   OR harnessTier ∈ {dual_profile,dual_process,golden_wire,native} — refuse Soft otherwise
2. Enforce capability.blocks + unknown connect args fail-closed
3. RPC timeouts: multiwindow.status · perf.explore.* · any Gate C live path
4. recipe.health return findings (allowOkFalse) not throw; Gate C scaffold ux-recipe
5. Perf explore default appRoot from stackProfile vite-lab-native → desktop-ui
6. dualWindow boot pathway + multiwindow.status durable
7. Freshness handshake MCP↔daemon↔subject ports (3350/9230/lock)
```

## Subject-owned (Obscur — not Studio fiction)

- Author dual_profile / native Gate B harnesses  
- Author `.codactrl/capabilities/*/ux-recipe.json`  
- Fix interact recipe: testids for settings tabs · trust-add-peer marker on Add contact  
- Soft L3 / Continuity / Tor Verified invent remain frozen · live-secret HOLD

## Non-claims

≠ Soft L3 Fixed · ≠ Obscur Fixed · ≠ Continuity/Tor Verified  
≠ readyForNativeOnlineSync · ≠ CodaCtrl full-stack QA Closed  
≠ densify / tip Landed from this dogfood alone
