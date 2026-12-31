import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R29 remaster DR session meta (read-only)", () => {
  it("pins design · Soft L3 Fixed / Olm not claimed · no session_blob on list", () => {
    const design = readText(
      "specs/backend/r29-remaster-dr-session-meta-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r29-remaster-dr-session-meta.md");
    expect(design).toContain("DrSessionMetaPorts");
    expect(design).toContain("not claimed");
    expect(design).toContain("session_blob");
    expect(design).not.toMatch(/Olm\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-dr-sessions");
    expect(spec).toContain("settings-dr-sessions-list");
    expect(spec).toContain("Never `session_blob`");
  });

  it("wires prefer-native ports without PWA dump or blob invent", () => {
    const native = readText(
      "apps/desktop-ui/src/settings/native-dr-session-meta-ports.ts",
    );
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const app = readText("apps/desktop-ui/src/App.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(native).toContain("buildPrivateTrustListDrSessionsRequest");
    expect(native).toContain("never returns session_blob");
    expect(native).toContain("blobLen");
    expect(native).not.toContain("sessionBlob:");
    expect(door).toContain("drSessionMetaPorts");
    expect(door).toContain("settings-dr-sessions");
    expect(door).toContain("session_blob not shown");
    expect(door).not.toContain("@/app/features");
    expect(app).toContain("resolveDesktopUiDrSessionMetaPorts");
    expect(app).toContain("drSessionMetaPorts={resolvedDrSessionMeta.ports}");
    expect(home).toContain("drSessionMetaPorts");
    expect(home).not.toContain("@/app/features");
  });
});
