import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const REPO = join(__dirname, "..", "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("MP3k session keys publish contract", () => {
  it("design locks auto publish after login · Olm Pass not claimed", () => {
    const design = readText("specs/backend/matrix-mp3k-session-keys-publish-design-2026-11.md");
    expect(design).toContain("publishMatrixSessionDeviceKeys");
    expect(design).toContain("loginAccessToken");
    expect(design).toContain("olmClaimable");
    expect(design).toMatch(/Olm Pass/);
  });

  it("ports + door + helper owned under desktop-ui/matrix", () => {
    const ports = readText("apps/desktop-ui/src/matrix/matrix-ports.ts");
    const helper = readText("apps/desktop-ui/src/matrix/matrix-keys-session-publish.ts");
    const door = readText("apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx");
    expect(ports).toContain("publishDeviceKeys");
    expect(ports).toContain("getLastKeysPublishResult");
    expect(ports).toContain("afterLoginPublish");
    expect(helper).toContain("publishMatrixSessionDeviceKeys");
    expect(door).toContain("keysStatusSuffix");
    expect(door).toContain("≠ Olm Pass");
    expect(helper).not.toContain("@/app/features");
  });
});
