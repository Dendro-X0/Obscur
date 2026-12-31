/**
 * K83 / #2162 — B3 live home L3 unlocked-native operator soak harness.
 * Pass only when hostKind === "native_unlocked" and G1–G4 hold.
 * memory_lab · L1 default · ≠ invent B3 Pass · ≠ Soft L3 invent · ≠ Tor Verified.
 */

import type { HostEnginePort } from "@obscur/engine-contracts";
import type { DeliverHomeEnvelope } from "@obscur/private-trust-engine";
import {
  createB3LiveHomeMemorySoakHost,
} from "./b3-live-home-l2-soak";
import { createNativePrivateTrustHomePorts } from "./native-private-trust-ports";

export type B3LiveHomeL3HostKind = "memory_lab" | "native_unlocked";

export type B3LiveHomeL3Matrix = {
  g1SendOk: boolean;
  g2PersistInboundOk: boolean;
  g3HomeListOk: boolean;
  g4NativeUnlockProven: boolean;
  g5ArtifactRetained: boolean;
  honestyNotInventPassFromMemory: true;
};

export type B3LiveHomeL3SoakResult = Readonly<{
  ok: boolean;
  classification: "Pass" | "OperatorHarnessReady" | "Blocked";
  labPathOk: boolean;
  /** True only when classification is Pass (native_unlocked + G1–G4). */
  b3LiveHomePassClaimable: boolean;
  hostKind: B3LiveHomeL3HostKind;
  matrix: B3LiveHomeL3Matrix;
  detail: string;
  capturedEnvelope: string | null;
}>;

export type B3LiveHomeL3SoakParams = Readonly<{
  hostKind?: B3LiveHomeL3HostKind;
  hostA?: HostEnginePort;
  hostB?: HostEnginePort;
  profileIdA?: string;
  profileIdB?: string;
  pubkeyA?: string;
  pubkeyB?: string;
  plaintext?: string;
  deliverA?: DeliverHomeEnvelope;
  /** Operator sets true when artifact file written (G5). L1 tests may set after write. */
  artifactRetained?: boolean;
}>;

export const runB3LiveHomeL3Soak = async (
  params: B3LiveHomeL3SoakParams = {},
): Promise<B3LiveHomeL3SoakResult> => {
  const hostKind: B3LiveHomeL3HostKind = params.hostKind ?? "memory_lab";
  const pubkeyA = params.pubkeyA ?? "c3".repeat(32);
  const pubkeyB = params.pubkeyB ?? "d4".repeat(32);
  const profileIdA = params.profileIdA ?? "b3-l3-a";
  const profileIdB = params.profileIdB ?? "b3-l3-b";
  const plaintext = params.plaintext ?? "b3-live-home-l3-ping";

  if (hostKind === "native_unlocked" && (!params.hostA || !params.hostB)) {
    return {
      ok: false,
      classification: "Blocked",
      labPathOk: false,
      b3LiveHomePassClaimable: false,
      hostKind,
      matrix: {
        g1SendOk: false,
        g2PersistInboundOk: false,
        g3HomeListOk: false,
        g4NativeUnlockProven: false,
        g5ArtifactRetained: false,
        honestyNotInventPassFromMemory: true,
      },
      detail: "B3 L3 Blocked — native_unlocked requires injected hostA/hostB · ≠ invent Pass",
      capturedEnvelope: null,
    };
  }

  let capturedEnvelope: string | null = null;
  const deliverA: DeliverHomeEnvelope = params.deliverA ?? (async (row) => {
    capturedEnvelope = row.envelope;
    return {
      id: `home-${row.clientMessageId}`,
      status: "accepted" as const,
      sentAtUnixMs: Date.now(),
    };
  });

  const hostA = params.hostA ?? createB3LiveHomeMemorySoakHost({
    profileId: profileIdA,
    selfPubkey: pubkeyA,
    peerPubkey: pubkeyB,
  });
  const hostB = params.hostB ?? createB3LiveHomeMemorySoakHost({
    profileId: profileIdB,
    selfPubkey: pubkeyB,
    peerPubkey: pubkeyA,
  });

  const portsA = createNativePrivateTrustHomePorts({
    profileId: profileIdA,
    host: hostA,
    deliverHomeEnvelope: deliverA,
    initialProtocolId: "private_dc",
  });
  const portsB = createNativePrivateTrustHomePorts({
    profileId: profileIdB,
    host: hostB,
    deliverHomeEnvelope: async () => ({ id: "b-unused" }),
    initialProtocolId: "private_dc",
  });

  const g4NativeUnlockProven = hostKind === "native_unlocked";
  const matrix: B3LiveHomeL3Matrix = {
    g1SendOk: false,
    g2PersistInboundOk: false,
    g3HomeListOk: false,
    g4NativeUnlockProven,
    g5ArtifactRetained: Boolean(params.artifactRetained),
    honestyNotInventPassFromMemory: true,
  };

  await portsA.ensurePeerConversation?.(pubkeyB);
  await portsB.ensurePeerConversation?.(pubkeyA);

  const sent = await portsA.sendDm({
    conversationId: pubkeyB,
    body: plaintext,
    carrier: "private_dc",
  });
  matrix.g1SendOk = Boolean(sent.ok && sent.deliveryStatus === "accepted" && capturedEnvelope);

  if (capturedEnvelope && portsB.receiveInboundEnvelopes) {
    const persisted = await portsB.receiveInboundEnvelopes({
      conversationId: pubkeyA,
      peerPubkey: pubkeyA,
      envelopes: [{ envelope: capturedEnvelope }],
    });
    matrix.g2PersistInboundOk = persisted.some((row) => row.plaintext === plaintext);
  }

  const home = await portsB.listConversations();
  matrix.g3HomeListOk = home.some((row) => (
    row.id.trim().toLowerCase() === pubkeyA.trim().toLowerCase()
  ));

  const pathOk = matrix.g1SendOk && matrix.g2PersistInboundOk && matrix.g3HomeListOk;
  const passOk = (
    pathOk
    && matrix.g4NativeUnlockProven
    && hostKind === "native_unlocked"
    && matrix.g5ArtifactRetained
  );
  const harnessReady = pathOk && hostKind === "memory_lab" && !matrix.g4NativeUnlockProven;

  if (passOk) {
    return {
      ok: true,
      classification: "Pass",
      labPathOk: true,
      b3LiveHomePassClaimable: true,
      hostKind,
      matrix,
      detail: "B3 L3 Pass — unlocked native send→persist→home · G4+G5 · freeze B3 may Land",
      capturedEnvelope,
    };
  }

  if (harnessReady) {
    return {
      ok: true,
      classification: "OperatorHarnessReady",
      labPathOk: true,
      b3LiveHomePassClaimable: false,
      hostKind,
      matrix,
      detail:
        "B3 L3 OperatorHarnessReady — G1–G3 on memory_lab · G4 native unlock owed · ≠ B3 Pass",
      capturedEnvelope,
    };
  }

  return {
    ok: false,
    classification: "Blocked",
    labPathOk: pathOk,
    b3LiveHomePassClaimable: false,
    hostKind,
    matrix,
    detail: pathOk && hostKind === "native_unlocked" && !matrix.g5ArtifactRetained
      ? "B3 L3 path ok · G5 artifact not retained · ≠ invent Pass"
      : "B3 L3 incomplete · ≠ invent B3 Pass",
    capturedEnvelope,
  };
};
