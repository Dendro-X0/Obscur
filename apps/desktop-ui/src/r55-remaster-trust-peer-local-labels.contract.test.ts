import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R55 remaster Trust peer local labels", () => {
  it("pins design · Soft L3 / Continuity invent not claimed", () => {
    const design = readText(
      "specs/backend/r55-remaster-trust-peer-local-labels-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r55-remaster-trust-peer-local-labels.md");
    expect(design).toContain("setPeerLabel");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("trust-label-input");
    expect(spec).toContain("trust-label-submit");
  });

  it("wires setPeerLabel without MainShell dump", () => {
    const ports = readText("apps/desktop-ui/src/trust/ports.ts");
    const lab = readText("apps/desktop-ui/src/trust/lab-trust-ports.ts");
    const native = readText("apps/desktop-ui/src/trust/native-trust-ports.ts");
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(ports).toContain("setPeerLabel");
    expect(ports).toContain("resolvePeerDisplayLabel");
    expect(lab).toContain("setPeerLabel");
    expect(native).toContain("setPeerLabel");
    expect(native).toContain("peer-labels.v1.json");
    expect(door).toContain("trust-label-form");
    expect(door).toContain("Soft L3 invent not claimed");
    expect(home).toContain("resolvePeerDisplayLabel");
    expect(door).not.toContain("@/app/features");
  });
});
