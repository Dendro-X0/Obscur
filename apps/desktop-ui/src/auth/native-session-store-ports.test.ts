/**
 * K70 — native SessionStorePorts (shell cmds).
 */
import { describe, expect, it, vi } from "vitest";
import {
  SESSION_CLEAR_CMD,
  SESSION_FORCE_RESTORE_CMD,
  SESSION_INIT_CMD,
  SESSION_STATUS_CMD,
  createNativeSessionStorePorts,
} from "./native-session-store-ports";

describe("createNativeSessionStorePorts (K70)", () => {
  it("getStatus · init · clear · forceRestore map wire", async () => {
    const invoke = vi.fn(async (cmd: string, args?: Record<string, unknown>) => {
      if (cmd === SESSION_STATUS_CMD) {
        return { is_active: true, npub: "npub1lab", is_native: true };
      }
      if (cmd === SESSION_INIT_CMD) {
        expect(args).toEqual({ nsec: "nsec1abc" });
        return { success: true, npub: "npub1lab", message: null };
      }
      if (cmd === SESSION_CLEAR_CMD) {
        return undefined;
      }
      if (cmd === SESSION_FORCE_RESTORE_CMD) {
        expect(args).toEqual({ expectedPubkeyHex: "pk" });
        return { isActive: true, npub: "npub1lab", isNative: true };
      }
      throw new Error(`unexpected ${cmd}`);
    });

    const ports = createNativeSessionStorePorts({ invoke: invoke as never });

    await expect(ports.getStatus()).resolves.toEqual({
      isActive: true,
      npub: "npub1lab",
      isNative: true,
    });
    await expect(ports.init("nsec1abc")).resolves.toEqual({
      success: true,
      npub: "npub1lab",
      message: null,
    });
    await ports.clear();
    await expect(ports.forceRestore("pk")).resolves.toEqual({
      isActive: true,
      npub: "npub1lab",
      isNative: true,
    });
    expect(invoke).toHaveBeenCalledTimes(4);
  });

  it("refuses empty nsec", async () => {
    const ports = createNativeSessionStorePorts({ invoke: vi.fn() });
    await expect(ports.init("  ")).rejects.toThrow(/nsec_required/);
  });
});
