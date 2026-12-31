import { describe, expect, it } from "vitest";
import {
  createLinkedLabJoinedGroupsPair,
  runMultipartySyncLabSoak,
} from "./linked-lab-joined-groups";

describe("R5k linked lab multiparty sync L1", () => {
  it("alice send visible to bob · bob send visible to alice · claimable false", async () => {
    const pair = createLinkedLabJoinedGroupsPair();
    const room = await pair.alice.createJoined({ name: "room" });
    await pair.alice.inviteMember({ groupId: room.id, memberPubkey: pair.bobPubkey });
    await pair.alice.sendMessage({ groupId: room.id, plaintext: "a1" });
    await pair.bob.sendMessage({ groupId: room.id, plaintext: "b1" });
    const bobSees = await pair.bob.listMessages(room.id);
    const aliceSees = await pair.alice.listMessages(room.id);
    expect(bobSees.some((row) => row.plaintext === "a1")).toBe(true);
    expect(aliceSees.some((row) => row.plaintext === "b1")).toBe(true);
    expect(bobSees.map((row) => row.senderPubkey).sort()).toEqual(
      [pair.alicePubkey, pair.bobPubkey].sort(),
    );
  });

  it("soak Lands L1 · multipartySyncClaimable stays false", async () => {
    const result = await runMultipartySyncLabSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.multipartySyncClaimable).toBe(false);
    expect(result.detail).toContain("Pass not claimed");
  });
});
