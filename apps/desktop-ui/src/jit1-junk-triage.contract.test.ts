import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("JIT1 Junk / Requests triage · Soft L3 invent not claimed", () => {
  it("donor chrome exposes Chats · Requests · Junk equal-weight tabs", () => {
    const chrome = readText("apps/desktop-ui/src/donor/SidebarListChromeView.tsx");
    expect(chrome).toContain('SidebarListChromeTab = "chats" | "requests" | "junk"');
    expect(chrome).toContain('data-testid="donor-sidebar-tab-junk"');
    expect(chrome).toContain('data-obscur-visual="jit1"');
  });

  it("wires PrivateTrustHome triage lanes to Trust CRM · ≠ invent Pass", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("TriageInboxView");
    expect(home).toContain("partitionTrustSidebarEdges");
    expect(home).toContain("filterConversationsForChatsLane");
    expect(home).toContain("junkUnread={trustSidebarLanes.junk.length}");
    expect(home).toContain('variant={sidebarListTab}');
    expect(home).not.toMatch(/from ["']@\/app\/features/);
  });

  it("keeps lane helpers + triage face on disk", () => {
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/private-trust/trust-sidebar-lanes.ts"))).toBe(true);
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/TriageInboxView.tsx"))).toBe(true);
    const lanes = readText("apps/desktop-ui/src/private-trust/trust-sidebar-lanes.ts");
    expect(lanes).toContain("TRUST_JUNK_LANE_STATES");
    expect(lanes).toContain("blocked");
    expect(lanes).toContain("pending");
  });
});
