/**
 * TPD1 / T14 — typing · presence · delivery densify.
 * Soft L3 invent not claimed · typing/presence/delivery sync Pass false · Pass invent false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_DELIVERY_SYNC_PASS,
  TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_PASS_INVENT,
  TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_PRESENCE_SYNC_PASS,
  TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP,
  TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_TYPING_SYNC_PASS,
} from "./typing-presence-delivery-polish-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("TPD1 / T14 typing presence delivery densify", () => {
  it("stamps tpd1 · wires donor surfaces + delivery · invent demoted", () => {
    expect(TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP).toBe("tpd1");
    expect(TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_PASS_INVENT).toBe(false);
    expect(TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_TYPING_SYNC_PASS).toBe(false);
    expect(TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_PRESENCE_SYNC_PASS).toBe(false);
    expect(TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_DELIVERY_SYNC_PASS).toBe(false);

    const typing = readText("apps/desktop-ui/src/donor/TypingIndicatorSurface.tsx");
    expect(typing).toContain("TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP");
    expect(typing).toContain("pt-typing-indicator--${TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP}");
    expect(typing).toContain("text-muted-foreground");
    expect(typing).not.toMatch(/from ["']@\/app\/features/);

    const presence = readText("apps/desktop-ui/src/donor/PresenceLabelSurface.tsx");
    expect(presence).toContain("TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP");
    expect(presence).toContain("pt-presence-label--${TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP}");
    expect(presence).toContain("text-muted-foreground");

    const delivery = readText("apps/desktop-ui/src/private-trust/chrome/DeliveryFailedCueView.tsx");
    expect(delivery).toContain("TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP");
    expect(delivery).toContain("data-lab-soak-panel");
    expect(delivery).toContain("text-destructive");
    expect(delivery).toContain("delivery-failed-cue-lab");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP");
    expect(home).toMatch(/sr-only[\s\S]*typing-local-honesty|typing-local-honesty[\s\S]*sr-only/);
    expect(home).toMatch(/sr-only[\s\S]*peer-presence-local-honesty|peer-presence-local-honesty[\s\S]*sr-only/);

    const tip = "docs/handoffs/session-checkpoint-2026-12-12-typing-presence-delivery-polish-wave1.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("tpd1");
  });

  it("pins TPD1 CSS · semantic muted/destructive · no #fff bleach", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".pt-typing-indicator--tpd1");
    expect(css).toContain(".pt-presence-label--tpd1");
    expect(css).toContain(".pt-delivery-failed-cue--tpd1");
    expect(css).toContain("var(--muted-foreground)");
    expect(css).toContain("var(--destructive)");
    expect(css).not.toMatch(/\.pt-typing-indicator--tpd1\s*\{[^}]*background:\s*#fff/s);
  });
});
