import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const REPO = join(__dirname, "..", "..", "..", "..");

const readText = (rel: string): string => (
  readFileSync(join(REPO, rel), "utf8")
);

describe("MP3f Olm CS to-device contract", () => {
  it("design locks sendToDevice + harness OTK honesty · Olm Pass not claimed", () => {
    const design = readText("specs/backend/matrix-mp3f-olm-cs-to-device-design-2026-11.md");
    expect(design).toContain("sendToDevice");
    expect(design).toContain("otkSource");
    expect(design).toContain("olmClaimable");
    expect(design).toMatch(/Olm Pass/);
  });

  it("cs client + soak owned under desktop-ui/matrix", () => {
    const client = readText("apps/desktop-ui/src/matrix/matrix-cs-client.ts");
    const soak = readText("apps/desktop-ui/src/matrix/mp3f-olm-cs-to-device-soak.ts");
    expect(client).toContain("matrixSendToDevice");
    expect(client).toContain("matrixSyncToDevice");
    expect(client).toContain("extractOlmPrekeyBodyFromToDeviceContent");
    expect(soak).toContain("runMp3fOlmCsToDeviceSoak");
    expect(soak).toContain("olmClaimable: false");
    expect(soak).toContain("otkSourceHarnessExport");
    expect(soak).toContain("single_session_self_todevice");
    expect(soak).toContain("dual_login");
    expect(soak).not.toContain("@/app/features");
  });
});
