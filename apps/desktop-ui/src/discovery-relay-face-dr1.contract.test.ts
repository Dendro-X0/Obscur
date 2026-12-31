import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  DISCOVERY_RELAY_FACE_DR1_DIRECTORY_PASS_INVENT,
  DISCOVERY_RELAY_FACE_DR1_OWNER,
  DISCOVERY_RELAY_FACE_DR1_PASS_INVENT,
  DISCOVERY_RELAY_FACE_DR1_PROOF_GATE,
  DISCOVERY_RELAY_FACE_DR1_SOFT_L3_INVENT,
  DISCOVERY_RELAY_FACE_DR1_STAMP,
} from "./discovery/discovery-relay-face-dr1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("DR1 discovery relay face · ≠ Pass invent", () => {
  it("stamp · invent false · proof gate", () => {
    expect(DISCOVERY_RELAY_FACE_DR1_STAMP).toBe("dr1");
    expect(DISCOVERY_RELAY_FACE_DR1_PASS_INVENT).toBe(false);
    expect(DISCOVERY_RELAY_FACE_DR1_SOFT_L3_INVENT).toBe(false);
    expect(DISCOVERY_RELAY_FACE_DR1_DIRECTORY_PASS_INVENT).toBe(false);
    expect(DISCOVERY_RELAY_FACE_DR1_PROOF_GATE).toBe("verify:discovery-relay-face-dr1");
    expect(DISCOVERY_RELAY_FACE_DR1_OWNER).toContain("discovery-relay-face-dr1.ts");
  });

  it("wires owner · search enrich · Identity publish", () => {
    const owner = readText("apps/desktop-ui/src/discovery/discovery-relay-face-dr1.ts");
    expect(owner).toContain("queryDiscoveryRelayFace");
    expect(owner).toContain("publishDiscoveryRelayFace");
    expect(owner).toContain("FRIEND_CODE_ALIAS_KIND");
    expect(owner).toContain("softL3Invent: false");

    const run = readText("apps/desktop-ui/src/discovery/discovery-search-run.ts");
    expect(run).toContain("queryDiscoveryRelayFace");
    expect(run).toContain("allowRelayFaceEnrich");
    expect(run).toContain('via: "relay_face"');

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("publishDiscoveryRelayFace");
    expect(door).toContain("readSessionSigningKey");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("startFriendCodeDeviceClaimBus");
    expect(home).toContain("publishDiscoveryRelayFace");
    expect(home).toContain("publishSelfFriendCodeDeviceClaim");

    const people = readText("apps/desktop-ui/src/discovery/discovery-people-resolve.ts");
    expect(people).toContain("relay_face");
    expect(people).toContain("discoveryRelayFaceResolveStatus");

    const discovery = readText("apps/desktop-ui/src/discovery/DiscoveryDoor.tsx");
    expect(discovery).toContain("No on-device claim and no relay face");
    expect(discovery).not.toContain("Friend codes are local labels only");
  });

  it("verify + tip wired", () => {
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "verify:discovery-relay-face-dr1",
    );
    const tip = "docs/handoffs/session-checkpoint-2026-12-22-discovery-relay-face-dr1.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("dr1");
    expect(readText(tip)).toMatch(/Soft L3 invent.*false/i);
    expect(readText(tip)).toMatch(/directory Pass invent.*false|Pass invent.*false/i);
  });
});
