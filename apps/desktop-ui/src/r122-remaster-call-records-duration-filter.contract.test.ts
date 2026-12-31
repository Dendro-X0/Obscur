import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R122 remaster call records duration filter", () => {
  it("pins design · Soft L3 / conference / FTS invent not claimed", () => {
    const design = readText(
      "specs/backend/r122-remaster-call-records-duration-filter-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r122-remaster-call-records-duration-filter.md");
    expect(design).toContain("filterCallRecordRowsByDuration");
    expect(design).toContain("not claimed");
    expect(spec).toContain("settings-call-records-duration");
  });

  it("wires duration filter without MainShell dump", () => {
    const helper = readText("apps/desktop-ui/src/voice/filter-call-records-duration.ts");
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const pipeline = readText("apps/desktop-ui/src/voice/filter-call-records.ts");
    expect(helper).toContain("filterCallRecordRowsByDuration");
    expect(pipeline).toContain("filterCallRecordRowsByDuration");
    expect(door).toContain("settings-call-records-duration");
    expect(door).not.toContain("@/app/features");
  });
});
