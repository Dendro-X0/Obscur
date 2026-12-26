# Checkpoint — Remaster `__codactrlAgentBridge` Landed

**Status:** Bridge Landed (DEV) · Soft L3 invent **false** · Pass invent **false** · gaClaimable **false**  
**Parents:** [S14](./session-checkpoint-2026-12-25-codactrl-s14-state-oracle.md) · [S4](./session-checkpoint-2026-12-25-codactrl-s4-dual-window.md) · HOLD  
**Adapter:** vite-lab native · CDP `:9230` · `LAB_STUBS` unset · `import.meta.env.DEV` only  
**Session:** `csess-2ea58838ca15`

```text
HANDOFF: remaster bridge listWindows + openProfileSlot via desktop_open_profile_window
NEXT: named densify cut when asked · production builds leave bridge unset
≠ invent Soft L3 · ≠ dual Soft = Gate B · ≠ Obscur Fixed
```

## Mount

- `apps/desktop-ui/src/dev/codactrl-agent-bridge.ts`
- Installed from `main.tsx` via `installCodactrlAgentBridge()` (DEV only)
- K36 allowlist: `desktop_agent_focus_window` under shell OS window cmds

## Proof (live Soft)

| Method | Result |
|--------|--------|
| `listWindows` | **pass** · `main` + `profile-profile-2-…` (Profile 2) |
| `openProfileSlot(2)` | **pass** · `desktop_open_profile_window` · profileId `profile-2` |
| `navigateRoute("/network")` | **pass** · product_door_click |
| Unit | `codactrl-agent-bridge.test.ts` 3/3 |

## Non-claims

≠ Soft L3 Fixed · ≠ Continuity / Tor Verified · ≠ production bridge  
≠ invent Pass from dual-window open
