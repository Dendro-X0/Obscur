# Remaster UI north star (2026-12)

**Status:** Binding for remaster `apps/desktop-ui` product chrome  
**Maintainer cue:** No pixel-perfect brief — aim for **contemporary · fluid · minimalist · refined**.  
**References (layout / feel, not clones):** Slack · Telegram / Telegram X · Discord · WhatsApp · Signal · curated Dribbble / Awwwards messaging shells.  
**Stack:** React 19 · Vite · Tailwind v4 · `@dweb/ui-kit` / `@obscur/ui-kit` (shadcn-lineage) · CSS only where kit tokens are insufficient.  
**Keep:** Obscur palette, loading patterns, privacy-first product identity. Remaster ≠ MainShell dump · ≠ invent aesthetic from scratch.

## Four qualities (operational)

| Quality | Means in practice | Avoid |
|---------|-------------------|--------|
| **Contemporary** | ui-kit primitives · OKLCH tokens · clear type scale · soft radius | Invented one-off widgets · dated heavy bevels |
| **Fluid** | 4/8/12/16/24 rhythm · consistent gaps · flush two-pane shells | Cramped stacks · twin nested page cards · uneven margins |
| **Minimalist** | One job per region · one primary CTA · Advanced disclosure | Lab honesty walls · equal-weight dual CTAs · option sprawl |
| **Refined** | Quiet surfaces · restrained accent · optical alignment · no glow spam | Neon pills · competing borders · sparse “desert” panels |

## Messenger layout cues (adapt, don’t clone)

| Cue | Obscur application |
|-----|-------------------|
| Discord / Telegram / **legacy Obscur** Settings | Icon rail + settings nav + **centered** readable column (~40–44rem; Network/Data up to ~56rem) inside a centered nav+stage shell (≤72rem) — never left-crowded desert |
| Slack prefs | Grouped sections · calm labels · dense-but-breathable rows |
| Signal / WhatsApp | Few choices up front · progressive disclosure |
| **Telegram X philosophy** | Snappy: short paths, light paint, no jank on search / DM / groups — measure later; don’t claim Pass from tip |

## Composition laws

1. **One shell** — Settings: centered nav + stage as one composition (≤72rem), not a full-bleed desert against the icon rail.
2. **Centered Settings composition** — nav + panel as **one** shell `width: min(100%, 72rem)` + `margin-inline: auto` (HFR27 / PWA `max-w-6xl mx-auto`). Panel body fills the right column of that shell.
3. **Seamless two-pane (2026-12-19)** — **No** vertical nav\|panel divider (`border-inline-end: none`). The **stage panel** is the large donor card (radius · semantic fill · quiet shadow). Identity / Profiles use `surface="flush"` so SCC1/SVD3 do **not** re-skin nested page cards on top of the stage.
4. **Air under SETTINGS chrome** — Visible `.pt-shell-header` must leave a gap before the stage composition (stage-body padding). Do not glue the stage card to the SETTINGS title strip.
5. **Section cards** — Soft wash surfaces with tight internal rhythm; stack with 12–16px gaps, not huge voids. Flush nests sit chrome-less on the stage card.
6. **Type** — Short title · one muted lede · quiet field labels.
7. **Accent** — One accent for active nav / primary CTA; secondary outline/ghost. Donor gradient pill for active Settings nav.
8. **Migrate, don’t invent** — PWA / ui-kit / pre-V2 cues first.

## Performance philosophy (Telegram X–inspired)

- Prefer responsive chrome (instant nav, local filters) over heavy re-renders.
- Search / DM / groups: keep work off the critical path (ports, virtualization, coalesce — existing N1 budgets where present).
- **≠ invent performance Pass** from this tip alone; soaks/proof stay named-ask.

## Honesty

≠ invent Pass · ≠ invent Soft L3 · ≠ ask Tor/Matrix ENV · ≠ visual parity Pass · ≠ claim Telegram X-class perf from L1 chrome alone.
