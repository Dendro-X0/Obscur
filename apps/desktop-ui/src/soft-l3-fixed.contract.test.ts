import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  softL3ContactMarketingClaimable,
  softL3DualDeviceMeshL2Met,
  softL3FixedMarketingClaimable,
} from "./trust/soft-l3-dual-device-l2";
import {
  evaluateSoftL3FixedReadiness,
  remasterSoftL3FixedReadinessInput,
} from "./trust/soft-l3-fixed-readiness";
import {
  SL3F_B4_SCHEDULE_SOAK_PATH,
  SL3F_LOCAL_L2_SOAK_PATH,
  SL3F_MESH_GATES_SOAK_PATH,
  SL3F_PEER_DEMOTE_SOAK_PATH,
  SL3F_STICKY_SOAK_PATH,
  SL3F_VISUAL_STAMP,
} from "./trust/soft-l3-fixed-budgets";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("Soft L3 Fixed · Landed L1 wire matrix (≠ Pass invent)", () => {
  it("design marks Landed · F1–F5 · mesh L2 owed · Pass invent closed", () => {
    const design = readText("specs/backend/soft-l3-fixed-design-2026-11.md");
    expect(design).toContain("Landed");
    expect(design).toContain("F1");
    expect(design).toContain("F5");
    expect(design).toContain("verify:soft-l3-fixed");
    expect(design).toContain("softL3FixedMarketingClaimable");
    expect(design).toContain("dualDeviceSoftL3L2Pass");
    expect(design).toContain("≠ Pass invent");
    expect(design).toContain(SL3F_STICKY_SOAK_PATH);
    expect(design).toContain(SL3F_PEER_DEMOTE_SOAK_PATH);
    expect(design).toContain(SL3F_LOCAL_L2_SOAK_PATH);
    expect(design).toContain(SL3F_MESH_GATES_SOAK_PATH);
    expect(design).toContain(SL3F_B4_SCHEDULE_SOAK_PATH);
  });

  it("F1 readiness defaults: sticky met · mesh L2 owed · fixedClaimable false", () => {
    const readiness = evaluateSoftL3FixedReadiness(remasterSoftL3FixedReadinessInput());
    expect(readiness.fixedClaimable).toBe(false);
    expect(readiness.criteria.find((c) => c.id === "crm_sticky")?.state).toBe("met");
    expect(readiness.criteria.find((c) => c.id === "peer_demote_notify")?.state).toBe("met");
    expect(readiness.criteria.find((c) => c.id === "pending_reconnect")?.state).toBe("met");
    expect(readiness.criteria.find((c) => c.id === "dual_device_soft_l3_l2")?.state).toBe("owed");
  });

  it("F2 mesh L2 gates · LocalPass refused · marketing needs Fixed flag", () => {
    expect(softL3DualDeviceMeshL2Met(null)).toBe(false);
    expect(softL3DualDeviceMeshL2Met({
      verdict: "LocalPass",
      dualDeviceSoftL3L2Pass: true,
    })).toBe(false);
    expect(softL3FixedMarketingClaimable({
      verdict: "Pass",
      dualDeviceSoftL3L2Pass: true,
      softL3FixedClaimable: false,
    })).toBe(false);
    const meshGates = readText(SL3F_MESH_GATES_SOAK_PATH);
    const local = readText(SL3F_LOCAL_L2_SOAK_PATH);
    expect(meshGates).toContain("softL3DualDeviceMeshL2Met");
    expect(meshGates).toContain("softL3FixedMarketingClaimable");
    expect(local).toMatch(/LocalPass|dualDeviceSoftL3L2Pass|local/i);
  });

  it("F3 Fixed vs contact Pass separation · refuse cross-claim", () => {
    const contactOnly = {
      verdict: "Pass" as const,
      softL3ContactDualDeviceL2Pass: true,
      softL3ContactClaimable: true,
      dualDeviceSoftL3L2Pass: false,
      softL3FixedClaimable: false,
    };
    expect(softL3ContactMarketingClaimable(contactOnly)).toBe(true);
    expect(softL3DualDeviceMeshL2Met(contactOnly)).toBe(false);
    expect(softL3FixedMarketingClaimable(contactOnly)).toBe(false);

    const panel = readText("apps/desktop-ui/src/trust/SoftL3FixedReadinessPanel.tsx");
    const contact = readText("apps/desktop-ui/src/trust/SoftL3ContactReadinessPanel.tsx");
    expect(panel).toContain("softL3FixedMarketingClaimable");
    expect(contact).toContain("softL3ContactMarketingClaimable");
    expect(panel).not.toContain("softL3ContactMarketingClaimable");
    expect(contact).not.toContain("softL3FixedMarketingClaimable");
  });

  it("F4 B4 schedule honesty · LabReadiness ≠ Fixed Pass", () => {
    const b4 = readText(SL3F_B4_SCHEDULE_SOAK_PATH);
    const soak = readText("apps/desktop-ui/src/trust/b4-mesh-soft-l3-schedule-l2-soak.ts");
    expect(b4).toContain("LabReadiness");
    expect(b4).toContain("softL3PassClaimable");
    expect(soak).toContain("g4DualDeviceMeshL2: false");
    expect(soak).toContain("softL3PassClaimable: false");
    expect(soak).toContain("honestyNotSoftL3Invent");
  });

  it("F5 closed this tip · stamp + sticky/demote soaks · no MainShell · verify wired", () => {
    const panel = readText("apps/desktop-ui/src/trust/SoftL3FixedReadinessPanel.tsx");
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    const sticky = readText(SL3F_STICKY_SOAK_PATH);
    const demote = readText(SL3F_PEER_DEMOTE_SOAK_PATH);
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(panel).toContain(`data-obscur-visual={SL3F_VISUAL_STAMP}`);
    expect(SL3F_VISUAL_STAMP).toBe("sl3f");
    expect(panel).toContain("Soft L3 invent not claimed");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
    expect(door).toContain("SoftL3FixedReadinessPanel");
    expect(sticky).toMatch(/unblock|sticky|no.?auto/i);
    expect(demote).toMatch(/demote|leave/i);
    expect(rootPkg).toContain("\"verify:soft-l3-fixed\"");
    expect(uiPkg).toContain("soft-l3-fixed.contract.test.ts");
  });
});
