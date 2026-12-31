/**
 * CDD1 — Continuity device-delta product densify (Devices scope).
 * liveDeltaSyncClaimable=false · Continuity Pass invent false · Soft L3 invent not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("CDD1 Continuity device updates · densify", () => {
  it("ships product card + row chrome on disk", () => {
    expect(existsSync(join(
      REPO_ROOT,
      "apps/desktop-ui/src/continuity/ContinuityDeviceDeltaCard.tsx",
    ))).toBe(true);
    expect(existsSync(join(
      REPO_ROOT,
      "apps/desktop-ui/src/continuity/ContinuityDeviceDeltaRow.tsx",
    ))).toBe(true);
    const card = readText("apps/desktop-ui/src/continuity/ContinuityDeviceDeltaCard.tsx");
    expect(card).toContain("Device updates");
    expect(card).toContain("cdd1");
    expect(card).toContain("liveDeltaSyncClaimable");
    expect(card).toContain("Continuity Pass not claimed");
    expect(card).not.toMatch(/liveDeltaSyncClaimable:\s*true/);
  });

  it("wires Devices product face · Lab keeps accept soak · ≠ invent Pass", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("ContinuityDeviceDeltaCard");
    expect(door).toContain("continuityScope === \"devices\"");
    expect(door).toContain('data-testid="continuity-cut16-lab-accept"');
    expect(door).toContain('data-live-delta-sync-claimable="false"');
    expect(door).not.toMatch(/from ["']@\/app\/features/);
    expect(door).not.toMatch(/liveDeltaSyncClaimable\s*[:=]\s*true/);
  });

  it("keeps dual-theme delta tokens · no #fff bleach", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".continuity-device-delta-card");
    expect(css).toContain(".continuity-device-delta-row");
    expect(css).not.toMatch(/\.continuity-device-delta-card\s*\{[^}]*background:\s*#fff/s);
  });
});
