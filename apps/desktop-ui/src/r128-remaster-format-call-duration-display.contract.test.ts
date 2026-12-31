import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R128 remaster format call duration display", () => {
  it("pins design · Soft L3 / conference invent not claimed", () => {
    const design = readText(
      "specs/backend/r128-remaster-format-call-duration-display-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r128-remaster-format-call-duration-display.md");
    expect(design).toContain("formatCallDurationMs");
    expect(design).toContain("not claimed");
    expect(spec).toContain("formatCallDurationMs");
  });

  it("wires duration helper into Settings and export without MainShell", () => {
    const helper = readText("apps/desktop-ui/src/voice/format-call-duration.ts");
    const exportHelper = readText("apps/desktop-ui/src/voice/export-call-records-plaintext.ts");
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(helper).toContain("formatCallDurationMs");
    expect(exportHelper).toContain("formatCallDurationMs");
    expect(door).toContain("formatCallDurationMs");
    expect(door).not.toContain("@/app/features");
  });
});
