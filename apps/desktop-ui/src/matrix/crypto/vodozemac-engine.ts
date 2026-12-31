/**
 * MP3c / vodozemac wasm tip — thin loader for @kinsh/vodozemac-wasm (Olm + Megolm).
 * Browser: own WASM URL (vite deps sibling fetch returns HTML) · ≠ Olm Pass.
 */

import type {
  Account,
  GroupSession,
  InboundGroupSession,
  Session,
} from "@kinsh/vodozemac-wasm";

export type VodozemacModule = {
  Account: typeof Account;
  GroupSession: typeof GroupSession;
  InboundGroupSession: typeof InboundGroupSession;
  Session: typeof Session;
  default?: ((moduleOrPath?: unknown) => Promise<unknown>) | unknown;
  init?: (moduleOrPath?: unknown) => Promise<unknown>;
  module_start?: () => void;
};

let cached: VodozemacModule | null = null;
let initPromise: Promise<VodozemacModule> | null = null;

type NodeProcessLike = Readonly<{ versions?: Readonly<{ node?: string }> }>;

const isNodeRuntime = (): boolean => {
  const proc = (globalThis as { process?: NodeProcessLike }).process;
  return Boolean(proc?.versions?.node);
};

/**
 * Vite/Vitest often resolve the package `browser` export. Under Node we load
 * `pkg-node` directly so WASM is sync-initialized (no unreachable Account).
 */
const importVodozemacModule = async (): Promise<VodozemacModule> => {
  if (isNodeRuntime()) {
    const { createRequire } = await import("node:module");
    // CJS require preserves pkg-node sync WASM init (Vitest ESM import can break it).
    const require = createRequire(import.meta.url);
    return require("@kinsh/vodozemac-wasm") as VodozemacModule;
  }
  return await import("@kinsh/vodozemac-wasm") as unknown as VodozemacModule;
};

/**
 * vodozemac wasm tip — Vite optimizeDeps prebundle moves JS to `.vite/deps`, so
 * package `new URL("…_bg.wasm", import.meta.url)` fetches HTML SPA fallback.
 * Own the asset URL via alias `@obscur/vodozemac-wasm-bg?url`.
 */
const loadBrowserVodozemacWasmUrl = async (): Promise<string> => {
  const mod = await import("@obscur/vodozemac-wasm-bg?url");
  return String((mod as { default: string }).default);
};

const initBrowserWasm = async (mod: VodozemacModule): Promise<void> => {
  const wasmUrl = await loadBrowserVodozemacWasmUrl();
  if (typeof mod.default === "function") {
    await mod.default(wasmUrl);
    return;
  }
  if (typeof mod.init === "function") {
    await mod.init(wasmUrl);
    return;
  }
  if (typeof mod.module_start === "function") {
    mod.module_start();
  }
};

export const loadVodozemac = async (): Promise<VodozemacModule> => {
  if (cached) {
    return cached;
  }
  if (!initPromise) {
    initPromise = (async () => {
      const mod = await importVodozemacModule();
      // Node pkg-node already instantiates WASM at import; calling default can break it.
      if (!isNodeRuntime()) {
        await initBrowserWasm(mod);
      }
      cached = mod;
      return mod;
    })();
  }
  return initPromise;
};

export const parseJsonObject = (raw: string): Record<string, unknown> => {
  try {
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? parsed as Record<string, unknown>
      : {};
  } catch {
    return {};
  }
};
