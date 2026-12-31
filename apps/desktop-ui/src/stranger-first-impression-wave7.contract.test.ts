import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  STRANGER_FIRST_IMPRESSION_WAVE7_BOT_LAB_LEAK,
  STRANGER_FIRST_IMPRESSION_WAVE7_CONTINUITY_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE7_GA10_STAMP_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE7_INVENT_CONTACTS,
  STRANGER_FIRST_IMPRESSION_WAVE7_MAIN_SHELL_DUMP,
  STRANGER_FIRST_IMPRESSION_WAVE7_NAMED_ASK,
  STRANGER_FIRST_IMPRESSION_WAVE7_NETWORK,
  STRANGER_FIRST_IMPRESSION_WAVE7_OWNER,
  STRANGER_FIRST_IMPRESSION_WAVE7_PARENTS,
  STRANGER_FIRST_IMPRESSION_WAVE7_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE7_PROOF_GATE,
  STRANGER_FIRST_IMPRESSION_WAVE7_SOFT_L3_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE7_STAMP,
  STRANGER_FIRST_IMPRESSION_WAVE7_SURFACES,
} from "./stranger-first-impression-wave7-network";
import { GA10_COLD_RUN_CLAIMABLE } from "./ga10-packaged-stranger-cold-run";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SFI7 · stranger Network/Trust residual · Soft L3 invent laundry demoted", () => {
  it("pins design · law · invent false", () => {
    const design = "specs/backend/stranger-first-impression-wave7-network-design-2026-12.md";
    const spec = "docs/frontend-spec-stranger-first-impression-wave7-network.md";
    const tip =
      "docs/handoffs/session-checkpoint-2026-12-13-stranger-first-impression-wave7-network.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("SFI7");
    expect(readText(design)).toContain("demoFace");
    expect(readText(spec)).toContain("verify:stranger-first-impression-wave7");
    expect(STRANGER_FIRST_IMPRESSION_WAVE7_NETWORK).toBe(true);
    expect(STRANGER_FIRST_IMPRESSION_WAVE7_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE7_SOFT_L3_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE7_BOT_LAB_LEAK).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE7_GA10_STAMP_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE7_CONTINUITY_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE7_MAIN_SHELL_DUMP).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE7_INVENT_CONTACTS).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE7_NAMED_ASK).toBe(
      "stranger first impression Wave 7 Network",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE7_PROOF_GATE).toBe(
      "verify:stranger-first-impression-wave7",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE7_OWNER).toContain("NetworkDoor");
    expect(STRANGER_FIRST_IMPRESSION_WAVE7_STAMP).toBe("sfi7");
    expect(STRANGER_FIRST_IMPRESSION_WAVE7_SURFACES).toContain("network-door--sfi7");
    expect(STRANGER_FIRST_IMPRESSION_WAVE7_SURFACES).toContain("trust-door--sfi7");
    expect(GA10_COLD_RUN_CLAIMABLE).toBe(true);
    for (const parent of STRANGER_FIRST_IMPRESSION_WAVE7_PARENTS) {
      expect(parent.length).toBeGreaterThan(0);
    }
  });

  it("wires Network→Trust demoFace · stranger copy demotion · CSS belt", () => {
    const network = readText("apps/desktop-ui/src/network/NetworkDoor.tsx");
    expect(network).toContain("network-door--sfi7");
    expect(network).toContain("STRANGER_FIRST_IMPRESSION_WAVE7_STAMP");
    expect(network).toContain("demoFace={props.demoFace}");
    expect(network).not.toMatch(/from ["']@\/app\/features/);

    const trust = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(trust).toContain("trust-door--sfi7");
    expect(trust).toContain("STRANGER_FIRST_IMPRESSION_WAVE7_STAMP");
    expect(trust).toContain("strangerFace");
    expect(trust).toContain('Label “${label}” saved on this device');
    expect(trust).toContain("data-sfi7");

    const profile = readText("apps/desktop-ui/src/trust/ConnectionProfilePanel.tsx");
    expect(profile).toContain(
      "Saved on this device. Their Accept lands when an invite reaches their inbox.",
    );
    expect(profile).not.toContain(
      "Their Accept lands when an invite reaches their inbox — Soft L3 invent not claimed",
    );

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("network-door--sfi7");
    expect(css).toContain("trust-door--sfi7");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:stranger-first-impression-wave7");
  });
});
