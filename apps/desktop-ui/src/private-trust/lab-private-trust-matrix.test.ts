import { beforeEach, describe, expect, it, vi } from "vitest";
import { writeMatrixSession, clearMatrixSession } from "../matrix";
import { createLabPrivateTrustHomePorts } from "./lab-private-trust-ports";

const memory = new Map<string, string>();

const stubWindowStorage = (): void => {
  vi.stubGlobal("window", {
    localStorage: {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => {
        memory.set(key, value);
      },
      removeItem: (key: string) => {
        memory.delete(key);
      },
    },
  });
};

describe("lab private-trust Matrix carrier (MP1)", () => {
  beforeEach(() => {
    memory.clear();
    stubWindowStorage();
    clearMatrixSession("lab-matrix");
  });

  it("lists empty when Matrix face has no session", async () => {
    const ports = createLabPrivateTrustHomePorts({
      preferPrivateDc: true,
      profileId: "lab-matrix",
    });
    ports.setProtocolId("matrix");
    expect(ports.resolveProtocolId()).toBe("matrix");
    expect(await ports.listConversations()).toEqual([]);
  });

  it("refuses Matrix send without session", async () => {
    const ports = createLabPrivateTrustHomePorts({
      preferPrivateDc: true,
      profileId: "lab-matrix",
    });
    ports.setProtocolId("matrix");
    const refused = await ports.sendDm({
      conversationId: "!room:hs.example",
      body: "hi",
      carrier: "matrix",
    });
    expect(refused.ok).toBe(false);
    expect(refused.error).toMatch(/no session/i);
  });

  it("lists rooms via CS sync when session present", async () => {
    writeMatrixSession({
      homeserverUrl: "https://hs.example",
      userId: "@alice:hs.example",
      accessToken: "tok",
    }, "lab-matrix");

    vi.stubGlobal("fetch", vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/sync")) {
        return new Response(JSON.stringify({
          rooms: {
            join: {
              "!room:hs.example": {
                timeline: {
                  events: [{
                    type: "m.room.message",
                    content: { msgtype: "m.text", body: "hello" },
                    origin_server_ts: 1_700_000_000_000,
                  }],
                },
                state: {
                  events: [{
                    type: "m.room.name",
                    content: { name: "Lab room" },
                  }],
                },
              },
            },
          },
        }), { status: 200 });
      }
      return new Response("{}", { status: 404 });
    }));

    const ports = createLabPrivateTrustHomePorts({
      preferPrivateDc: true,
      profileId: "lab-matrix",
    });
    ports.setProtocolId("matrix");
    const rooms = await ports.listConversations();
    expect(rooms).toHaveLength(1);
    expect(rooms[0]?.id).toBe("!room:hs.example");
    expect(rooms[0]?.peerLabel).toBe("Lab room");
  });
});
