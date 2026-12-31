import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runRemasterMultipartyWireSoak } from "./groups/remaster-multiparty-wire";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5m multiparty remaster wire contract", () => {
  it("design locks remaster wire · Pass not claimed", () => {
    const design = readText("specs/backend/r5m-multiparty-remaster-wire-design-2026-11.md");
    expect(design).toContain("remaster");
    expect(design).toContain("multipartySyncClaimable false");
    expect(design).toMatch(/Pass not claimed|not claimed/i);
    expect(design).toContain("createRemasterMultipartyWire");
  });

  it("App lab binds remaster multiparty wire · Groups mounts honesty panel", () => {
    const app = readText("apps/desktop-ui/src/App.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const panel = readText("apps/desktop-ui/src/groups/MultipartySyncHonestyPanel.tsx");
    expect(app).toContain("createRemasterMultipartyWire");
    expect(app).toContain("multipartyWire={remasterMultipartyWire}");
    expect(door).toContain("MultipartySyncHonestyPanel");
    expect(panel).toContain("data-multiparty-sync-claimable=\"false\"");
    expect(panel).toContain("Pass not claimed");
    expect(app).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("wire soak never flips multipartySyncClaimable", async () => {
    const result = await runRemasterMultipartyWireSoak();
    expect(result.ok).toBe(true);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
