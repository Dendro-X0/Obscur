import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { PT_BUNDLE_CLAIMABLE } from "./tor/tor-pt-guide-honesty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6m3 ship PT from Expert Bundle (Cut D2)", () => {
  it("design locks build-time extract · claimable after L3 · no runtime download", () => {
    const design = readText("specs/backend/r6m3-ship-pt-expert-bundle-design-2026-11.md");
    expect(design).toContain("PluggableTransports");
    expect(design).toContain("lyrebird");
    expect(design).toContain("setup-tor");
    expect(design).toContain("ptBundleClaimable true");
    expect(design).toContain("no silent runtime download");
    expect(design).not.toMatch(/PT install\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
  });

  it("setup-tor extracts lyrebird into PluggableTransports · tauri resources wire", () => {
    const setup = readText("scripts/setup-tor.mjs");
    const tauri = readText("apps/desktop/src-tauri/tauri.conf.json");
    expect(setup).toContain("ensurePluggableTransports");
    expect(setup).toContain("ptExtractedPath");
    expect(setup).toContain("pluggable_transports/lyrebird");
    expect(setup).toContain("PluggableTransports");
    expect(setup).toContain("no silent runtime download");
    expect(setup).not.toMatch(/fetch\(|XMLHttpRequest|at runtime download/i);
    expect(tauri).toMatch(/"PluggableTransports\/?"/);
  });

  it("gateway prefers ship dirs · snowflake falls back to lyrebird", () => {
    const gateway = readText("apps/tor-gateway/src/tor_manager.rs");
    expect(gateway).toContain('join("resources").join("PluggableTransports")');
    expect(gateway).toContain("../desktop/src-tauri");
    const snowflakeBlock = gateway.slice(
      gateway.indexOf("pub fn resolve_snowflake_bin"),
      gateway.indexOf("fn first_existing_pt"),
    );
    expect(snowflakeBlock).toContain("lyrebird.exe");
    expect(snowflakeBlock).toContain("lyrebird");
  });

  it("PT_BUNDLE_CLAIMABLE true after L3 · ship layout file present when setup ran", () => {
    expect(PT_BUNDLE_CLAIMABLE).toBe(true);
    const ptDir = join(REPO_ROOT, "apps/desktop/src-tauri/PluggableTransports");
    const candidates = ["lyrebird.exe", "lyrebird"].map((name) => join(ptDir, name));
    const present = candidates.find((path) => existsSync(path));
    expect(present, "run scripts/setup-tor.mjs so lyrebird lands under PluggableTransports").toBeTruthy();
    if (present) {
      expect(statSync(present).size).toBeGreaterThan(0);
    }
  });
});
