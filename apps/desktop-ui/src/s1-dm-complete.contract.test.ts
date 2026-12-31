import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  S1_DUAL_PROFILE_SOAK_PATH,
  S1_THREAD_PAGE_LIMIT,
  S1_VISUAL_STAMP,
} from "./private-trust/s1-dm-budgets";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("S1 DM complete · Landed L1 wire matrix", () => {
  it("design marks Landed · slices · dual-profile soak path · no invent Pass", () => {
    const design = readText("specs/backend/s1-dm-complete-design-2026-11.md");
    expect(design).toContain("Landed");
    expect(design).toContain("S1a");
    expect(design).toContain("S1e");
    expect(design).toContain("verify:s1-dm");
    expect(design).toContain("accepted ≠ delivered");
    expect(design).toMatch(/≠ .*invent|invent not claimed/);
    expect(design).toContain(S1_DUAL_PROFILE_SOAK_PATH);
  });

  it("S1a list · filter · unread · CRM seed on face", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("conversation-filter");
    expect(home).toContain("ensurePeerConversation");
    expect(home).toContain("conversationUnreadBadgeCount");
    expect(home).toContain("filter-empty");
    expect(home).not.toMatch(/from ["']@\/app\/features/);
  });

  it("S1b bounded thread page · load older", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const native = readText("apps/desktop-ui/src/private-trust/native-private-trust-ports.ts");
    const lab = readText("apps/desktop-ui/src/private-trust/lab-private-trust-ports.ts");
    expect(S1_THREAD_PAGE_LIMIT).toBe(200);
    expect(home).toContain("S1_THREAD_PAGE_LIMIT");
    expect(home).toContain("beforeReceivedAt");
    expect(home).toContain("loadOlderThread");
    expect(native).toContain("S1_THREAD_PAGE_LIMIT");
    expect(lab).toContain("S1_THREAD_PAGE_LIMIT");
  });

  it("S1c send honesty · accepted ≠ delivered", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const honesty = readText(
      "apps/desktop-ui/src/private-trust/chrome/format-public-relay-only-dm-status.ts",
    );
    const ports = readText("apps/desktop-ui/src/private-trust/ports.ts");
    expect(home).toContain("sendDm");
    expect(home).toContain("formatPublicRelayOnlyDmSendStatus");
    expect(honesty).toContain("Accepted by home (≠ delivered)");
    expect(ports).toContain("persistT3Inbound");
    expect(ports).toContain('deliveryStatus: "accepted" | "failed" | "pending"');
  });


  it("S1d unread/search matrix", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("markConversationRead");
    expect(home).toContain("markConversationUnread");
    expect(home).toContain("scrollMessageIntoView");
    expect(home).toContain("onOpenSearchHit");
  });

  it("S1e stamp + package verify + B3 soak artifact exists", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    const soak = readText(S1_DUAL_PROFILE_SOAK_PATH);
    // Stamp may share the root with stranger-first wave stamps (template concat).
    expect(home).toMatch(/data-obscur-visual=\{`\$\{S1_VISUAL_STAMP\}/);
    expect(S1_VISUAL_STAMP).toBe("s1");
    expect(rootPkg).toContain("\"verify:s1-dm\"");
    expect(uiPkg).toContain("s1-dm-complete.contract.test.ts");
    expect(soak).toMatch(/Pass|pass/);
  });
});
