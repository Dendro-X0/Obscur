import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R32 remaster Settings list refresh", () => {
  it("pins design · Soft L3 Fixed / conference / session_blob not claimed", () => {
    const design = readText(
      "specs/backend/r32-remaster-settings-list-refresh-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r32-remaster-settings-list-refresh.md");
    expect(design).toContain("Refresh");
    expect(design).toContain("not claimed");
    expect(design).toContain("session_blob");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-call-records-refresh");
    expect(spec).toContain("settings-dm-tombstones-refresh");
    expect(spec).toContain("settings-dr-sessions-refresh");
  });

  it("wires refresh without PWA dump · Soft L3 invent · blob return", () => {
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("settings-call-records-refresh");
    expect(door).toContain("settings-dm-tombstones-refresh");
    expect(door).toContain("settings-dr-sessions-refresh");
    expect(door).toContain("refreshCallRecords");
    expect(door).toContain("refreshDmTombstones");
    expect(door).toContain("refreshDrSessions");
    expect(door).toContain("≠ conference invent");
    expect(door).toContain("session_blob not shown");
    expect(door).not.toContain("@/app/features");
    expect(door).not.toMatch(/return\s+.*session_blob/);
  });
});
