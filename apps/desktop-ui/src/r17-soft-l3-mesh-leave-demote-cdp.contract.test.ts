import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R17 Soft L3 mesh leave→demote CDP automation", () => {
  it("pins design + frontend spec · Soft L3 Fixed not claimed", () => {
    const design = readText("specs/backend/r17-soft-l3-mesh-leave-demote-cdp-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r17-soft-l3-mesh-leave-demote-cdp.md");
    const r9c = readText("specs/backend/r9c-soft-l3-dual-device-l2-design-2026-11.md");
    expect(design).toContain("verify:r17");
    expect(design).toContain("Soft L3 Fixed");
    expect(design).toContain("not** claimed");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(design).toContain("r17-soft-l3-mesh-leave-demote-cdp.mjs");
    expect(spec).toContain("trust-door");
    expect(spec).toContain("product-door-tab-network");
    expect(r9c).toContain("R17");
  });

  it("wires soak → R17 CDP probe without inventing Pass", () => {
    const soak = readText("scripts/r9c-soft-l3-dual-device-l2-soak.mjs");
    const probe = readText("scripts/lib/r17-soft-l3-mesh-leave-demote-cdp.mjs");
    expect(soak).toContain("runSoftL3MeshLeaveDemoteCdpProbe");
    expect(soak).toContain("automationHarnessReady");
    expect(soak).toContain("remasterTrustDoorBoth");
    expect(soak).toContain("softL3FixedClaimable: false");
    expect(probe).toContain("connectOverCDP");
    expect(probe).toContain("dualDeviceSoftL3L2Pass: false");
    expect(probe).toContain("softL3FixedClaimable: false");
    expect(probe).toContain("pickAppPageFromBrowser");
    expect(probe).not.toContain("@/app/features");
  });

  it("soak without env exits Blocked (3) with automationHarnessReady", () => {
    const result = spawnSync(
      process.execPath,
      [join(REPO_ROOT, "scripts/r9c-soft-l3-dual-device-l2-soak.mjs")],
      {
        cwd: REPO_ROOT,
        env: {
          ...process.env,
          OBSCUR_SOFT_L3_DUAL_CDP: "",
        },
        encoding: "utf8",
      },
    );
    expect(result.status).toBe(3);
    const latest = readText("docs/handoffs/r9c-soft-l3-dual-device-l2-soak-latest.json");
    expect(latest).toContain('"verdict": "Blocked"');
    expect(latest).toContain('"automationHarnessReady": true');
    expect(latest).toContain('"dualDeviceSoftL3L2Pass": false');
    expect(latest).toContain('"softL3FixedClaimable": false');
    expect(latest).toContain("remaster TrustDoor alone equals Soft L3 Fixed");
  });
});
