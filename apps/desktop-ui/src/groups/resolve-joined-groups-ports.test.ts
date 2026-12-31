import { describe, expect, it } from "vitest";
import { createLabJoinedGroupsPorts } from "./lab-joined-groups-ports";
import { resolveDesktopUiJoinedGroupsPorts } from "./resolve-joined-groups-ports";
import type { JoinedGroupsPorts } from "./ports";

const createStubNative = (): JoinedGroupsPorts => ({
  listJoined: async () => [
    {
      id: "g1",
      name: "Native",
      kind: "workspace",
      relayUrl: "",
      joinedAtUnixMs: 1,
    },
  ],
  createJoined: async ({ name }) => ({
    id: "g-new",
    name,
    kind: "private_trust",
    relayUrl: "",
    joinedAtUnixMs: 2,
  }),
  listMessages: async () => [],
  sendMessage: async ({ groupId, plaintext }) => ({
    eventId: "e1",
    groupId,
    senderPubkey: "native",
    plaintext,
    createdAtUnixMs: 3,
    receivedAtUnixMs: 3,
  }),
  listMembers: async () => [],
  inviteMember: async ({ groupId, memberPubkey }) => ({
    groupId,
    memberPubkey,
    role: "invited",
    addedAtUnixMs: 4,
  }),
  removeMember: async () => undefined,
  leaveJoined: async () => undefined,
});

describe("resolveDesktopUiJoinedGroupsPorts (R13b)", () => {
  const lab = createLabJoinedGroupsPorts();
  const native = createStubNative();

  it("uses lab when forceLabStubs", () => {
    const resolved = resolveDesktopUiJoinedGroupsPorts({
      isNativeRuntime: true,
      forceLabStubs: true,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });

  it("uses native when host present and stubs off", () => {
    const resolved = resolveDesktopUiJoinedGroupsPorts({
      isNativeRuntime: true,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("native");
    expect(resolved.ports).toBe(native);
  });

  it("uses lab when host absent", () => {
    const resolved = resolveDesktopUiJoinedGroupsPorts({
      isNativeRuntime: false,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });
});
