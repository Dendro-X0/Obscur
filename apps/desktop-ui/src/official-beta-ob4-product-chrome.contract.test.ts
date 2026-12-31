import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("Official Beta OB4 product chrome", () => {
  it("exposes Matrix remaster face chip (MP1 · ≠ Olm lab wording)", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).not.toContain("Matrix (lab)");
    expect(home).toContain('id: "private_dc"');
    expect(home).toContain('id: "nostr"');
    expect(home).toContain('id: "matrix"');
    expect(home).toContain('label: "Matrix"');
    expect(home).not.toContain('if (next === "matrix")');
    expect(home).toContain("ProductDoors");
  });

  it("exposes Settings / Network / Files rail · Home+Continuity hosted in Settings", () => {
    const doors = readText("apps/desktop-ui/src/product/ProductDoors.tsx");
    expect(doors).toContain('data-testid="product-doors"');
    expect(doors).toContain("product-door-tab-${active}");
    expect(doors).toContain('data-testid="product-doors-tablist"');
    expect(doors).toContain('"settings"');
    expect(doors).toContain('"network"');
    expect(doors).toContain('"files"');
    expect(doors).toContain("data-settings-hosts=\"home-continuity\"");
    expect(doors).not.toContain('active === "home"');
    expect(doors).not.toContain('active === "continuity"');
    expect(doors).not.toContain("{active === \"home\"");

    const rail = readText("apps/desktop-ui/src/donor/ProductDoorsRail.tsx");
    expect(rail).toContain("product-door-tab-${door.id}");

    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(settings).toContain("product-door");
    expect(settings).toContain("settings-section-private-home");
    expect(settings).toContain("settings-section-continuity");
    expect(settings).toContain("continuityPorts");
    expect(settings).toContain("@dweb/ui-kit/button");
    expect(settings).toContain("@dweb/ui-kit/input");

    const trust = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(trust).toContain("product-door");
    expect(trust).toContain('data-testid="trust-door"');
    expect(trust).toContain("DM ≠ contact");

    const continuity = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(continuity).toContain("embedded");
    expect(continuity).toContain("≠ Continuity Pass");
  });

  it("keeps product title Obscur without lab wording", () => {
    const html = readText("apps/desktop-ui/index.html");
    expect(html).toContain("<title>Obscur</title>");
    expect(html).not.toMatch(/desktop-ui lab/i);
  });

  it("documents OB4 closeout + CDP spot without Soft L3 / Continuity Pass claims", () => {
    const closeout = readText(
      "specs/backend/official-beta-ob4-product-chrome-2026-11-11.md",
    );
    expect(closeout).toContain("CLOSED");
    expect(closeout).toContain("ProductDoors");
    expect(closeout).toContain("Matrix");
    expect(closeout).toContain("CDP");
    expect(closeout).toContain("≠ Continuity Pass");
    expect(closeout).toContain("Soft L3 Fixed");
    expect(closeout).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(closeout).not.toMatch(/Continuity Pass\s*\*\*claimed\*\*/);
    expect(closeout).toContain("OB5");
  });
});
