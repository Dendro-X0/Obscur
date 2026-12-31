import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  mapTauriTorStatusSnapshot,
  TOR_STATUS_CMD,
} from "./tor/tauri-tor-status";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6n remaster Tor Tauri status probe", () => {
  it("design + frontend spec lock Tauri-first · ≠ Tor Verified", () => {
    const design = readText(
      "specs/backend/r6n-remaster-tor-tauri-status-probe-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r6n-remaster-tor-tauri-status.md");
    expect(design).toContain("get_tor_status");
    expect(design).toContain("lifecycleReady");
    expect(design).toContain("≠ invent Verified");
    expect(design).toMatch(/HTTP.*fallback|fallback.*HTTP/i);
    expect(spec).toContain("tor-honesty-badge");
    expect(spec).toContain("get_tor_status");
    expect(spec).toContain("≠ Tor Verified");
  });

  it("ports prefer Tauri probe · HTTP remains fallback", () => {
    const ports = readText("apps/desktop-ui/src/tor/gateway-tor-ports.ts");
    const helper = readText("apps/desktop-ui/src/tor/tauri-tor-status.ts");
    expect(helper).toContain(TOR_STATUS_CMD);
    expect(helper).toContain("mapTauriTorStatusSnapshot");
    expect(helper).toContain("lifecycleReady");
    expect(ports).toContain("probeTorStatusViaTauri");
    expect(ports).toContain("probeTorGatewayStatus");
    expect(ports).not.toMatch(/from ["']@\/app\/features/);
  });

  it("lifecycleReady maps ready · dial ready flag never invents Verified", () => {
    const probed = mapTauriTorStatusSnapshot({
      state: "connected",
      ready: false,
      lifecycleReady: true,
      gatewayReachable: true,
      proxyUrl: "socks5h://127.0.0.1:9050",
    });
    expect(probed.phase).toBe("ready");
    expect(probed.ok).toBe(true);
    const honestyDetail = readText("apps/desktop-ui/src/tor/tor-honesty.ts");
    expect(honestyDetail).toContain("torVerifiedClaimed: false");
  });
});
