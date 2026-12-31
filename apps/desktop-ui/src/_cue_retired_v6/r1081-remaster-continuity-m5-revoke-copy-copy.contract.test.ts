import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1081 remaster Continuity m5 revoke copy copy", () => {
  it("pins design · Soft L3 invent not claimed · Continuity invent not claimed", () => {
    const design = readText("specs/backend/r1081-remaster-continuity-m5-revoke-copy-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1081-remaster-continuity-m5-revoke-copy-copy.md");
    expect(design).toContain("continuity-m5-revoke-${device.deviceId}-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("continuity-m5-revoke-${device.deviceId}-copy-copy");
  });

  it("wires continuity-m5-revoke-${device.deviceId}-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain('`continuity-m5-revoke-${device.deviceId}-copy-copy`');
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
