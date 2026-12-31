import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const REPO = join(__dirname, "..", "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("MP3i keys/query contract", () => {
  it("design locks query device-list · Olm Pass not claimed · live parked", () => {
    const design = readText("specs/backend/matrix-mp3i-keys-query-device-list-design-2026-11.md");
    expect(design).toContain("keys/query");
    expect(design).toContain("olmClaimable");
    expect(design).toMatch(/Olm Pass/);
    expect(design).toContain("PARKED");
    expect(design).toContain("cross-signing");
  });

  it("cs + pick helpers owned under desktop-ui/matrix", () => {
    const client = readText("apps/desktop-ui/src/matrix/matrix-cs-client.ts");
    const query = readText("apps/desktop-ui/src/matrix/crypto/matrix-keys-query.ts");
    expect(client).toContain("matrixQueryKeys");
    expect(client).toContain("/keys/query");
    expect(query).toContain("pickQueriedDevices");
    expect(query).toContain("pickFirstQueriedDevice");
    expect(query).not.toContain("@/app/features");
  });
});
