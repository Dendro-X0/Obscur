# Production / public-release plan (2026-12)

**Status:** Active · **P0 Landed** · **gaClaimable true** (named flip) · Soft invent **false** · Olm/SFU/Company-DC deferred  
**Parents:** [ga-release-bar](../../specs/backend/ga-release-bar-2026-12.md) · [ga-release-checklist](./ga-release-checklist-2026-12.md) · [GA-defer ACK](../handoffs/ga-defer-ack-package-2026-12.md) · [ga claimable flip tip](../handoffs/session-checkpoint-2026-12-29-ga-claimable-flip.md) · [retained-pass](./retained-pass-no-recredential-law-2026-12.md)  
**Audience:** Maintainer + agents · client-only resume · live-secret HOLD unless named reopen

```text
HANDOFF: Posture A GA with deferrals · gaClaimable true · Soft invent false
BAR: specs/backend/ga-release-bar-2026-12.md §1 exit definition
SCORE: docs/program/ga-release-checklist-2026-12.md
≠ invent Soft L3 Fixed · ≠ invent Olm/SFU/Company-DC · ≠ ask Tor/Matrix/SFU secrets
```

## 0. Honest current state

| Layer | State |
|-------|--------|
| Stranger-connect vite-lab verify (WS1–WS5 + peer CAS + P1.2 M5) | **Landed** · Soft invent false · multipartySyncClaimable true |
| GA0–GA3, GA7–GA10 bands | **CLOSED / Landed** on checklist (band claimables true where stamped) |
| GA4 Olm · GA5 SFU video · GA6 Company-DC | **GA-defer (ACK)** · live PARKED · module claimables **false** |
| Multiparty peer fanout | **M0–M5 Landed** · multipartySyncClaimable true · Soft invent false |
| Soft pathway (codactrld managed RPC) | Presentational Landed · sync Soft Gate B first · ≠ Soft L3 Fixed invent |
| **gaClaimable** | **true** — named flip tip · Soft invent false · deferrals retained |
| Marketing sentence | **GA with deferrals** — not Olm/SFU/Company-DC Verified |

**Takeaway:** Most *day-to-day remaster doors* are tested on vite-lab. Public GA still needs a **posture decision** + **exit hygiene** + optional **named reopen** of deferred carriers — not another densify week.

---

## 1. Choose release posture (maintainer named ask)

Pick **one** before more band work:

### A — GA public with deferrals (recommended if marketing can stay honest)

Ship GA **only if** bar §1 is satisfied with GA4/GA5/GA6 remaining **GA-defer (ACK)** in limitations / release notes.

| Required | Evidence |
|----------|----------|
| Stranger cold-run | GA10e Pass retained · fresh packaged exe when claiming again |
| Soft L3 remount | GA2c retained |
| Continuity GA-usable | GA3c retained · live delta still ≠ invent |
| Carriers honesty | Private DC / Nostr path honest · Tor Verified tip retained · Olm/SFU/Company-DC deferred in copy |
| Daily depth | GA1, GA7–GA9 retained |
| Limitations page | Matches defer ACK · no “unbreachable” · no DHT/multiparty sync Pass |
| Final flip | Maintainer **named ask** to set `gaClaimable` + stamp tip · DCS6 shelf update |

### B — Public Official Beta (wedge) — no `gaClaimable` flip

Ship a **public beta** build with limitations matching defer ACK. Same engineering hygiene as A, but marketing never says GA. Useful if exit flip still feels early.

### C — Reopen deferred carriers before public

Only with **named ask** + secrets/operator volunteered unprompted: GA4 Olm · GA5 SFU · GA6 Company-DC. Multi-week · not the default path under HOLD.

---

## 2. Workstreams to production (ordered)

### P0 — Exit honesty (no secrets)

| Step | Outcome | Proof |
|------|---------|--------|
| P0.1 Limitations / release notes audit | Copy matches GA-defer ACK + non-claims | **Landed** · known-limitations + `GA10_GA_BAR_ROWS` · tip `…-p0-ga-exit-readiness` |
| P0.2 GA exit checklist gate | Single “may claim GA?” matrix vs bar §1 | **Landed** · then flip → `GaClaimableLanded` · `verify:ga-claimable` |
| P0.3 Packaged freshness discipline | No stale-exe Pass invent | **Landed** · tip `…-p0-packaged-freshness` · ensure+check green · ≠ L4 invent |
| P0.4 Soft pathway heal (tooling) | Presentational Soft attach usable · ≠ invent Soft L3 Fixed | **Landed** · tip `…-p0-soft-pathway-heal` · sync Soft still Gate B first |

