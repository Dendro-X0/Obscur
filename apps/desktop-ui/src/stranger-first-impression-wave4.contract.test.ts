import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  STRANGER_FIRST_IMPRESSION_WAVE4_AV_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE4_BOT_LAB_LEAK,
  STRANGER_FIRST_IMPRESSION_WAVE4_DISCOVERY,
  STRANGER_FIRST_IMPRESSION_WAVE4_GA10_STAMP_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE4_INVENT_CONTACTS,
  STRANGER_FIRST_IMPRESSION_WAVE4_MAIN_SHELL_DUMP,
  STRANGER_FIRST_IMPRESSION_WAVE4_NAMED_ASK,
  STRANGER_FIRST_IMPRESSION_WAVE4_OWNER,
  STRANGER_FIRST_IMPRESSION_WAVE4_PARENTS,
  STRANGER_FIRST_IMPRESSION_WAVE4_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE4_PROOF_GATE,
  STRANGER_FIRST_IMPRESSION_WAVE4_SOFT_L3_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE4_STAMP,
  STRANGER_FIRST_IMPRESSION_WAVE4_SURFACES,
} from "./stranger-first-impression-wave4-discovery";
import { GA10_COLD_RUN_CLAIMABLE } from "./ga10-packaged-stranger-cold-run";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SFI4 · stranger Discovery residual · Pass laundry demoted", () => {
  it("pins design · law · invent false", () => {
    const design = "specs/backend/stranger-first-impression-wave4-discovery-design-2026-12.md";
    const spec = "docs/frontend-spec-stranger-first-impression-wave4-discovery.md";
    const tip = "docs/handoffs/session-checkpoint-2026-12-13-stranger-first-impression-wave4-discovery.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("SFI4");
    expect(readText(design)).toContain("demoFace");
    expect(readText(spec)).toContain("verify:stranger-first-impression-wave4");
    expect(STRANGER_FIRST_IMPRESSION_WAVE4_DISCOVERY).toBe(true);
    expect(STRANGER_FIRST_IMPRESSION_WAVE4_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE4_BOT_LAB_LEAK).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE4_GA10_STAMP_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE4_AV_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE4_SOFT_L3_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE4_MAIN_SHELL_DUMP).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE4_INVENT_CONTACTS).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE4_NAMED_ASK).toBe(
      "stranger first impression Wave 4 Discovery",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE4_PROOF_GATE).toBe(
      "verify:stranger-first-impression-wave4",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE4_OWNER).toContain("DiscoveryDoor");
    expect(STRANGER_FIRST_IMPRESSION_WAVE4_STAMP).toBe("sfi4");
    expect(STRANGER_FIRST_IMPRESSION_WAVE4_SURFACES).toContain("discovery-door--sfi4");
    expect(GA10_COLD_RUN_CLAIMABLE).toBe(true);
    for (const parent of STRANGER_FIRST_IMPRESSION_WAVE4_PARENTS) {
      expect(parent.length).toBeGreaterThan(0);
    }
  });

  it("wires Discovery stranger demotion · Network forward · CSS belt", () => {
    const discovery = readText("apps/desktop-ui/src/discovery/DiscoveryDoor.tsx");
    expect(discovery).toContain("discovery-door--sfi4");
    expect(discovery).toContain("STRANGER_FIRST_IMPRESSION_WAVE4_STAMP");
    expect(discovery).toContain("demoFace?: boolean");
    expect(discovery).toContain("Press Enter to search");
    expect(discovery).toContain("People already on this device");
    expect(discovery).not.toMatch(/from ["']@\/app\/features/);

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("demoFace={props.demoFace}");

    const network = readText("apps/desktop-ui/src/network/NetworkDoor.tsx");
    expect(network).toContain("demoFace={props.demoFace}");
    expect(network).not.toMatch(/from ["']@\/app\/features/);

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("discovery-door--sfi4");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:stranger-first-impression-wave4");
  });
});
