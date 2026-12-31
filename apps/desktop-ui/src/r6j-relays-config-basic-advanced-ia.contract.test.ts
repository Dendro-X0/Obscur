import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  readRelayConfigMode,
  writeRelayConfigMode,
} from "./settings/relay-config-mode";
import { applyDefaultPublicRelayPack } from "./settings/remaster-relay-presets";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6j Relays config Basic / Advanced IA", () => {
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

  it("design + frontend spec lock honesty · no Tor Verified / live mesh invent", () => {
    const design = readText("specs/backend/r6j-relays-config-basic-advanced-ia-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6j-relays-config-basic-advanced-ia.md");
    expect(design).toContain("relayConfigMode");
    expect(design).toContain("applyDefaultPublicRelayPack");
    expect(design).toMatch(/not\*\* claimed|≠ Tor Verified|Verified \*\*not\*\*/i);
    expect(design).toContain("live mesh");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(spec).toContain("relay-config-mode-basic");
    expect(spec).toContain("relay-pack-default-public");
    expect(spec).toContain("≠ live mesh");
  });

  it("SettingsDoor exposes Basic/Advanced without PWA feature imports", () => {
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain('data-testid="relay-config-mode-basic"');
    expect(door).toContain('data-testid="relay-config-mode-advanced"');
    expect(door).toContain('data-testid="relay-pack-default-public"');
    expect(door).toContain("isRelayAdvanced");
    expect(door).toContain("...current.uiSettings");
    expect(door).not.toMatch(/from ["']@\/app\/features/);
  });

  it("residue mode + default pack persist without claiming mesh", () => {
    const profileId = `r6j-${Date.now()}`;
    expect(readRelayConfigMode(profileId)).toBe("basic");
    writeRelayConfigMode(profileId, "advanced");
    expect(readRelayConfigMode(profileId)).toBe("advanced");
    const pack = applyDefaultPublicRelayPack(profileId);
    expect(pack.relayList.length).toBeGreaterThanOrEqual(3);
  });
});
