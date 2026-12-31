import { describe, expect, it } from "vitest";
import { createLabPrivateTrustHomePorts } from "./lab-private-trust-ports";

describe("G4c-wire lab attachment self-send", () => {
  it("lab places quarantine pointer on thread", async () => {
    const peer = "a1".repeat(32);
    const ports = createLabPrivateTrustHomePorts({
      profileId: "alice",
      initialConversations: [{
        id: peer,
        peerLabel: "peer",
        preview: "",
        updatedAtUnixMs: 1,
      }],
    });
    ports.setProtocolId("private_dc");
    const sent = await ports.sendQuarantineAttachment!({
      conversationId: peer,
      carrier: "private_dc",
      attachment: {
        quarantineItemId: "abc123",
        fileName: "shot.png",
        mimeType: "image/png",
        contentAvailabilityState: "available",
        byteLength: 12,
      },
    });
    expect(sent.ok).toBe(true);
    const thread = await ports.listMessages(peer);
    expect(thread).toHaveLength(1);
    expect(thread[0]?.attachment?.fileName).toBe("shot.png");
    expect(thread[0]?.body).toContain("shot.png");
  });

  it("lab matrix refuses attachment_wire_unready", async () => {
    const ports = createLabPrivateTrustHomePorts({ profileId: "alice" });
    ports.setProtocolId("matrix");
    const refused = await ports.sendQuarantineAttachment!({
      conversationId: "!room:hs",
      carrier: "matrix",
      attachment: {
        quarantineItemId: "abc",
        fileName: "a.png",
        mimeType: "image/png",
        contentAvailabilityState: "available",
        byteLength: 1,
      },
    });
    expect(refused.ok).toBe(false);
    expect(refused.reasonCode).toBe("attachment_wire_unready");
  });
});
