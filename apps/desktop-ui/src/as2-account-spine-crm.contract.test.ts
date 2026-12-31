import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  ACCOUNT_SPINE_CRM_AS2,
  ACCOUNT_SPINE_CRM_AS2_CONTINUITY_PASS_INVENT,
  ACCOUNT_SPINE_CRM_AS2_GA_CLAIMABLE_INVENT,
  ACCOUNT_SPINE_CRM_AS2_INVENT_CONTACTS,
  ACCOUNT_SPINE_CRM_AS2_MAIN_SHELL_DUMP,
  ACCOUNT_SPINE_CRM_AS2_NAMED_ASK,
  ACCOUNT_SPINE_CRM_AS2_OWNER,
  ACCOUNT_SPINE_CRM_AS2_PARENTS,
  ACCOUNT_SPINE_CRM_AS2_PASS_INVENT,
  ACCOUNT_SPINE_CRM_AS2_PROOF_GATE,
  ACCOUNT_SPINE_CRM_AS2_SOFT_L3_INVENT,
  ACCOUNT_SPINE_CRM_AS2_STAMP,
  ACCOUNT_SPINE_CRM_PLANE_A_OPS,
  ACCOUNT_SPINE_CRM_PLANE_B_WIRE,
  evaluateAccountSpineCrmReadiness,
  resolveAccountSpineCrmPorts,
} from "./account-spine-crm-as2";
import type { TrustPorts } from "./trust/ports";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

const stubPorts = {} as TrustPorts;

describe("AS2 · Plane A CRM sole owner · invent false", () => {
  it("pins design · spec · tip · invent false · readiness", () => {
    const design = "specs/backend/as2-account-spine-crm-design-2026-12.md";
    const spec = "docs/frontend-spec-as2-account-spine-crm.md";
    const tip = "docs/handoffs/session-checkpoint-2026-12-13-as2-account-spine-crm.md";
    const law = "docs/program/account-spine-plane-a-law-2026-12.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("AS2");
    expect(readText(design)).toContain("Soft L3 invent");
    expect(readText(spec)).toContain("verify:as2-account-spine-crm");
    expect(readText(law)).toContain("AS2");
    expect(ACCOUNT_SPINE_CRM_AS2).toBe(true);
    expect(ACCOUNT_SPINE_CRM_AS2_PASS_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_CRM_AS2_SOFT_L3_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_CRM_AS2_CONTINUITY_PASS_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_CRM_AS2_GA_CLAIMABLE_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_CRM_AS2_INVENT_CONTACTS).toBe(false);
    expect(ACCOUNT_SPINE_CRM_AS2_MAIN_SHELL_DUMP).toBe(false);
    expect(ACCOUNT_SPINE_CRM_AS2_NAMED_ASK).toBe("AS2");
    expect(ACCOUNT_SPINE_CRM_AS2_PROOF_GATE).toBe("verify:as2-account-spine-crm");
    expect(ACCOUNT_SPINE_CRM_AS2_OWNER).toContain("account-spine-crm-as2");
    expect(ACCOUNT_SPINE_CRM_AS2_STAMP).toBe("as2");
    expect(ACCOUNT_SPINE_CRM_AS2_PARENTS).toContain("account-spine-as1");
    expect(ACCOUNT_SPINE_CRM_AS2_PARENTS).toContain("pp2-orphan-crm-clear");
    expect(ACCOUNT_SPINE_CRM_PLANE_A_OPS).toContain("listEdges");
    expect(ACCOUNT_SPINE_CRM_PLANE_A_OPS).toContain("clearResidueOnIdentityRecreate");
    expect(ACCOUNT_SPINE_CRM_PLANE_B_WIRE).toContain("soft_l3_session");
    const ready = evaluateAccountSpineCrmReadiness();
    expect(ready.as2).toBe(true);
    expect(ready.pp2Child).toBe(true);
    expect(ready.planeACrmOwner).toBe(true);
    expect(ready.softL3Invent).toBe(false);
    expect(ready.inventContacts).toBe(false);
  });

  it("resolve stamps planeACrmOwner · lab vs native", () => {
    const lab = resolveAccountSpineCrmPorts({
      isNativeRuntime: false,
      forceLabStubs: true,
      labPorts: stubPorts,
      nativePorts: { ...stubPorts, listEdges: async () => [] } as TrustPorts,
    });
    expect(lab.planeACrmOwner).toBe(true);
    expect(lab.stamp).toBe("as2");
    expect(lab.source).toBe("lab");
    expect(lab.ports).toBe(stubPorts);

    const native = resolveAccountSpineCrmPorts({
      isNativeRuntime: true,
      forceLabStubs: false,
      labPorts: stubPorts,
      nativePorts: stubPorts,
    });
    expect(native.planeACrmOwner).toBe(true);
    expect(native.source).toBe("native");
  });

  it("wires App resolve · create clear · TrustDoor stamp · package · rule", () => {
    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(app).toContain("resolveAccountSpineCrmPorts");
    expect(app).not.toContain("resolveDesktopUiTrustPorts");

    const unlock = readText("apps/desktop-ui/src/auth/vite-passphrase-device-unlock.ts");
    expect(unlock).toContain("clearAccountSpineCrmOnIdentityRecreate");

    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain("ACCOUNT_SPINE_CRM_AS2_STAMP");
    expect(door).toContain("data-as2");

    const as1 = readText("apps/desktop-ui/src/account-spine-as1.ts");
    expect(as1).toContain("ACCOUNT_SPINE_CRM_AS2_STAMP");

    const rule = readText(".cursor/rules/account-spine-plane-a.mdc");
    expect(rule).toContain("AS2");
    expect(rule).toContain("Plane A CRM");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:as2-account-spine-crm");
  });
});
