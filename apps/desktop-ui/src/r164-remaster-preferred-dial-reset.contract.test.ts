import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R164 remaster preferred dial reset", () => {
  it("pins design · Soft L3 / Continuity / video usable / conference invent not claimed", () => {
    const design = readText(
      "specs/backend/r164-remaster-preferred-dial-reset-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r164-remaster-preferred-dial-reset.md");
    expect(design).toContain("settings-preferred-dial-reset");
    expect(design).toContain("clearPreferredDialType");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-preferred-dial-reset");
  });

  it("wires preferred dial reset without MainShell dump", () => {
    const helper = readText("apps/desktop-ui/src/voice/preferred-dial-type.ts");
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(helper).toContain("clearPreferredDialType");
    expect(door).toContain("settings-preferred-dial-reset");
    expect(door).toContain("clearPreferredDialType(props.profileId)");
    expect(door).not.toContain("@/app/features");
  });
});
