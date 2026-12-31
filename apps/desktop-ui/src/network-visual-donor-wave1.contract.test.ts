import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  NETWORK_DIRECTORY_SCOPES,
  NETWORK_VISUAL_DONOR_WAVE1,
  NETWORK_VISUAL_DONOR_WAVE1_INVENT_AESTHETIC,
  NETWORK_VISUAL_DONOR_WAVE1_MAIN_SHELL_DUMP,
  NETWORK_VISUAL_DONOR_WAVE1_NAMED_ASK,
  NETWORK_VISUAL_DONOR_WAVE1_OWNER,
  NETWORK_VISUAL_DONOR_WAVE1_PASS_INVENT,
  NETWORK_VISUAL_DONOR_WAVE1_PROOF_GATE,
  NETWORK_VISUAL_DONOR_WAVE1_STAMP,
  NETWORK_VISUAL_DONOR_WAVE1_SURFACES,
} from "./network-visual-donor-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("network visual-donor Wave 1 · Trust+Groups → Network directory", () => {
  it("pins design · frontend · honesty", () => {
    const design = "specs/backend/network-visual-donor-wave1-design-2026-12.md";
    const spec = "docs/frontend-spec-network-visual-donor-wave1.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("L-DONOR-VISUAL");
    expect(readText(design)).toContain("Trust + Groups");
    expect(readText(spec)).toContain("verify:network-visual-donor-wave1");
    expect(readText(spec)).toContain("product-door-tab-network");
    expect(readText(spec)).toContain("remaster-ui-north-star-2026-12.md");
    expect(NETWORK_VISUAL_DONOR_WAVE1).toBe(true);
    expect(NETWORK_VISUAL_DONOR_WAVE1_PASS_INVENT).toBe(false);
    expect(NETWORK_VISUAL_DONOR_WAVE1_MAIN_SHELL_DUMP).toBe(false);
    expect(NETWORK_VISUAL_DONOR_WAVE1_INVENT_AESTHETIC).toBe(false);
    expect(NETWORK_VISUAL_DONOR_WAVE1_NAMED_ASK).toBe("network visual-donor Wave 1");
    expect(NETWORK_VISUAL_DONOR_WAVE1_PROOF_GATE).toBe("verify:network-visual-donor-wave1");
    expect(NETWORK_VISUAL_DONOR_WAVE1_OWNER).toContain("NetworkDoor");
    expect(NETWORK_VISUAL_DONOR_WAVE1_STAMP).toBe("nvd1");
    expect(NETWORK_VISUAL_DONOR_WAVE1_SURFACES).toContain("network-door--nvd1");
    expect(NETWORK_DIRECTORY_SCOPES.map((row) => row.id)).toEqual([
      "people",
      "groups",
      "discovery",
      "invitations",
      "blocked",
      "manage",
    ]);
  });

  it("wires rail · NetworkDoor · directory chrome · deep-link remap", () => {
    const doors = readText("apps/desktop-ui/src/product/ProductDoors.tsx");
    expect(doors).toContain('"network"');
    expect(doors).not.toContain('"trust"');
    expect(doors).not.toContain('"groups"');
    expect(doors).toContain("props.network");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("NetworkDoor");
    expect(home).toContain("network={doorNodes.network}");
    expect(home).toContain('openNetwork("people")');
    expect(home).toContain('openNetwork("groups")');
    expect(home).not.toMatch(/from ["']@\/app\/features/);

    const network = readText("apps/desktop-ui/src/network/NetworkDoor.tsx");
    expect(network).toContain("network-door--nvd1");
    expect(network).toContain("NetworkDirectoryChromeSurface");
    expect(network).toContain("TrustDoor");
    expect(network).toContain("GroupsDoor");
    expect(network).not.toMatch(/from ["']@\/app\/features/);

    const chrome = readText("apps/desktop-ui/src/donor/NetworkDirectoryChromeSurface.tsx");
    expect(chrome).toContain("network-directory-chrome");
    expect(chrome).toContain("network-action-add");
    expect(chrome).toContain("network-action-create-group");
    expect(chrome).toContain("network-action-join");
    expect(chrome).not.toMatch(/from ["']@\/app\/features/);

    const icon = readText("apps/desktop-ui/src/donor/ShellNavIcon.tsx");
    expect(icon).toContain('"network"');
    expect(icon).not.toContain('"trust"');
    expect(icon).not.toContain('"groups"');

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("network-door--nvd1");
    expect(css).toContain("network-directory-chrome");
    expect(css).toContain("network-directory-tab--active");

    const en = readText("apps/desktop-ui/src/i18n/locales/en.json");
    expect(en).toContain('"doors.network": "Network"');
    expect(en).not.toContain('"doors.trust"');
    expect(en).not.toContain('"doors.groups"');
  });
});