### P1 — Product residuals that bite strangers (no secrets)

| Step | Outcome | Proof |
|------|---------|--------|
| P1.1 Multiparty honesty face | UI never implies peer sync Pass | **Landed** · SFI11 demote + stranger send copy · tip `…-p1-multiparty-honesty-face` |
| P1.2 Multiparty peer fanout (optional charter) | A→B room chatter over trusted carrier | **M0–M5 Landed** · tip `…-m5-claimable` · multipartySyncClaimable true · Soft/ga false |
| P1.3 Soft/native CRM parity residual | Confirm `remasterTrustCrmUsesLab=false` path day-to-day | **Landed** · `verify:trust-crm-product-wire` 19/19 · live CDP soak · tip `…-p1-crm-parity` |
| P1.4 Public-relay-only DM honesty | Face/status when dial unpaid | **Landed** · `formatPublicRelayOnlyDmSendStatus` · tip `…-p1-public-relay-dm-honesty` |

### P2 — Release engineering

| Step | Outcome | Proof |
|------|---------|--------|
| P2.1 Release channel + versioning | Tag / notes / installer from remaster tree | **Landed** · tip `…-p2-release-channel` · next cut unpaid · Soft invent false |
| P2.2 Stranger cold-run reconfirm | Packaged unlock → trust → DM → files → settings | **Landed** · tip `…-p2-stranger-cold-run` · soak Landed · Soft/vite invent false |
| P2.3 Support / crash / update surface | Minimum public-support path | **Landed** · tip `…-p2-support-surface` · Settings → Support · Soft invent false |

### P3 — Deferred carriers (HOLD · named reopen only)

| Band | Reopen when | Claim after green tip |
|------|-------------|------------------------|
| GA4 Matrix Olm | Named ask + ENV volunteered | `olmClaimable` |
| GA5 SFU video | Named ask + ENV volunteered | `sfuVideoClaimable` |
| GA6 Company-DC | Named ask + operator URL/secrets | Company-DC Verified |

Do **not** nag credentials after retained Pass / PARKED tips.

---

## 3. What “production-ready” means here

| Phrase | Honest meaning |
|--------|----------------|
| Feature-tested (this arc) | vite-lab dual Landed for connect-sync doors |
| Band-closed (GA checklist) | GA0–3,7–10 closed · 4–6 deferred ACK |
| Production-ready / public GA | Bar §1 + marketing match + **`gaClaimable` flip** (posture A) |
| Public beta | Posture B · `gaClaimable` stays false |

Forbidden invents: Soft L3 Fixed · Continuity live delta · production DHT · multiparty sync Pass · MainShell/PWA dump · GA from densify alone.

---

## 4. Recommended next named asks (pick one)

1. ~~**`flip gaClaimable`**~~ **Landed** — tip `…-ga-claimable-flip` · Soft invent false.  
2. ~~**`P0.3 packaged freshness`**~~ **Landed** — tip `…-p0-packaged-freshness` · exe current · ≠ L4 invent.  
3. ~~**`P2.2 stranger cold-run`**~~ **Landed** — tip `…-p2-stranger-cold-run` · soak Landed · Soft/vite invent false.  
4. ~~**`P2.1 release channel`**~~ **Landed** — tip `…-p2-release-channel` · next cut unpaid · publish invent false.  
5. ~~**`P2.3 support surface`**~~ **Landed** — tip `…-p2-support-surface` · Settings → Support · Soft invent false.  
6. ~~**`cut beta.14`**~~ **Published** — Win NSIS · tip `…-cut-beta-14` · Soft invent false.  
7. ~~**`publish GA cut`**~~ **Published** — [v2.0.0](../releases/v2.0.0-release.md) · tip `…-publish-ga-cut` · Soft invent false.  
8. **`posture B`** — only if reverting marketing to Official Beta wedge · rare.  
9. **`reopen GA4|GA5|GA6`** — only with secrets volunteered unprompted.

Default agent continue under **production/launch focus**: unpaid GA-cut runway + L1 hygiene · do **not** invent published GA · Soft L3 Fixed invent false · no ENV nag · no deferred-carrier invent. Packaging / tag / GitHub Release wait for **`publish GA cut`**.

---

## 5. Tip honesty

Soft invent false · Soft L3 Fixed invent false · `gaClaimable` **true** · Olm/SFU/Company-DC claimables false · HOLD retained · ≠ Tor/Matrix/SFU nag
