import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const REPO = join(__dirname, "..", "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("MP3h Olm CS stack contract", () => {
  it("design parks live · composes upload+claim+sendToDevice · Olm Pass not claimed", () => {
    const design = readText("specs/backend/matrix-mp3h-olm-cs-stack-l1-close-design-2026-11.md");
    expect(design).toContain("upload");
    expect(design).toContain("claim");
    expect(design).toContain("sendToDevice");
    expect(design).toContain("PARKED");
    expect(design).toMatch(/Olm Pass/);
  });

  it("stack test exists under desktop-ui/matrix", () => {
    const stack = readText("apps/desktop-ui/src/matrix/mp3h-olm-cs-stack-ports.test.ts");
    expect(stack).toContain("matrixUploadKeys");
    expect(stack).toContain("matrixClaimKeys");
    expect(stack).toContain("matrixSendToDevice");
    expect(stack).toContain("shareRoomKeyViaOlm");
    expect(stack).not.toContain("@/app/features");
  });
});
