# Solo full-stack debug workflow upgrade · 2026-12

**Status:** Design Landed · claimable **false** · Soft L3 invent **false**  
**Parents:** retained-pass · dev-prod parity · [shortfalls re-probe](../handoffs/session-checkpoint-2026-12-25-codactrl-shortfalls-reprobe.md) · CodaCtrl H-FSQ / HLV-SHORTCOMINGS  
**Audience:** maintainer + agents (Obscur subject · CodaCtrl Studio)

```text
GOAL: Break blind Soft / client retry loops on Obscur-scale work
PHASE 1: CodaCtrl — fail-closed root-cause before Soft (pay S11→S3)
PHASE 2: Obscur IDE — rules / specs / skills that encode the same ladder
≠ invent Soft L3 · ≠ gaClaimable · ≠ CodaCtrl universal · live-secret HOLD
```

## Problem (binding)

Complex full-stack / cross-platform work fails when the only feedback is the client WebView. Agents and solo maintainers then:

1. Guess a root cause  
2. Patch blindly  
3. Soft / manual check → same symptom  
4. Repeat (tokens + days) with no named owner  

CodaCtrl need not be universal. It **must** make step (1) land on a **named failure class / capability / topology chip** before Soft densify or manual client.

## Target workflow (anti-thrash)

| Order | Band | Proves | Must refuse |
|-------|------|--------|-------------|
| 1 | **Gate A** (L1 contracts) | Cheap regressions | Tip Landed from green alone |
| 2 | **Gate B** (headless / native harness) | Capability property + `failureClass` | Soft sync while `readyForNativeOnlineSync=false` |
| 3 | **Perf tag** (structural, remaster appRoot) | Offenders before polish | Perf yellow = product Pass |
| 4 | **Soft presentational** (optional) | Densify / a11y smoke | Sync invent · Soft L3 |
| 5 | **Manual client** | Stranger-first UX | Using Soft as first debugger |

**Hard agent rule:** no Soft / densify tip / “check client again” until `studio_soft_pathway` + ledger (or Gate B fail with `failureClass`) for that capability.

---

## Phase 1 — CodaCtrl (do first)

Workspace: `E:\Experimental projects\codactrl` · dogfood subject: Obscur vite-lab.

### Must-ship (agent-blocking · from live re-probe)

| Pri | Id | Requirement | Acceptance |
|-----|-----|-------------|------------|
| P0 | **S11** | Soft connect honors `stackProfile` ≡ `stackProfileMode` | `client_session_connect { stackProfile: "vite-lab-native" }` attaches without coordination hard-fail when preflight ready |
| P0 | **S12** | Default Soft stack from subject `client.cdp.yaml` `stackProfile` | Remaster Soft without remembering Mode alias |
| P0 | **S10** | `studio_subject_topology` vite probe ≡ stack preflight | No false `vite_down` while Vite `:3350` HTTP 200 / preflight ok |
| P0 | **S9** | Soft-attached Gate B cannot persist poison | `logic_hlv_run` refuse or non-persist when Soft CDP attached; native row not burned |
| P1 | **S13** | HLV-S23 ignore honesty/negation comments | `"CDP-free"` / `"without Soft CDP"` in comments ≠ `policy_cdp`; lint corpus ≡ run corpus |
| P1 | **S3** | `client_interact_recipe_health` returns findings | MCP returns hub JSON (`ok:false` + findings); no opaque throw |
| P1 | **S2r** | `client.session.plan` RPC timeout map | No 15s abort on healthy daemon |
| P2 | **S6** | Honest `skippedStackPreflight` | Flag true only when skip used |
| P2 | **S4** | Dual-window pathway durable | Topology + boot recipe when `:9231` down; refuse dual Soft invent |
| P3 | **S14** | State-oracle scaffold tip | **Landed** — template path + Obscur `.codactrl/hlv/state-oracle.json` · live ok |

### Phase 1 done when (Obscur dogfood)

