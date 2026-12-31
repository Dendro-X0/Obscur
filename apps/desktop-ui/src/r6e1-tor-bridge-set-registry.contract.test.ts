import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  selectTorBridgeSet,
  seedTorBridgeSetRegistry,
  TOR_BRIDGE_SET_ORDER,
} from "./tor/tor-bridge-sets";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6e1 Tor bridge-set registry", () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
      dispatchEvent: vi.fn(),
    });
  });

  it("design + frontend spec lock honesty · no Tor Verified invent", () => {
    const design = readText("specs/backend/r6e1-tor-bridge-set-registry-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6e1-tor-bridge-set-registry.md");
    const charter = readText("specs/backend/tor-auto-bridge-failover-charter-2026-11.md");
    expect(design).toContain("torBridgeSets");
    expect(design).toContain("≠ Tor Verified");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(spec).toContain("tor-bridge-sets");
    expect(spec).toContain("tor-bridge-set-next");
    expect(charter).toContain("E1");
  });

  it("panel exposes bridge-set switch without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    expect(panel).toContain('data-testid="tor-bridge-sets"');
    expect(panel).toContain('data-testid="tor-bridge-set-prev"');
    expect(panel).toContain('data-testid="tor-bridge-set-next"');
    expect(panel).toContain("selectTorBridgeSet");
    expect(panel).toContain("upsertTorBridgeSet");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
  });

  it("switch honesty never claims Verified Pass", () => {
    const seed = seedTorBridgeSetRegistry();
    expect(seed.sets.recommended.source).toBe("obfs4");
    const profileId = `r6e1-contract-${Date.now()}`;
    for (const id of TOR_BRIDGE_SET_ORDER) {
      const selected = selectTorBridgeSet(profileId, id);
      expect(selected.honesty).toContain("≠ Tor Verified");
      expect(selected.honesty).not.toMatch(/Verified\s*Pass/i);
    }
  });
});
