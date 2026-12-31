import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("G4c quarantine lifecycle L2 honesty", () => {
  it("pins design · wire self-send not claimable", () => {
    const design = readText("specs/backend/g4c-quarantine-lifecycle-l2-design-2026-11.md");
    expect(design).toContain("G4c-local");
    expect(design).toContain("liveWireSelfSendClaimable");
    expect(design).toContain("wire self-send");
    expect(design).not.toMatch(/wire self-send\s*\*\*Pass\*\*/);
  });

  it("keeps claim flags false for wire path", () => {
    const soak = readText("apps/desktop-ui/src/quarantine/g4c-quarantine-lifecycle-l2.ts");
    expect(soak).toContain("liveWireSelfSendClaimable: false");
    expect(soak).toContain("g4WireSelfSendPass: false");
    expect(soak).not.toMatch(/from\s+["']@\/app\/features/);
  });
});
