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

describe("R18 Soft L3 mesh leave→demote CDP steps", () => {
  it("pins design + frontend spec · Soft L3 Fixed not claimed", () => {
    const design = readText("specs/backend/r18-soft-l3-mesh-leave-demote-steps-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r18-soft-l3-mesh-leave-demote-steps.md");
    expect(design).toContain("verify:r18");
    expect(design).toContain("Soft L3 Fixed");
    expect(design).toContain("not** claimed");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(design).toContain("r18-soft-l3-mesh-leave-demote-steps.mjs");
    expect(spec).toContain("data-self-pubkey");
    expect(spec).toContain("trust-leave-");
  });

  it("wires TrustDoor self pubkey + R17 probe → R18 steps", () => {
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    const probe = readText("scripts/lib/r17-soft-l3-mesh-leave-demote-cdp.mjs");
    const steps = readText("scripts/lib/r18-soft-l3-mesh-leave-demote-steps.mjs");
    expect(door).toContain("data-self-pubkey={selfPubkey}");
    expect(door).not.toContain("@/app/features");
    expect(probe).toContain("attemptRemasterLeaveDemotePending");
    expect(probe).toContain("classifySoftL3MeshLeaveDemoteOutcome");
    expect(probe).toContain("leaveDemoteStepsReady");
    expect(steps).toContain("leaveTrustedPeer");
    expect(steps).toContain("sendTrustInvite");
    expect(steps).toContain("acceptPendingPeer");
    expect(steps).toContain("reconnectAcceptTrusted");
    expect(steps).toContain("softL3FixedClaimable: false");
  });

  it("classifySoftL3MeshLeaveDemoteOutcome never claims Fixed/contact without accept", async () => {
    const mod = await import(
      // Vitest can import the ESM helper via relative path from repo root
      "../../../scripts/lib/r18-soft-l3-mesh-leave-demote-steps.mjs"
    ) as {
      classifySoftL3MeshLeaveDemoteOutcome: (m: {
        softL3ExclusiveOpenBoth: boolean;
        peerDemoteOnLeave: boolean;
        pendingReconnectRequests: boolean;
        reconnectAcceptTrusted?: boolean;
      }) => {
        dualDeviceSoftL3L2Pass: boolean;
        softL3ContactDualDeviceL2Pass: boolean;
        softL3FixedClaimable: boolean;
        softL3ContactClaimable: boolean;
      };
    };
    const fail = mod.classifySoftL3MeshLeaveDemoteOutcome({
      softL3ExclusiveOpenBoth: false,
      peerDemoteOnLeave: true,
      pendingReconnectRequests: true,
    });
    expect(fail.dualDeviceSoftL3L2Pass).toBe(false);
    expect(fail.softL3FixedClaimable).toBe(false);

    const mesh = mod.classifySoftL3MeshLeaveDemoteOutcome({
      softL3ExclusiveOpenBoth: true,
      peerDemoteOnLeave: true,
      pendingReconnectRequests: true,
    });
    expect(mesh.dualDeviceSoftL3L2Pass).toBe(true);
    expect(mesh.softL3ContactDualDeviceL2Pass).toBe(false);
    expect(mesh.softL3FixedClaimable).toBe(false);
    expect(mesh.softL3ContactClaimable).toBe(false);

    const contact = mod.classifySoftL3MeshLeaveDemoteOutcome({
      softL3ExclusiveOpenBoth: true,
      peerDemoteOnLeave: true,
      pendingReconnectRequests: true,
      reconnectAcceptTrusted: true,
    });
    expect(contact.softL3ContactDualDeviceL2Pass).toBe(true);
    expect(contact.softL3ContactClaimable).toBe(false);
  });

  it("soak without env still Blocked with leaveDemoteStepsReady", () => {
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
    expect(latest).toContain('"leaveDemoteStepsReady": true');
    expect(latest).toContain('"dualDeviceSoftL3L2Pass": false');
    expect(latest).toContain('"softL3FixedClaimable": false');
  });
});