- Remaster Soft with `stackProfile: vite-lab-native` works without Mode workaround  
- Topology never contradicts preflight on Vite/CDP  
- Agent can run Gate B → Soft densify without burning ledger rows  
- Recipe health failures are readable in MCP reply  
- Soft sync still refuse on lab unpaid (S52 retained)

### Phase 1 P0 progress (2026-12-25 CodaCtrl)

| Id | Status | Live dogfood |
|----|--------|--------------|
| **S11** | Code + dogfood | Soft connect `{ stackProfile: "vite-lab-native" }` attaches |
| **S12** | Code + dogfood | Soft connect **no** stack arg → `stackProfileMode: vite-lab-native` from `client.cdp.yaml` |
| **S9** | Code + dogfood | Soft-attached Gate B → `soft_attached_refuse`; native `hlv-latest` **not** poisoned |
| **S6** | Code + dogfood | `skippedStackPreflight: false` · empty ATT2 warnings when agent did not skip |
| **S10** | Code + unit + raw E2E | `portHints` green via daemon; **toggle Cursor MCP** for live `studio_subject_topology` |
| **S13** | Code + unit | Honesty scrub for `CDP-free` / `without Soft CDP` |
| **S3** | Code + dogfood | JSON-RPC preserves `data` on `ok=false` · recipe.health returns findings |
| Evidence | CodaCtrl | `docs/studio/evidence/hlv-s11-s12-s9-s10-p0-anti-thrash.md` |
| Phase 2 rule | Obscur | `.cursor/rules/anti-thrash-debug-ladder.mdc` (`alwaysApply`) |

**Out of Phase 1:** Soft L3 Closed · packaged L4 · Tor/Matrix/SFU live · invent dual Soft as Gate B.

---

## Phase 2 — Obscur IDE / workspace (after Phase 1 critical path)

Do **not** thicken rules while Studio still lies about stack/topology — agents will encode workarounds.

### Rules (`.cursor/rules` + program laws)

| Add / tighten | Purpose |
|---------------|---------|
| **Anti-thrash law** | Soft forbidden until soft_pathway + ledger for named capability |
| **stackProfileMode** (until S11 Fixed) | Remaster Soft must pass Mode; tip stamps profile used |
| **Gate B before densify tip** | No remaster tip Landed without hlv-latest / unpaid named |
| Keep | retained-pass · desktop-verify CodaCtrl · donor densify · dev-prod parity |

### Specs (`docs/program` / handoffs)

| Spec | Purpose |
|------|---------|
| This charter | Binding upgrade order |
| Per-capability Gate B contracts | Already start under `.codactrl/capabilities/` — extend DM/reaction/typing native |
| Gate C densify pack | `ux-recipe.json` + testids after Studio S3 returns findings |
| Optional `state-oracle.json` | **Landed** — `.codactrl/hlv/state-oracle.json` (vite-lab probes) |

### Skills (agent)

| Skill / prompt chip | Purpose |
|---------------------|---------|
| **debug-ladder** | Always: pathway → ledger → Gate B → (Soft presentational) → stop; never Soft-first |
| **backend-rigor** | Owners / blast radius on harness + bus changes |
| **Skip for densify** | invent-led UI skills (unchanged remaster rule) |

### Subject harness backlog (parallel, not blocked on all of Phase 1)

- Native Gate B for `sync.dm` / reaction / typing (friend-face.native pattern)  
- Gate C `ux-recipe.json` for densify doors  
- Settings tab `data-testid`s (recipe ambiguous_text)

---

## Sequencing (maintainer)

```text
1. CodaCtrl workspace — pay P0 (S11, S12, S10, S9) → dogfood on Obscur vite-lab
2. CodaCtrl — P1 (S13, S3, session.plan timeout)
3. Obscur — anti-thrash rule + debug-ladder skill (encode Fixed Studio behavior)
4. Obscur — native Gate B backlog + Gate C recipes
5. Manual client only for stranger-first confirm
```

## Non-claims

≠ Soft L3 Fixed · ≠ Obscur Fixed · ≠ Continuity/Tor Verified  
≠ solo+AI = team capacity · ≠ CodaCtrl closes packaged L4  
≠ Phase 2 rules invent Pass while Phase 1 unpaid
