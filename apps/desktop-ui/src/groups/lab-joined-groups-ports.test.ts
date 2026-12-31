import { describe, expect, it } from "vitest";
import { createLabJoinedGroupsPorts } from "./lab-joined-groups-ports";

describe("createLabJoinedGroupsPorts (R13b / R45 / R46 / R48 / R51 / R52 / R54 / F1d)", () => {
  it("starts empty then createJoined appears in listJoined", async () => {
    const ports = createLabJoinedGroupsPorts();
    await expect(ports.listJoined()).resolves.toEqual([]);
    const created = await ports.createJoined({ name: "Alpha" });
    expect(created.name).toBe("Alpha");
    expect(created.kind).toBe("private_trust");
    expect(created.id.startsWith("lab-pt-")).toBe(true);
    const list = await ports.listJoined();
    expect(list).toHaveLength(1);
    expect(list[0]?.name).toBe("Alpha");
  });

  it("sendMessage round-trips on local thread", async () => {
    const ports = createLabJoinedGroupsPorts();
    const room = await ports.createJoined({ name: "Chat" });
    await expect(ports.listMessages(room.id)).resolves.toEqual([]);
    const sent = await ports.sendMessage({ groupId: room.id, plaintext: "hello" });
    expect(sent.plaintext).toBe("hello");
    expect(sent.senderPubkey).toBe("lab-self");
    const thread = await ports.listMessages(room.id);
    expect(thread).toHaveLength(1);
    expect(thread[0]?.plaintext).toBe("hello");
  });

  it("refuses empty name and empty message", async () => {
    const ports = createLabJoinedGroupsPorts();
    await expect(ports.createJoined({ name: "  " })).rejects.toThrow(/Room name required/);
    const room = await ports.createJoined({ name: "Ok" });
    await expect(ports.sendMessage({ groupId: room.id, plaintext: " " })).rejects.toThrow(
      /Message required/,
    );
  });

  it("seeds self · inviteMember · removeMember on local roster", async () => {
    const ports = createLabJoinedGroupsPorts();
    const room = await ports.createJoined({ name: "Roster" });
    const seeded = await ports.listMembers(room.id);
    expect(seeded).toHaveLength(1);
    expect(seeded[0]?.role).toBe("self");
    const invited = await ports.inviteMember({
      groupId: room.id,
      memberPubkey: "AbCDEF",
    });
    expect(invited.memberPubkey).toBe("abcdef");
    expect(invited.role).toBe("invited");
    expect(await ports.listMembers(room.id)).toHaveLength(2);
    await ports.removeMember({ groupId: room.id, memberPubkey: "abcdef" });
    expect(await ports.listMembers(room.id)).toHaveLength(1);
    await expect(
      ports.removeMember({ groupId: room.id, memberPubkey: "lab-self" }),
    ).rejects.toThrow(/Cannot remove self/);
  });

  it("leaveJoined removes room from listJoined", async () => {
    const ports = createLabJoinedGroupsPorts();
    const room = await ports.createJoined({ name: "Bye" });
    await ports.sendMessage({ groupId: room.id, plaintext: "later" });
    await ports.leaveJoined(room.id);
    expect(await ports.listJoined()).toHaveLength(0);
    await expect(ports.listMessages(room.id)).resolves.toEqual([]);
    await expect(ports.leaveJoined(room.id)).rejects.toThrow(/Room not found/);
  });

  it("renameJoined updates display name on listJoined", async () => {
    const ports = createLabJoinedGroupsPorts();
    const room = await ports.createJoined({ name: "Old" });
    const renamed = await ports.renameJoined({ groupId: room.id, name: "New" });
    expect(renamed.name).toBe("New");
    expect(renamed.id).toBe(room.id);
    const list = await ports.listJoined();
    expect(list).toHaveLength(1);
    expect(list[0]?.name).toBe("New");
    await expect(
      ports.renameJoined({ groupId: room.id, name: "  " }),
    ).rejects.toThrow(/Room name required/);
    await expect(
      ports.renameJoined({ groupId: "missing", name: "X" }),
    ).rejects.toThrow(/Room not found/);
  });

  it("clearLocalThread empties listMessages", async () => {
    const ports = createLabJoinedGroupsPorts();
    const room = await ports.createJoined({ name: "Wipe" });
    await ports.sendMessage({ groupId: room.id, plaintext: "gone" });
    expect(await ports.listMessages(room.id)).toHaveLength(1);
    await ports.clearLocalThread(room.id);
    expect(await ports.listMessages(room.id)).toEqual([]);
    await expect(ports.clearLocalThread("missing")).rejects.toThrow(/Room not found/);
  });

  it("deleteLocalMessage removes one row (R61)", async () => {
    const ports = createLabJoinedGroupsPorts();
    const room = await ports.createJoined({ name: "Trim" });
    const keep = await ports.sendMessage({ groupId: room.id, plaintext: "keep" });
    const drop = await ports.sendMessage({ groupId: room.id, plaintext: "drop" });
    expect(await ports.listMessages(room.id)).toHaveLength(2);
    await ports.deleteLocalMessage({ groupId: room.id, eventId: drop.eventId });
    const remaining = await ports.listMessages(room.id);
    expect(remaining).toHaveLength(1);
    expect(remaining[0]?.eventId).toBe(keep.eventId);
    await expect(
      ports.deleteLocalMessage({ groupId: room.id, eventId: "missing" }),
    ).rejects.toThrow(/Message not found/);
  });

  it("F1d group composer draft residue · ≠ draft sync Pass", async () => {
    const ports = createLabJoinedGroupsPorts();
    await ports.setGroupComposerDraft!({ groupId: "room-a", body: "draft" });
    expect(await ports.getGroupComposerDraft!("room-a")).toBe("draft");
    expect(await ports.listGroupComposerDraftIds!()).toEqual(["room-a"]);
    await ports.clearGroupComposerDraft!("room-a");
    expect(await ports.getGroupComposerDraft!("room-a")).toBe("");
    await ports.setGroupComposerDraft!({ groupId: "room-a", body: "again" });
    await ports.setGroupComposerDraft!({ groupId: "room-b", body: "other" });
    await ports.clearAllGroupComposerDrafts!();
    expect(await ports.listGroupComposerDraftIds!()).toEqual([]);
  });
});
