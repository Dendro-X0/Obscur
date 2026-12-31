import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { createLabSfuPorts } from "./voice/sfu-ports";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5j M3 SFU L1 health + ACL contract", () => {
  it("design locks L1 only · Pass not claimed · N≤8", () => {
    const design = readText("specs/backend/r5j-m3-sfu-l1-health-acl-design-2026-11.md");
    expect(design).toContain("SFU");
    expect(design).toContain("join ACL");
    expect(design).toContain("sfuVideoClaimable false");
    expect(design).toMatch(/Pass not claimed|not claimed/i);
    expect(design).toContain("N≤8");
  });

  it("lab ports never flip sfuVideoClaimable", () => {
    const sfu = createLabSfuPorts({ operatorUrl: "https://sfu.example.local" });
    sfu.setAcceptedMembers(["aa".repeat(32), "bb".repeat(32)]);
    sfu.openRoom("r");
    sfu.join("aa".repeat(32));
    expect(sfu.getStatus().sfuVideoClaimable).toBe(false);
  });

  it("wires SfuHonestyPanel into SettingsDoor Calls · no MainShell", () => {
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const panel = readText("apps/desktop-ui/src/voice/SfuHonestyPanel.tsx");
    expect(settings).toContain("SfuHonestyPanel");
    expect(panel).toContain("data-sfu-video-claimable=\"false\"");
    expect(panel).toContain("SFU video Pass not claimed");
    expect(settings).not.toMatch(/MainShell|@\/app\/features/);
  });
});
