import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  decodeTrustInvite,
  isTrustInvitePlaintext,
  listPrivateDcHomeMessageEnvelopesDetailed,
  sendPrivateDcHomeEnvelope,
  type DeliverHomeEnvelope,
} from "@obscur/private-trust-engine";
import { createLabTrustPorts } from "./lab-trust-ports";

/**
 * M2b — dual-profile invite rides lab H-dc /v1 → home ACK accepted ≠ delivered.
 * ≠ Soft L3 Fixed · ≠ Soft L3 contact Pass · ≠ Continuity Pass · ≠ P4i Verified
 */

type LabHandle = Readonly<{
  baseUrl: string;
  bearerToken: string;
  close: () => Promise<void>;
}>;

const __dirname = dirname(fileURLToPath(import.meta.url));
const labServerPath = resolve(__dirname, "../../../../scripts/lib/private-dc-lab-server.mjs");

describe("M2b H-dc invite home-ACK soak", () => {
  let lab: LabHandle;
  let deliver: DeliverHomeEnvelope;

  beforeAll(async () => {
    const { startPrivateDcLabServer } = await import(labServerPath) as {
      startPrivateDcLabServer: (options?: Readonly<{ port?: number; bearerToken?: string }>) => Promise<LabHandle>;
    };
    lab = await startPrivateDcLabServer({ port: 0, bearerToken: "m2b-lab-token" });
    deliver = async (params) => {
      const ack = await sendPrivateDcHomeEnvelope(
        { baseUrl: lab.baseUrl, bearerToken: lab.bearerToken },
        params,
      );
      return {
        id: ack.id,
        status: ack.status,
        sentAtUnixMs: ack.sentAtUnixMs,
      };
    };
  });

  afterAll(async () => {
    await lab.close();
  });

  it("A requests via home → accepted≠delivered → B pending → B accepts via home → both trusted", async () => {
    const pubkeyA = "a1".repeat(32);
    const pubkeyB = "b2".repeat(32);
    const profileA = createLabTrustPorts({ selfPubkey: pubkeyA, deliverHomeEnvelope: deliver });
    const profileB = createLabTrustPorts({ selfPubkey: pubkeyB, deliverHomeEnvelope: deliver });

    const since = Date.now() - 1;
    const request = await profileA.sendTrustRequest(pubkeyB);
    expect(request.edge.state).toBe("pending");
    expect(request.deliveryStatus).toBe("accepted");
    expect(request.deliveryStatus).not.toBe("delivered" as typeof request.deliveryStatus);
    expect(isTrustInvitePlaintext(request.plaintext!)).toBe(true);
    expect(decodeTrustInvite(request.plaintext!)?.kind).toBe("trust_request");

    const listed = await listPrivateDcHomeMessageEnvelopesDetailed(
      { baseUrl: lab.baseUrl, bearerToken: lab.bearerToken },
      { conversationId: pubkeyB, since },
    );
    expect(listed.envelopes.some((row) => row.envelope === request.plaintext)).toBe(true);
    expect(listed.droppedPlaintextCount).toBe(0);

    const ingested = await profileB.ingestTrustInvitePlaintext?.(request.plaintext!);
    expect(ingested?.edge.state).toBe("pending");
    expect(ingested?.edge.peerPubkey).toBe(pubkeyA);

    const accept = await profileB.acceptTrustInvite(pubkeyA);
    expect(accept.edge.state).toBe("trusted");
    expect(accept.deliveryStatus).toBe("accepted");
    expect(accept.deliveryStatus).not.toBe("delivered" as typeof accept.deliveryStatus);
    expect(decodeTrustInvite(accept.plaintext!)?.kind).toBe("trust_accept");

    const aSeesAccept = await profileA.ingestTrustInvitePlaintext?.(accept.plaintext!);
    expect(aSeesAccept?.edge.state).toBe("trusted");
    expect(aSeesAccept?.edge.peerPubkey).toBe(pubkeyB);

    expect(await profileA.ingestTrustInvitePlaintext?.("hey want to connect?")).toBeNull();
    expect((await profileA.listEdges()).every((row) => row.state === "trusted")).toBe(true);
    expect((await profileB.listEdges()).every((row) => row.state === "trusted")).toBe(true);
  });

  it("without deliverHomeEnvelope stays local_only (PT3 retained)", async () => {
    const ports = createLabTrustPorts({ selfPubkey: "c3".repeat(32) });
    const sent = await ports.sendTrustRequest("d4".repeat(32));
    expect(sent.deliveryStatus).toBe("local_only");
  });
});
