/**
 * HUB-CLOSE / G-HUB-1 — unified HUB-L1 pin for hub kernel H1–H7.
 * Tor Verified invent not claimed · Continuity Pass invent not claimed · Soft L3 invent not claimed ·
 * multi-protocol SDK done not claimed · protocol = medium not infrastructure.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("HUB-L1 hub kernel H1–H7", () => {
  it("pins charter · inventory · non-claims", () => {
    const charter = readText("specs/backend/obscur-hub-kernel-complete-charter-2026-11.md");
    expect(charter).toContain("L-HUB");
    expect(charter).toContain("L-MEDIUM");
    expect(charter).toContain("**H1**");
    expect(charter).toContain("**H7**");
    expect(charter).toContain("HUB-L1");
    expect(charter).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(charter).not.toMatch(/Continuity Pass\s*\*\*Pass\*\*/);
    expect(charter).toContain("invent multi-protocol SDK done");
    expect(charter).toContain("multi-protocol SDK done");
    expect(charter).toMatch(/Out of hub-complete[\s\S]*multi-protocol SDK done/);

    const inventory = readText("specs/backend/obscur-hub-kernel-inventory-2026-11.md");
    expect(inventory).toContain("G-HUB-1");
    expect(inventory).toContain("G-HUB-2");
    expect(inventory).toContain("G-HUB-3");
    expect(inventory).toContain("H1–H7");
  });

  it("pins H1–H7 remaster owners · App wire · no features dump", () => {
    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(app).toContain("AuthDoor");
    expect(app).toContain("createNativePrivateTrustHomePorts");
    expect(app).toContain("createNativeTrustPorts");
    expect(app).toContain("createNativeQuarantinePorts");
    expect(app).not.toContain("@/app/features");

    // H1
    expect(readText("apps/desktop-ui/src/auth/AuthDoor.tsx")).toContain("AuthDoor");
    // H2
    expect(readText("apps/desktop-ui/src/profiles/ProfilesManagePanel.tsx")).toContain("profiles-manage");
    expect(readText("apps/desktop-ui/src/profiles/profiles-store-ports.ts")).toContain("ProfilesStorePorts");
    // H3
    expect(readText("apps/desktop-ui/src/trust/TrustDoor.tsx")).toContain("TrustDoor");
    expect(readText("apps/desktop-ui/src/trust/TrustEmptyState.tsx")).toContain("trust-edges-empty");
    // H4
    expect(readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx")).toContain("PrivateTrustHome");
    // H5
    expect(readText("apps/desktop-ui/src/storage/StorageDoor.tsx")).toContain("StorageDoor");
    expect(readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx")).toContain("QuarantinePanel");
    // H6
    expect(readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx")).toContain("ContinuityDoor");
    expect(readText("apps/desktop-ui/src/continuity/ContinuityProductHeader.tsx")).toContain(
      "continuity-product-header",
    );
    // H7
    expect(readText("apps/desktop-ui/src/settings/SettingsDoor.tsx")).toContain("SettingsDoor");
  });

  it("pins HUB-L2 / HUB-L3 packaging paths (G-HUB-2 · G-HUB-3)", () => {
    const desktopPkg = readText("apps/desktop-ui/package.json");
    expect(desktopPkg).toContain("\"verify:hub-l1\"");
    expect(desktopPkg).toContain("\"verify:hub-l2\"");

    const rootPkg = readText("package.json");
    expect(rootPkg).toContain("\"verify:hub-l1\"");
    expect(rootPkg).toContain("\"verify:hub-l2\"");
    expect(rootPkg).toContain("\"verify:hub-l3\"");

    const hubL3 = readText("docs/handoffs/hub-l3-stranger-soak-latest.md");
    expect(hubL3).toContain("HUB-L3");
    expect(hubL3).toContain("m1e-stranger-cdp-soak-latest");
    expect(hubL3).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
  });
});
