import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createLabTorPorts } from "./tor/lab-tor-ports";
import {
  readTorConfigMode,
  writeTorConfigMode,
} from "./tor/tor-config-mode";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6i Tor config Basic / Advanced IA", () => {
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
    const design = readText("specs/backend/r6i-tor-config-basic-advanced-ia-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6i-tor-config-basic-advanced-ia.md");
    expect(design).toContain("torConfigMode");
    expect(design).toContain("Tor Verified");
    expect(design).toMatch(/not\*\* claimed|≠ Tor Verified|Verified \*\*not\*\*/i);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(spec).toContain("tor-config-mode-basic");
    expect(spec).toContain("tor-config-mode-advanced");
    expect(spec).toContain("≠ Tor Verified");
  });

  it("panel exposes Basic/Advanced without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(panel).toContain('data-testid="tor-config-mode-basic"');
    expect(panel).toContain('data-testid="tor-config-mode-advanced"');
    expect(panel).toContain("writeTorConfigMode");
    expect(panel).toContain("isAdvanced");
    expect(panel).toContain('data-testid="tor-bridges-obfs4"');
    expect(panel).toContain('data-testid="tor-bridges-import-tb"');
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
    expect(door).toContain("profileId={props.profileId}");
  });

  it("residue mode persists · lab Tor honesty stays unverified", () => {
    const profileId = `r6i-${Date.now()}`;
    expect(readTorConfigMode(profileId)).toBe("basic");
    writeTorConfigMode(profileId, "advanced");
    expect(readTorConfigMode(profileId)).toBe("advanced");
    const ports = createLabTorPorts({ profileId });
    expect(ports.getStatus().honesty.torVerifiedClaimed).toBe(false);
  });
});
