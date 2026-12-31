import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  evaluatePackagedDemoReadiness,
  remasterPackagedDemoReadinessInput,
} from "./shell/packaged-demo-readiness";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("D1 packaged demo readiness contract", () => {
  it("design locks L1 · packagedDemoClaimable false", () => {
    const design = readText("specs/backend/d1-packaged-demo-readiness-design-2026-11.md");
    expect(design).toContain("packagedDemoClaimable false");
    expect(design).toContain("evaluatePackagedDemoReadiness");
    expect(design).toMatch(/Pass not claimed|not claimed/i);
  });

  it("App binds core-ops demo wires · demo face · no MainShell", () => {
    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(app).toContain("evaluateRemasterDemoFace");
    expect(app).toContain("createRemasterFileTransferWire");
    expect(app).toContain("createRemasterMultipartyWire");
    expect(app).toContain("casBlobTransport=");
    expect(app).toContain("data-demo-face=");
    expect(app).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("SFU session + Tor/DHT unsupported present in tree", () => {
    const sfu = readText("apps/desktop-ui/src/voice/sfu-ports.ts");
    const coreOps = readText("specs/backend/core-ops-acceleration-charter-2026-11.md");
    expect(sfu).toContain("setVideoAttached");
    expect(sfu).toContain("sfuVideoClaimable: false");
    expect(coreOps).toMatch(/unsupported this release/i);
  });

  it("evaluator flips packagedDemoClaimable only with operatorReleaseExePass (#2087)", () => {
    const claimed = evaluatePackagedDemoReadiness(remasterPackagedDemoReadinessInput());
    expect(claimed.packagedDemoClaimable).toBe(true);
    expect(claimed.coreOpsReady).toBe(true);
    const lab = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({ operatorReleaseExePass: false }),
    );
    expect(lab.packagedDemoClaimable).toBe(false);
    expect(lab.coreOpsReady).toBe(true);
  });
});
