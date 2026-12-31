/**
 * U1 / PHASE-UI-DONOR — messenger visual donor extract Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed · MainShell dump not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  U1_DONOR_MAP_PATH,
  U1_DONOR_SIDEBAR_PATH,
  U1_FROM_D0_NEXT,
  U1_NEXT_CUT_ID,
  U1_ROW_MAP_FROM_REMASTER_PORTS,
  U1_SHELL_LAYOUT_DONOR_BODY,
  U1_SHELL_LAYOUT_PATH,
  U1_SIDEBAR_LIST_CHROME_DONOR,
  U1_UI_DONOR_MESSENGER_VISUAL_EXTRACT_TIP,
  U1_WIRED_INTO_PRIVATE_TRUST_HOME,
} from "./u1-ui-donor-messenger-visual-extract";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const FORBIDDEN_FEATURES_IMPORT = /from\s+["']@\/app\/features/;

describe("U1 UI donor messenger visual extract", () => {
  it("pins design · shell body · sidebar chrome · row map · wire · NEXT U2 · Tor refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u1-ui-donor-messenger-visual-extract-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U1");
    expect(design).toContain("SidebarListChromeView");
    expect(design).toContain("MessengerShellLayout");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/MainShell dump\s*\*\*Pass\*\*/);

    const shell = readFileSync(join(REPO_ROOT, U1_SHELL_LAYOUT_PATH), "utf8");
    expect(shell).toContain("messenger-shell-layout-body");
    expect(shell).toContain("data-u1-donor");
    expect(shell).toContain("messenger-shell-layout-copy-copy");
    expect(shell).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    const sidebar = readFileSync(join(REPO_ROOT, U1_DONOR_SIDEBAR_PATH), "utf8");
    expect(existsSync(join(REPO_ROOT, U1_DONOR_SIDEBAR_PATH))).toBe(true);
    expect(sidebar).toContain("SidebarListChromeView");
    expect(sidebar).toContain("donor-sidebar-list-chrome");
    expect(sidebar).not.toMatch(FORBIDDEN_FEATURES_IMPORT);
    expect(sidebar).not.toContain("useIdentity");
    expect(sidebar).not.toContain("MessagingProvider");

    const mapMod = readFileSync(join(REPO_ROOT, U1_DONOR_MAP_PATH), "utf8");
    expect(mapMod).toContain("mapPrivateTrustRowToConversationViewProps");
    expect(mapMod).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("SidebarListChromeView");
    expect(home).toContain("mapPrivateTrustRowToConversationViewProps");
    expect(home).toContain("../donor");
    expect(home).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    expect(U1_UI_DONOR_MESSENGER_VISUAL_EXTRACT_TIP).toBe(true);
    expect(U1_SHELL_LAYOUT_DONOR_BODY).toBe(true);
    expect(U1_SIDEBAR_LIST_CHROME_DONOR).toBe(true);
    expect(U1_ROW_MAP_FROM_REMASTER_PORTS).toBe(true);
    expect(U1_WIRED_INTO_PRIVATE_TRUST_HOME).toBe(true);
    expect(U1_FROM_D0_NEXT).toBe("U1");
    expect(U1_NEXT_CUT_ID).toBe("U2");
  });
});
