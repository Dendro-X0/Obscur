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

describe("R9 Soft L3 hung-dial Fixed band", () => {
  it("pins R9 charter + R9a/R9c design · Soft L3 Fixed not claimed", () => {
    const band = readText("specs/backend/r9-soft-l3-hung-dial-fixed-band-charter-2026-11.md");
    const design = readText("specs/backend/r9a-soft-l3-peer-demote-notify-design-2026-11.md");
    const designC = readText("specs/backend/r9c-soft-l3-dual-device-l2-design-2026-11.md");
    const designD = readText("specs/backend/r9d-soft-l3-native-lifecycle-notify-design-2026-11.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(band).toContain("OPEN");
    expect(band).toContain("verify:r9");
    expect(band).toContain("Soft L3 Fixed **not** claimed");
    expect(band).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(design).toContain("connection_cancel");
    expect(design).toContain("Soft L3 Fixed not claimed");
    expect(designC).toContain("Local remaster peer-demote L2");
    expect(designC).toContain("Soft L3 Fixed not claimed");
    expect(designD).toContain("native TrustPorts");
    expect(designD).toContain("Soft L3 Fixed not claimed");
    expect(recovery).toContain("R9");
  });

  it("wires lifecycle notify + readiness without PWA feature imports", () => {
    const notify = readText("apps/desktop-ui/src/trust/trust-lifecycle-notify.ts");
    const lab = readText("apps/desktop-ui/src/trust/lab-trust-ports.ts");
    const native = readText("apps/desktop-ui/src/trust/native-trust-ports.ts");
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    const readiness = readText("apps/desktop-ui/src/trust/soft-l3-fixed-readiness.ts");
    const local = readText("apps/desktop-ui/src/trust/soft-l3-dual-device-l2-local.ts");
    expect(notify).toContain("TRUST_LIFECYCLE_PREFIX");
    expect(lab).toContain("lifecycleBus");
    expect(lab).toContain("publishLifecycle");
    expect(native).toContain("publishLifecycle");
    expect(lab).toContain("connection_block");
    expect(lab).toContain("connection_added");
    expect(native).toContain("decodeTrustLifecycle");
    expect(notify).toContain("connection_cancel");
    expect(notify).toContain("group_member_remove");
    expect(door).toContain("SoftL3FixedReadinessPanel");
    expect(door).not.toContain("@/app/features");
    expect(readiness).toContain("fixedClaimable");
    expect(readiness).toContain("dualDeviceSoftL3L2Pass: false");
    expect(local).toContain("softL3FixedClaimable: false");
  });

  it("Soft L3 mesh soak without env exits Blocked (3)", () => {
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
  });

  it("Soft L3 mesh soak with env but no CDP/relay exits Blocked (3)", () => {
    const result = spawnSync(
      process.execPath,
      [join(REPO_ROOT, "scripts/r9c-soft-l3-dual-device-l2-soak.mjs")],
      {
        cwd: REPO_ROOT,
        env: {
          ...process.env,
          OBSCUR_SOFT_L3_DUAL_CDP: "1",
          // Force unreachable endpoints so CI stays deterministic.
          OBSCUR_CDP_URL: "http://127.0.0.1:1",
          OBSCUR_CDP_B_URL: "http://127.0.0.1:2",
          OBSCUR_SOFT_L3_RELAY_HOST: "127.0.0.1",
          OBSCUR_SOFT_L3_RELAY_PORT: "1",
        },
        encoding: "utf8",
      },
    );
    expect(result.status).toBe(3);
    const latest = readText("docs/handoffs/r9c-soft-l3-dual-device-l2-soak-latest.json");
    expect(latest).toContain('"verdict": "Blocked"');
    expect(latest).toContain('"envFlagPresent": true');
    expect(latest).toContain('"automationHarnessReady": true');
    expect(latest).toContain('"cdpAReachable": false');
    expect(latest).toContain('"dualDeviceSoftL3L2Pass": false');
    expect(latest).toContain('"softL3FixedClaimable": false');
  });
});
