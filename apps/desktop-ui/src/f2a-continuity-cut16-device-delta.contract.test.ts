import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("F2a Continuity Cut16 device delta", () => {
  it("pins design · Continuity Pass not re-invented · live delta Pass not claimed", () => {
    const design = readText(
      "specs/backend/f2a-continuity-cut16-device-delta-design-2026-12.md",
    );
    const spec = readText("docs/frontend-spec-f2a-continuity-cut16-device-delta.md");
    expect(design).toContain("createDeviceDeltaOffer");
    expect(design).toContain("liveDeltaSyncClaimable");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Continuity Pass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/live multi-device delta sync\s*\*\*Pass\*\*/);
    expect(spec).toContain("Device deltas (Cut 16 · local)");
    expect(spec).toContain("liveDeltaSyncClaimable=false");
  });

  it("wires ports · lab · vite · ContinuityDoor without MainShell", () => {
    const ports = readText("apps/desktop-ui/src/continuity/ports.ts");
    const lab = readText("apps/desktop-ui/src/continuity/lab-continuity-ports.ts");
    const vite = readText("apps/desktop-ui/src/continuity/vite-continuity-ports.ts");
    const store = readText("apps/desktop-ui/src/continuity/continuity-device-delta.ts");
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    const card = readText("apps/desktop-ui/src/continuity/ContinuityDeviceDeltaCard.tsx");
    expect(ports).toContain("createDeviceDeltaOffer");
    expect(ports).toContain("acceptDeviceDeltaOffer");
    expect(ports).toContain("getLiveDeltaSyncClaimable");
    expect(lab).toContain("createDeviceDeltaOffer");
    expect(vite).toContain("createDeviceDeltaOffer");
    expect(store).toContain("liveDeltaSyncClaimable: false");
    expect(door).toContain("ContinuityDeviceDeltaCard");
    expect(door).toContain("continuity-cut16-lab-accept");
    expect(door).toContain("data-live-delta-sync-claimable=\"false\"");
    expect(door).toContain("data-lab-soak-panel");
    expect(door).not.toContain("@/app/features");
    expect(card).toContain("continuity-cut16-device-deltas");
    expect(card).toContain("data-live-delta-sync-claimable=\"false\"");
  });
});
