import { afterEach, describe, expect, it, vi } from "vitest";
import {
  WINDOW_IS_MAXIMIZED_DEBOUNCE_MS,
  clearWindowTauriCoalesceForTests,
  windowIsMaximized,
  windowMaximize,
  windowMinimize,
  windowUnmaximize,
} from "./window-tauri";

afterEach(() => {
  clearWindowTauriCoalesceForTests();
});

describe("N1S2 window IPC coalesce", () => {
  it("debounces window_is_maximized under burst", async () => {
    const invoke = vi.fn(async (cmd: string) => {
      if (cmd === "window_is_maximized") {
        return true;
      }
      return undefined;
    });

    const t0 = 1_000_000;
    const a = await windowIsMaximized({ invoke, nowMs: t0 });
    const b = await windowIsMaximized({ invoke, nowMs: t0 + 50 });
    const c = await windowIsMaximized({ invoke, nowMs: t0 + 100 });
    expect(a).toBe(true);
    expect(b).toBe(true);
    expect(c).toBe(true);
    expect(invoke).toHaveBeenCalledTimes(1);
    expect(WINDOW_IS_MAXIMIZED_DEBOUNCE_MS).toBe(250);

    const d = await windowIsMaximized({ invoke, nowMs: t0 + 300 });
    expect(d).toBe(true);
    expect(invoke).toHaveBeenCalledTimes(2);
  });

  it("forceFresh bypasses cooldown", async () => {
    const invoke = vi.fn(async () => false);
    const t0 = 2_000_000;
    await windowIsMaximized({ invoke, nowMs: t0 });
    await windowIsMaximized({ invoke, forceFresh: true, nowMs: t0 + 10 });
    expect(invoke).toHaveBeenCalledTimes(2);
  });

  it("coalesces overlapping window_minimize", async () => {
    let releases = 0;
    let resolveInvoke: (() => void) | null = null;
    const invoke = vi.fn(
      () => new Promise<void>((resolve) => {
        resolveInvoke = () => {
          releases += 1;
          resolve();
        };
      }),
    );

    const p1 = windowMinimize({ invoke });
    const p2 = windowMinimize({ invoke });
    expect(invoke).toHaveBeenCalledTimes(1);
    resolveInvoke?.();
    await Promise.all([p1, p2]);
    expect(releases).toBe(1);
  });
});

describe("N1S3 maximize IPC coalesce", () => {
  it("coalesces overlapping maximize + unmaximize into one in-flight", async () => {
    let releases = 0;
    let resolveInvoke: (() => void) | null = null;
    const invoke = vi.fn(
      () => new Promise<void>((resolve) => {
        resolveInvoke = () => {
          releases += 1;
          resolve();
        };
      }),
    );

    const p1 = windowMaximize({ invoke, nowMs: 3_000_000 });
    const p2 = windowUnmaximize({ invoke, nowMs: 3_000_010 });
    expect(invoke).toHaveBeenCalledTimes(1);
    expect(invoke).toHaveBeenCalledWith("window_maximize");
    resolveInvoke?.();
    await Promise.all([p1, p2]);
    expect(releases).toBe(1);
  });

  it("updates probe cache after maximize so cooldown skips re-probe", async () => {
    const invoke = vi.fn(async (cmd: string) => {
      if (cmd === "window_maximize") {
        return undefined;
      }
      if (cmd === "window_is_maximized") {
        return false;
      }
      return undefined;
    });
    const t0 = 4_000_000;
    await windowMaximize({ invoke, nowMs: t0 });
    const cached = await windowIsMaximized({ invoke, nowMs: t0 + 50 });
    expect(cached).toBe(true);
    expect(invoke).toHaveBeenCalledTimes(1);
    expect(invoke).toHaveBeenCalledWith("window_maximize");
  });
});
