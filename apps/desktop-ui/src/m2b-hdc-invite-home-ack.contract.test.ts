import fs from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

/**
 * M2b contract — design + soak pins.
 * ≠ Soft L3 Fixed · ≠ P4i Verified
 */

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, "../../..");

const readText = (rel: string): string => (
  fs.readFileSync(resolve(repoRoot, rel), "utf8")
);

describe("M2b H-dc invite home-ACK contract", () => {
  it("design pins home ACK laws and non-claims", () => {
    const design = readText("specs/backend/m2b-hdc-invite-home-ack-design-2026-11.md");
    expect(design).toContain("L-HOME-ACK");
    expect(design).toContain("accepted");
    expect(design).toContain("delivered");
    expect(design).toContain("Soft L3 Fixed");
    expect(design).toContain("m2b-hdc-invite-home-ack-soak.mjs");
  });

  it("lab TrustPorts optional deliverHomeEnvelope maps accepted", () => {
    const ports = readText("apps/desktop-ui/src/trust/lab-trust-ports.ts");
    expect(ports).toContain("deliverHomeEnvelope");
    expect(ports).toContain('deliveryStatus: "accepted"');
    expect(ports).toContain('deliveryStatus: "local_only"');
  });

  it("lab server auto-creates peer conversation on envelope POST", () => {
    const lab = readText("scripts/lib/private-dc-lab-server.mjs");
    expect(lab).toContain("peer-scoped trust invites");
    expect(lab).toContain('status: "accepted"');
  });

  it("soak script writes handoff artifact and refuses delivered claim", () => {
    const soak = readText("scripts/m2b-hdc-invite-home-ack-soak.mjs");
    expect(soak).toContain("m2b-hdc-invite-home-ack-soak-latest.md");
    expect(soak).toContain("accepted");
    expect(soak).toContain("delivered");
    expect(soak).toContain("/v1/conversations/");
    expect(soak).toContain("obscur.trust.invite.v1:");
  });
});

