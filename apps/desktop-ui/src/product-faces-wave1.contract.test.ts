import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  DISCOVERY_SURFACES,
  PRODUCT_FACES_WAVE1,
  PRODUCT_FACES_WAVE1_INVENT_AESTHETIC,
  PRODUCT_FACES_WAVE1_MAIN_SHELL_DUMP,
  PRODUCT_FACES_WAVE1_MULTI_PROFILE_PASS,
  PRODUCT_FACES_WAVE1_NAMED_ASK,
  PRODUCT_FACES_WAVE1_OWNER,
  PRODUCT_FACES_WAVE1_PASS_INVENT,
  PRODUCT_FACES_WAVE1_PROOF_GATE,
  PRODUCT_FACES_WAVE1_RELAY_DISCOVERY_PASS,
  PRODUCT_FACES_WAVE1_STAMP,
  PRODUCT_FACES_WAVE1_SURFACES,
  extractHexPubkeyCandidate,
} from "./product-faces-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("product faces Wave 1 · Discovery · invite · profiles picker", () => {
  it("pins design · frontend · honesty", () => {
    const design = "specs/backend/product-faces-wave1-design-2026-12.md";
    const spec = "docs/frontend-spec-product-faces-wave1.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("L-DONOR-VISUAL");
    expect(readText(design)).toContain("Chrome-like");
    expect(readText(spec)).toContain("verify:product-faces-wave1");
    expect(readText(spec)).toContain("product-door-tab-search");
    expect(readText(spec)).toContain("remaster-ui-north-star-2026-12.md");
    expect(PRODUCT_FACES_WAVE1).toBe(true);
    expect(PRODUCT_FACES_WAVE1_PASS_INVENT).toBe(false);
    expect(PRODUCT_FACES_WAVE1_MAIN_SHELL_DUMP).toBe(false);
    expect(PRODUCT_FACES_WAVE1_INVENT_AESTHETIC).toBe(false);
    expect(PRODUCT_FACES_WAVE1_RELAY_DISCOVERY_PASS).toBe(false);
    expect(PRODUCT_FACES_WAVE1_MULTI_PROFILE_PASS).toBe(true);
    expect(PRODUCT_FACES_WAVE1_NAMED_ASK).toBe("product faces Wave 1");
    expect(PRODUCT_FACES_WAVE1_PROOF_GATE).toBe("verify:product-faces-wave1");
    expect(PRODUCT_FACES_WAVE1_OWNER).toContain("DiscoveryDoor");
    expect(PRODUCT_FACES_WAVE1_STAMP).toBe("pfw1");
    expect(PRODUCT_FACES_WAVE1_SURFACES).toContain("profiles-picker--pfw1");
    expect(DISCOVERY_SURFACES.map((row) => row.id)).toEqual([
      "everything",
      "add_friend",
      "communities",
    ]);
    expect(extractHexPubkeyCandidate("a".repeat(64))).toBe("a".repeat(64));
  });

  it("wires Discovery · invite composer · profiles picker · no features dump", () => {
    const doors = readText("apps/desktop-ui/src/product/ProductDoors.tsx");
    expect(doors).toContain('"search"');
    expect(doors).toContain("props.search");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("DiscoveryDoor");
    expect(home).toContain("search={doorNodes.search}");
    expect(home).not.toMatch(/from ["']@\/app\/features/);

    const discovery = readText("apps/desktop-ui/src/discovery/DiscoveryDoor.tsx");
    expect(discovery).toContain("discovery-door--pfw1");
    expect(discovery).toContain("InvitationComposerDialog");
    expect(discovery).toContain("runDiscoverySearch");
    expect(discovery).toContain("vanity_unresolved");
    expect(discovery).not.toMatch(/from ["']@\/app\/features/);

    const invite = readText("apps/desktop-ui/src/trust/InvitationComposerDialog.tsx");
    expect(invite).toContain("InvitationComposerSurface");
    expect(invite).toContain("sendTrustRequest");
    expect(invite).not.toMatch(/from ["']@\/app\/features/);

    const picker = readText("apps/desktop-ui/src/profiles/ProfilesPickerDoor.tsx");
    expect(picker).toContain("ProfilesPickerSurface");
    expect(picker).toContain("profiles-picker--pfw1");
    expect(picker).toContain("createPortal");
    expect(picker).toContain("closeOnSuccess");
    expect(picker).not.toMatch(/from ["']@\/app\/features/);

    const boot = readText("apps/desktop-ui/src/shell/desktop-window-boot.ts");
    expect(boot).toContain("windowRevealCurrent");
    expect(boot).toContain("revealSecondaryDesktopUiWindowIfNeeded");
    const main = readText("apps/desktop-ui/src/main.tsx");
    expect(main).toContain("revealSecondaryDesktopUiWindowIfNeeded");
    expect(main).toContain("resolveDesktopUiBootProfileId");
    const pickerSurface = readText("apps/desktop-ui/src/donor/ProfilesPickerSurface.tsx");
    expect(pickerSurface).toContain("Who's using Obscur?");
    expect(pickerSurface).toContain("Advanced profile management");

    const chip = readText("apps/desktop-ui/src/shell/TitleBarProfileChip.tsx");
    expect(chip).toContain("ProfilesPickerDoor");
    expect(chip).toContain("titlebar-profiles-manage");

    const network = readText("apps/desktop-ui/src/network/NetworkDoor.tsx");
    expect(network).toContain("network-search-handoff");
    expect(network).toContain("onOpenGlobalSearch");
    expect(network).toContain('scope === "discovery"');
    expect(network).not.toContain("<DiscoveryDoor");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("discovery-door--pfw1");
    expect(css).toContain("invitation-composer-overlay");
    expect(css).toContain("profiles-picker-card--add");
    expect(css).toMatch(/\.profiles-picker-card\s*\{[^}]*border:\s*1px solid/s);
    expect(css).toContain("profiles-picker-overlay");
    expect(css).toContain("profiles-picker-overlay--seamless");
    const pickerDoor = readText("apps/desktop-ui/src/profiles/ProfilesPickerDoor.tsx");
    expect(pickerDoor).toContain("resolveProfilesPickerFace");
    expect(pickerDoor).toContain("profiles-picker-overlay--seamless");
    const surface = readText("apps/desktop-ui/src/donor/ProfilesPickerSurface.tsx");
    expect(surface).toContain("AvatarImage");
    expect(surface).toContain("avatarUrl");
    expect(css).toMatch(/\.profiles-picker-overlay[\s\S]*?top:\s*3rem/);
    expect(css).toMatch(/\.profiles-picker-overlay-panel[\s\S]*?box-shadow:\s*none/);
    expect(css).toContain("z-index: 13050");

    const en = readText("apps/desktop-ui/src/i18n/locales/en.json");
    expect(en).toContain('"doors.search": "Search"');

    const icon = readText("apps/desktop-ui/src/donor/ShellNavIcon.tsx");
    expect(icon).toContain('"search"');
  });
});
