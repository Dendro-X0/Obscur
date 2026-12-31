/**
 * K92 / #2750 — Tauri session hydrate-suppress thin-wrap Landed.
 * Tor Verified not claimed · keychain-in-kernel not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  K92_AUTH_SESSION_LEASE_NOTE_MARKER,
  K92_FROM_K91_NEXT,
  K92_HYDRATE_SUPPRESS_STORE_PATH,
  K92_NEXT_RESIDUAL_CUT_ID,
  K92_NOSTR_KEYS_MAP_STAYS_SHELL,
  K92_OS_KEYCHAIN_STAYS_SHELL,
  K92_R1_HYDRATE_SUPPRESS_KERNEL_OWNED,
  K92_TAURI_SESSION_HYDRATE_SUPPRESS_THIN_WRAP_TIP,
} from "./k92-tauri-session-hydrate-suppress-thin-wrap";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K92 Tauri session hydrate-suppress thin-wrap", () => {
  it("pins design · kernel store · shell keychain · NEXT K93 · Tor refuse", () => {
    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/k92-tauri-session-hydrate-suppress-thin-wrap-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("K92");
    expect(design).toContain("HydrateSuppressStore");
    expect(design).toContain("OS keychain stays shell");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/keychain-in-kernel\s*\*\*Pass\*\*/);

    const storePath = join(REPO_ROOT, K92_HYDRATE_SUPPRESS_STORE_PATH);
    expect(existsSync(storePath)).toBe(true);
    const store = readFileSync(storePath, "utf8");
    expect(store).toContain("struct HydrateSuppressStore");
    expect(store).toContain("may_auto_hydrate");

    const session = readFileSync(
      join(REPO_ROOT, "apps/desktop/src-tauri/src/session.rs"),
      "utf8",
    );
    expect(session).toContain("libobscur::auth::HydrateSuppressStore");
    expect(session).not.toContain("HashSet<String>");

    const ipc = readFileSync(
      join(REPO_ROOT, "packages/libobscur/src/ipc/mod.rs"),
      "utf8",
    );
    expect(ipc).toContain(K92_AUTH_SESSION_LEASE_NOTE_MARKER);

    expect(K92_TAURI_SESSION_HYDRATE_SUPPRESS_THIN_WRAP_TIP).toBe(true);
    expect(K92_R1_HYDRATE_SUPPRESS_KERNEL_OWNED).toBe(true);
    expect(K92_OS_KEYCHAIN_STAYS_SHELL).toBe(true);
    expect(K92_NOSTR_KEYS_MAP_STAYS_SHELL).toBe(true);
    expect(K92_FROM_K91_NEXT).toBe("K92");
    expect(K92_NEXT_RESIDUAL_CUT_ID).toBe("K93");
  });
});
