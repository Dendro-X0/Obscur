# Checkpoint — HLV-S42 dual_profile mode + native friend-face scaffold (2026-12-24)

**Status:** Landed (L1 scaffold) · Soft L3 invent **false** · Pass invent **false** · gaClaimable **false**  
**Adapter honesty:** lab Gate B stays lab · `readyForNativeOnlineSync` **false** until native harness passes  
**Parents:** [HLV audit](./session-checkpoint-2026-12-23-backend-functional-hlv-audit.md) · [CRM native cut](./session-checkpoint-2026-12-23-remaster-trust-crm-native-cut.md) · CodaCtrl H-OWL / HLV-S42  
**≠ ask Tor/Matrix/SFU re-credential**

```text
HANDOFF: peers≥2 caps declare harness.mode=dual_profile · sync.friend-face.native unpaid scaffold
NEXT: Implement Tauri dual-profile device-claim bus prove in harness/sync.friend-face.native.mjs
≠ invent Soft L3 · ≠ readyForNativeOnlineSync from lab green · ≠ gaClaimable
```

## What landed

| Surface | Change |
|---------|--------|
| `sync.friend-face` · `sync.dm.roundtrip` · `sync.reaction` · `sync.typing` | `harness.mode: "dual_profile"` (HLV-S42) |
| `sync.friend-face.native` | New capability · fail-closed `unwired` · adapter native · Soft Fixed invent false |
| `harness/sync.friend-face.native.mjs` | Unpaid scaffold (exit 1) |
| `harness/hlv-vitest-wrap.mjs` | Stamps dual_profile when Studio injects peer env · `remasterTrustCrmUsesLabResidual: false` |
| `pnpm run verify:hlv-dual-profile-mode` | Gate: peers≥2 mode + native scaffold present |

## Honesty

- Lab vitest Gate B **green** ≠ native online sync
- Native scaffold **must fail** until two-end remaster bus prove ships (CDP-free)
- Soft CDP / PP2 live prove ≠ this Gate B harness

## Non-claims

≠ Soft L3 Fixed · ≠ Obscur Fixed · ≠ readyForNativeOnlineSync · ≠ directory Pass · ≠ gaClaimable
