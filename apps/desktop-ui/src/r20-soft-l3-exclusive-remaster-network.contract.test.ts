import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  DEFAULT_SOFT_L3_EXCLUSIVE_RELAY_URL,
  resolveSoftL3ExclusiveRelayUrl,
} from "./trust/SoftL3ExclusivePanel";

const root = join(dirname(fileURLToPath(import.meta.url)), "../../..");
const readText = (rel: string) => readFileSync(join(root, rel), "utf8");

describe("R20 Soft L3 exclusive remaster Network", () => {
  it("pins design · Soft L3 Fixed not claimed", () => {
    const design = readText("specs/backend/r20-soft-l3-exclusive-remaster-network-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r20-soft-l3-exclusive-remaster-network.md");
    expect(design).toContain("Soft L3 Fixed");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(design).toContain("soft-l3-exclusive");
    expect(spec).toContain("soft-l3-exclusive");
    expect(spec).toContain("MainShell");
  });

  it("Settings Network mounts SoftL3ExclusivePanel with exclusive markers", () => {
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const panel = readText("apps/desktop-ui/src/trust/SoftL3ExclusivePanel.tsx");
    expect(settings).toContain("SoftL3ExclusivePanel");
    expect(panel).toContain('data-testid="soft-l3-exclusive"');
    expect(panel).toContain("Connected 1/1");
    expect(panel).toContain("exclusive listen");
    expect(panel).not.toContain("@/app/features");
  });

  it("defaults Soft L3 exclusive relay to lab :7000", () => {
    expect(DEFAULT_SOFT_L3_EXCLUSIVE_RELAY_URL).toBe("ws://127.0.0.1:7000");
    expect(resolveSoftL3ExclusiveRelayUrl(null)).toBe("ws://127.0.0.1:7000");
    expect(resolveSoftL3ExclusiveRelayUrl("  ws://127.0.0.1:7001  ")).toBe("ws://127.0.0.1:7001");
  });
});
