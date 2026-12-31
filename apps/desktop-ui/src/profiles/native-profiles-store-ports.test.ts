/**
 * K68/K69 — native ProfilesStorePorts (shell cmds · full catalog).
 */
import { describe, expect, it, vi } from "vitest";
import {
  PROFILES_BIND_WINDOW_CMD,
  PROFILES_CREATE_CMD,
  PROFILES_ISOLATION_SNAPSHOT_CMD,
  PROFILES_LIST_CMD,
  PROFILES_OPEN_WINDOW_CMD,
  PROFILES_REMOVE_CMD,
  PROFILES_RENAME_CMD,
  createNativeProfilesStorePorts,
} from "./native-profiles-store-ports";

describe("createNativeProfilesStorePorts (K68/K69)", () => {
  it("listProfiles · getIsolationSnapshot · bindWindowProfile map wire", async () => {
    const invoke = vi.fn(async (cmd: string, args?: Record<string, unknown>) => {
      if (cmd === PROFILES_LIST_CMD) {
        return [
          { profile_id: "lab", label: "Lab", created_at_unix_ms: 1 },
          { profileId: "peer", label: "Peer" },
          { profile_id: "  ", label: "skip" },
        ];
      }
      if (cmd === PROFILES_ISOLATION_SNAPSHOT_CMD) {
        return {
          current_window: {
            window_label: "main",
            profile_id: "lab",
            profile_label: "Lab",
            launch_mode: "existing",
          },
          profiles: [{ profileId: "lab", label: "Lab" }],
          window_bindings: [],
        };
      }
      if (cmd === PROFILES_BIND_WINDOW_CMD) {
        expect(args).toEqual({ profileId: "peer" });
        return {
          currentWindow: {
            windowLabel: "main",
            profileId: "peer",
            profileLabel: "Peer",
            launchMode: "existing",
          },
          profiles: [{ profileId: "peer", label: "Peer" }],
          windowBindings: [],
        };
      }
      throw new Error(`unexpected ${cmd}`);
    });

    const ports = createNativeProfilesStorePorts({ invoke: invoke as never });

    await expect(ports.listProfiles()).resolves.toEqual([
      { profileId: "lab", label: "Lab", createdAtUnixMs: 1 },
      { profileId: "peer", label: "Peer" },
    ]);

    await expect(ports.getIsolationSnapshot()).resolves.toEqual({
      currentWindow: {
        windowLabel: "main",
        profileId: "lab",
        profileLabel: "Lab",
        launchMode: "existing",
      },
      profiles: [{ profileId: "lab", label: "Lab" }],
      windowBindings: [],
    });

    await expect(ports.bindWindowProfile("peer")).resolves.toEqual(
      expect.objectContaining({
        currentWindow: expect.objectContaining({ profileId: "peer" }),
      }),
    );
    expect(invoke).toHaveBeenCalledTimes(3);
  });

  it("K69 create · rename · remove · openProfileWindow invoke shell cmds", async () => {
    const snapshot = {
      currentWindow: {
        windowLabel: "main",
        profileId: "new",
        profileLabel: "New",
        launchMode: "existing" as const,
      },
      profiles: [{ profileId: "new", label: "New" }],
      windowBindings: [],
    };
    const invoke = vi.fn(async (cmd: string, args?: Record<string, unknown>) => {
      if (cmd === PROFILES_CREATE_CMD) {
        expect(args).toEqual({ label: "New" });
        return snapshot;
      }
      if (cmd === PROFILES_RENAME_CMD) {
        expect(args).toEqual({ profileId: "new", label: "Renamed" });
        return {
          ...snapshot,
          currentWindow: { ...snapshot.currentWindow, profileLabel: "Renamed" },
          profiles: [{ profileId: "new", label: "Renamed" }],
        };
      }
      if (cmd === PROFILES_REMOVE_CMD) {
        expect(args).toEqual({ profileId: "new" });
        return {
          ...snapshot,
          profiles: [],
        };
      }
      if (cmd === PROFILES_OPEN_WINDOW_CMD) {
        expect(args).toEqual({ profileId: "new" });
        return undefined;
      }
      throw new Error(`unexpected ${cmd}`);
    });

    const ports = createNativeProfilesStorePorts({ invoke: invoke as never });
    await expect(ports.createProfile("New")).resolves.toEqual(
      expect.objectContaining({
        currentWindow: expect.objectContaining({ profileId: "new" }),
      }),
    );
    await expect(ports.renameProfile("new", "Renamed")).resolves.toEqual(
      expect.objectContaining({
        profiles: [{ profileId: "new", label: "Renamed" }],
      }),
    );
    await expect(ports.removeProfile("new")).resolves.toEqual(
      expect.objectContaining({ profiles: [] }),
    );
    await ports.openProfileWindow("new");
    expect(invoke).toHaveBeenCalledTimes(4);
  });

  it("refuses empty bind / label / id", async () => {
    const ports = createNativeProfilesStorePorts({ invoke: vi.fn() });
    await expect(ports.bindWindowProfile("  ")).rejects.toThrow(/profile_id_required/);
    await expect(ports.createProfile("  ")).rejects.toThrow(/label_required/);
    await expect(ports.renameProfile("  ", "x")).rejects.toThrow(/profile_id_required/);
    await expect(ports.renameProfile("id", "  ")).rejects.toThrow(/label_required/);
    await expect(ports.removeProfile("  ")).rejects.toThrow(/profile_id_required/);
    await expect(ports.openProfileWindow("  ")).rejects.toThrow(/profile_id_required/);
  });
});

