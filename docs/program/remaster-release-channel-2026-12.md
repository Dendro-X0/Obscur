# Remaster release channel + versioning (2026-12)

**Status:** **Landed (P2.1)** · Soft invent **false** · ≠ invent published cut from tip alone  
**Named ask:** `P2.1 release channel`  
**Parents:** [production-public-release-plan](./production-public-release-plan-2026-12.md) · [testing-latest-build-standard](./testing-latest-build-standard-2026-12.md) · [dev-prod-parity](./dev-prod-parity-law-2026-12.md) · [P0.3 freshness](../handoffs/session-checkpoint-2026-12-29-p0-packaged-freshness.md) · [P2.2 cold-run](../handoffs/session-checkpoint-2026-12-29-p2-stranger-cold-run.md)

```text
HANDOFF: Remaster tree is the only cut source · version.json pins last published · next cut named ask
≠ invent Soft L3 Fixed · ≠ invent GitHub Release from tip · ≠ Tor/Matrix/SFU nag · ≠ stale beta Pass
```

## Channels (honest)

| Channel | What it is | How |
|---------|------------|-----|
| **Working remaster** | Day-to-day proof surface | `pnpm -C apps/desktop dev:vite-lab` · LAB_STUBS unset |
| **Release exe (local)** | Fresh packaged binary for L4 / cold | `pnpm test:ensure-latest-packaged` → `desktop:build:exe` |
| **Installer cut** | NSIS/AppImage/DMG for strangers | `pnpm desktop:package` → `release-assets/` |
| **GitHub prerelease** | Public download face (beta.N train) | Tag `v2.0.0-beta.N` · notes in `docs/releases/` · **named cut ask** |
| **Repo update channel** | Optional in-app stable pointer | `apps/desktop/release/channel/stable` · `desktop:update-channel:publish` |

## Versioning pin

| File / field | Meaning |
|--------------|---------|
| Root `package.json` `version` | Product semver tree (**2.0.0**) — installer basename |
| `version.json` `channel` | Marketing train (`beta` today) |
| `version.json` `releaseTag` | **Last published** cut (`2.0.0`) — do not advance without publish |
| Git tag `v2.0.0-beta.N` | Public artifact identity |

Working tree may be **ahead** of `releaseTag` (connect-sync · gaClaimable flip · cold-run). Ahead ≠ published.

## Binding sequence (next publish)

1. Maintainer **named cut ask** (e.g. `cut beta.14` / `publish GA cut`).  
2. `pnpm test:ensure-latest-packaged:check` **green** (or rebuild).  
3. Stranger cold-run class evidence retained/reconfirmed (P2.2 / GA10).  
4. Cut plan + release notes · limitations match **gaClaimable** + GA-defer ACK (Olm/SFU/Company-DC).  
5. `pnpm desktop:package` → record SHA in notes.  
6. Pin `version.json` `releaseTag` · tag · GitHub prerelease (or GA tag if named).  
7. Tip Soft invent false · ≠ invent Tor/Matrix/SFU · ≠ invent Soft L3 Fixed.

## Last published vs next

| Item | State |
|------|--------|
| Last published | **v2.0.0** · [notes](../releases/v2.0.0-release.md) |
| Posture A | **gaClaimable true** · GA with deferrals (marketing must match) |
| Next cut | **Unpaid** until named cut ask · spine [next-remaster-cut-plan.md](../releases/next-remaster-cut-plan.md) · last GA [v2.0.0](../releases/v2.0.0-release.md) |
| Day-to-day | Prefer vite-lab · not `desktop:package` loops |

## Non-claims

Publishing a cut from this tip alone · Soft L3 Fixed invent · Olm/SFU/Company-DC Verified · stale beta.N as current remaster proof · ENV nag
