/**
 * K83 — B3 L3 operator soak · Soft L3 invent not claimed · B3 Pass not claimed from memory.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { createB3LiveHomeMemorySoakHost } from "./b3-live-home-l2-soak";
import { runB3LiveHomeL3Soak } from "./b3-live-home-l3-soak";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const OUT_JSON = join(REPO_ROOT, "docs/handoffs/k83-b3-l3-operator-soak-latest.json");
const OUT_MD = join(REPO_ROOT, "docs/handoffs/k83-b3-l3-operator-soak-latest.md");

describe("runB3LiveHomeL3Soak", () => {
  it("memory_lab proves harness ready and refuses B3 Pass", async () => {
    const result = await runB3LiveHomeL3Soak({
      hostKind: "memory_lab",
      artifactRetained: true,
    });
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("OperatorHarnessReady");
    expect(result.labPathOk).toBe(true);
    expect(result.b3LiveHomePassClaimable).toBe(false);
    expect(result.matrix.g1SendOk).toBe(true);
    expect(result.matrix.g2PersistInboundOk).toBe(true);
    expect(result.matrix.g3HomeListOk).toBe(true);
    expect(result.matrix.g4NativeUnlockProven).toBe(false);
    expect(result.matrix.g5ArtifactRetained).toBe(true);
    expect(result.capturedEnvelope).toBeTruthy();

    const artifact = {
      capturedAt: new Date().toISOString(),
      tip: "K83 / #2162",
      classification: result.classification,
      b3LiveHomePassClaimable: false,
      hostKind: result.hostKind,
      matrix: result.matrix,
      detail: result.detail,
      nonClaims: [
        "B3 live home Pass invent from memory_lab",
        "backend complete",
        "Tor Verified",
        "Soft L3 invent",
        "B4 Pass invent",
      ],
    };
    mkdirSync(dirname(OUT_JSON), { recursive: true });
    writeFileSync(OUT_JSON, `${JSON.stringify(artifact, null, 2)}\n`, "utf8");
    writeFileSync(
      OUT_MD,
      [
        "# K83 B3 L3 unlocked-native operator soak (memory_lab harness)",
        "",
        `- Captured: ${artifact.capturedAt}`,
        `- Classification: **${artifact.classification}**`,
        `- b3LiveHomePassClaimable: false`,
        `- hostKind: ${artifact.hostKind}`,
        `- Detail: ${artifact.detail}`,
        "",
        "## Matrix",
        "",
        ...Object.entries(artifact.matrix).map(([k, v]) => `- ${k}: ${v}`),
        "",
        "## Non-claims",
        "",
        ...artifact.nonClaims.map((c) => `- ${c}`),
        "",
      ].join("\n"),
      "utf8",
    );
  });

  it("native_unlocked without hosts is Blocked", async () => {
    const result = await runB3LiveHomeL3Soak({ hostKind: "native_unlocked" });
    expect(result.ok).toBe(false);
    expect(result.classification).toBe("Blocked");
    expect(result.b3LiveHomePassClaimable).toBe(false);
  });

  it("native_unlocked with memory hosts still refuses Pass without G5", async () => {
    const pubkeyA = "e5".repeat(32);
    const pubkeyB = "f6".repeat(32);
    const hostA = createB3LiveHomeMemorySoakHost({
      profileId: "b3-l3-inj-a",
      selfPubkey: pubkeyA,
      peerPubkey: pubkeyB,
    });
    const hostB = createB3LiveHomeMemorySoakHost({
      profileId: "b3-l3-inj-b",
      selfPubkey: pubkeyB,
      peerPubkey: pubkeyA,
    });
    const result = await runB3LiveHomeL3Soak({
      hostKind: "native_unlocked",
      hostA,
      hostB,
      pubkeyA,
      pubkeyB,
      profileIdA: "b3-l3-inj-a",
      profileIdB: "b3-l3-inj-b",
      artifactRetained: false,
    });
    expect(result.matrix.g4NativeUnlockProven).toBe(true);
    expect(result.b3LiveHomePassClaimable).toBe(false);
    expect(result.classification).not.toBe("Pass");
  });
});
