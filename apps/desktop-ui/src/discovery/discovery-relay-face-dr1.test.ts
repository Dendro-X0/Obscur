import { describe, expect, it, vi } from "vitest";
import {
  DISCOVERY_RELAY_FACE_DR1_DIRECTORY_PASS_INVENT,
  DISCOVERY_RELAY_FACE_DR1_PASS_INVENT,
  DISCOVERY_RELAY_FACE_DR1_SOFT_L3_INVENT,
  DISCOVERY_RELAY_FACE_DR1_STAMP,
  FRIEND_CODE_ALIAS_KIND,
  FRIEND_CODE_ALIAS_LABEL,
  queryDiscoveryRelayFace,
} from "./discovery-relay-face-dr1";
import { runDiscoverySearch } from "./discovery-search-run";
import { createLabTrustPorts } from "../trust/lab-trust-ports";

const PUBKEY = "a1".repeat(32);
const CODE = "OBSCUR-78CWYK";

describe("discovery-relay-face-dr1", () => {
  it("stamps invent false", () => {
    expect(DISCOVERY_RELAY_FACE_DR1_STAMP).toBe("dr1");
    expect(DISCOVERY_RELAY_FACE_DR1_PASS_INVENT).toBe(false);
    expect(DISCOVERY_RELAY_FACE_DR1_SOFT_L3_INVENT).toBe(false);
    expect(DISCOVERY_RELAY_FACE_DR1_DIRECTORY_PASS_INVENT).toBe(false);
  });

  it("queryDiscoveryRelayFace merges alias + kind-0 from mock sockets", async () => {
    const factory = vi.fn((url: string) => {
      const listeners = new Map<string, Set<(ev: { data: string }) => void>>();
      const socket = {
        addEventListener: (type: string, cb: (ev: { data: string }) => void) => {
          const set = listeners.get(type) ?? new Set();
          set.add(cb);
          listeners.set(type, set);
          if (type === "open") {
            queueMicrotask(() => cb({ data: "" }));
          }
        },
        send: (payload: string) => {
          const parsed = JSON.parse(payload) as unknown[];
          if (parsed[0] !== "REQ") {
            return;
          }
          const subId = parsed[1];
          const emit = (data: unknown) => {
            for (const cb of listeners.get("message") ?? []) {
              cb({ data: JSON.stringify(data) });
            }
          };
          emit([
            "EVENT",
            subId,
            {
              kind: FRIEND_CODE_ALIAS_KIND,
              pubkey: PUBKEY,
              content: JSON.stringify({ v: 1, code: CODE, pubkey: PUBKEY }),
              tags: [
                ["d", CODE],
                ["p", PUBKEY],
                ["l", FRIEND_CODE_ALIAS_LABEL],
              ],
            },
          ]);
          emit([
            "EVENT",
            subId,
            {
              kind: 0,
              pubkey: PUBKEY,
              content: JSON.stringify({
                name: "relay-user",
                display_name: "Relay User",
                picture: "https://example.test/a.png",
                inviteCode: CODE,
              }),
              tags: [["i", CODE]],
            },
          ]);
          emit(["EOSE", subId]);
        },
        close: () => undefined,
        url,
      };
      return socket as unknown as WebSocket;
    });

    const hit = await queryDiscoveryRelayFace({
      friendCode: CODE,
      relayUrls: ["wss://example.test"],
      socketFactory: factory,
      timeoutMs: 1_000,
    });
    expect(hit?.pubkey).toBe(PUBKEY);
    expect(hit?.displayName).toBe("Relay User");
    expect(hit?.username).toBe("relay-user");
    expect(hit?.avatarUrl).toBe("https://example.test/a.png");
    expect(hit?.friendCode).toBe(CODE);
    expect(hit?.softL3Invent).toBe(false);
  });

  it("runDiscoverySearch upgrades vanity via DR1 enrich", async () => {
    const ports = createLabTrustPorts({ selfPubkey: "c2".repeat(32) });
    const result = await runDiscoverySearch({
      query: CODE,
      plugins: ["people"],
      trustPorts: ports,
      allowRelayFaceEnrich: true,
      relayUrls: ["wss://example.test"],
      queryRelayFace: async () => ({
        pubkey: PUBKEY,
        friendCode: CODE,
        displayName: "Relay User",
        username: "relay-user",
        avatarUrl: "https://example.test/a.png",
        stamp: "dr1",
        softL3Invent: false,
      }),
    });
    expect(result.people.kind).toBe("pubkey");
    if (result.people.kind === "pubkey") {
      expect(result.people.via).toBe("relay_face");
      expect(result.people.label).toBe("Relay User");
      expect(result.people.avatarUrl).toBe("https://example.test/a.png");
    }
    expect(result.status).toMatch(/Relay face/i);
  });
});
