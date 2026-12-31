/**
 * K36 / #2099 — remaster consumes only K6 frozen IPC (one hop).
 * Soft L3 invent not claimed · Tor Verified not claimed · ≠ U1 visual extract.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  isK36EngineMethod,
  isK36ShellCommand,
  K36_DM_METHODS,
  K36_ENGINE_IDS,
  K36_IPC_SCHEMA_VERSION,
  K36_PERSISTENCE_METHODS,
  K36_PRIVATE_TRUST_METHODS,
  K36_SHELL_AUTH_STORAGE_COMMANDS,
  K36_SHELL_ENGINE_COMMANDS,
  K36_SHELL_PROFILE_COMMANDS,
  K36_TRANSPORT_METHODS,
  K36_WORKSPACE_METHODS,
} from "./k36-remaster-ipc-consumer-allowlist";

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC_ROOT = HERE;
const REPO_ROOT = join(HERE, "../../..");
const IPC_RS = join(REPO_ROOT, "packages/libobscur/src/ipc/mod.rs");

const collectTsFiles = (dir: string, out: string[] = []): string[] => {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.includes(".contract.test.")) {
      continue;
    }
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      collectTsFiles(full, out);
      continue;
    }
    if (/\.(ts|tsx)$/.test(name) && !name.endsWith(".test.ts") && !name.endsWith(".test.tsx")) {
      out.push(full);
    }
  }
  return out;
};

/** Parse `pub const NAME: &[&str] = &[ ... ];` string arrays from ipc/mod.rs. */
const parseRustStrSlice = (source: string, constName: string): string[] => {
  const re = new RegExp(
    `pub const ${constName}:\\s*&\\[&str]\\s*=\\s*&\\[([\\s\\S]*?)\\];`,
  );
  const match = source.match(re);
  if (!match?.[1]) {
    throw new Error(`missing Rust const ${constName}`);
  }
  return [...match[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
};

describe("K36 remaster IPC consumer allowlist", () => {
  it("pins design · Tor Verified / Soft L3 invent not claimed", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k36-remaster-ipc-consumer-allowlist-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K36");
    expect(design).toContain("K6");
    expect(design).toContain("Tor Verified");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(K36_IPC_SCHEMA_VERSION).toBe(1);
  });

  it("TS mirror matches libobscur::ipc freeze catalogs", () => {
    const rust = readFileSync(IPC_RS, "utf8");
    expect(parseRustStrSlice(rust, "ENGINE_IDS")).toEqual([...K36_ENGINE_IDS]);
    expect(parseRustStrSlice(rust, "DM_METHODS")).toEqual([...K36_DM_METHODS]);
    expect(parseRustStrSlice(rust, "WORKSPACE_METHODS")).toEqual([...K36_WORKSPACE_METHODS]);
    expect(parseRustStrSlice(rust, "TRANSPORT_METHODS")).toEqual([...K36_TRANSPORT_METHODS]);
    expect(parseRustStrSlice(rust, "PERSISTENCE_METHODS")).toEqual([...K36_PERSISTENCE_METHODS]);
    expect(parseRustStrSlice(rust, "PRIVATE_TRUST_METHODS")).toEqual([
      ...K36_PRIVATE_TRUST_METHODS,
    ]);
    expect(parseRustStrSlice(rust, "SHELL_AUTH_STORAGE_COMMANDS")).toEqual([
      ...K36_SHELL_AUTH_STORAGE_COMMANDS,
    ]);
    expect(parseRustStrSlice(rust, "SHELL_ENGINE_COMMANDS")).toEqual([
      ...K36_SHELL_ENGINE_COMMANDS,
    ]);
    expect(parseRustStrSlice(rust, "SHELL_PROFILE_COMMANDS")).toEqual([
      ...K36_SHELL_PROFILE_COMMANDS,
    ]);
  });

  it("scans remaster src: shell invoke cmds + engine methods ⊆ freeze", () => {
    const files = collectTsFiles(SRC_ROOT);
    expect(files.length).toBeGreaterThan(50);
    const shellHits: string[] = [];
    const methodHits: string[] = [];

    const shellInvokeRe =
      /(?:invoke|invokeNativeCommand)\s*(?:<[^>]*>)?\s*\(\s*["']([a-zA-Z0-9_]+)["']/g;
    /** TitleBar: `resolveTauriInvoke()?.("window_minimize")` */
    const optionalInvokeRe = /\?\.\(\s*["']([a-zA-Z0-9_]+)["']/g;
    const constCmdRe =
      /(?:NATIVE_[A-Z0-9_]+_CMD|CMD)\s*=\s*["']([a-zA-Z0-9_]+)["']/g;
    const engineMethodRe =
      /engine\s*:\s*["']([a-zA-Z]+)["'][\s\S]{0,200}?method\s*:\s*["']([a-zA-Z0-9]+)["']/g;
    const methodEngineRe =
      /method\s*:\s*["']([a-zA-Z0-9]+)["'][\s\S]{0,200}?engine\s*:\s*["']([a-zA-Z]+)["']/g;

    for (const file of files) {
      // Allowlist module itself may mention catalogs — skip self.
      if (file.endsWith("k36-remaster-ipc-consumer-allowlist.ts")) {
        continue;
      }
      const text = readFileSync(file, "utf8");
      const rel = relative(REPO_ROOT, file);

      for (const re of [shellInvokeRe, optionalInvokeRe, constCmdRe]) {
        re.lastIndex = 0;
        let m: RegExpExecArray | null;
        while ((m = re.exec(text)) !== null) {
          const cmd = m[1];
          if (!isK36ShellCommand(cmd)) {
            shellHits.push(`${rel} :: ${cmd}`);
          }
        }
      }

      for (const re of [engineMethodRe, methodEngineRe]) {
        re.lastIndex = 0;
        let m: RegExpExecArray | null;
        while ((m = re.exec(text)) !== null) {
          const engine = re === engineMethodRe ? m[1] : m[2];
          const method = re === engineMethodRe ? m[2] : m[1];
          if (engine === "auth") {
            methodHits.push(`${rel} :: auth:${method} (auth is shell-only)`);
            continue;
          }
          if (!isK36EngineMethod(engine, method)) {
            methodHits.push(`${rel} :: ${engine}.${method}`);
          }
        }
      }
    }

    expect(shellHits, shellHits.join("\n")).toEqual([]);
    expect(methodHits, methodHits.join("\n")).toEqual([]);
  });
});
