import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R125 remaster preferred dial type", () => {
  it("pins design · video usable / conference invent not claimed", () => {
    const design = readText(
      "specs/backend/r125-remaster-preferred-dial-type-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r125-remaster-preferred-dial-type.md");
    expect(design).toContain("preferred-dial-type");
    expect(design).toContain("data-preferred-dial");
    expect(design).toContain("not claimed");
    expect(spec).toContain("settings-preferred-dial");
  });

  it("wires preferred dial without MainShell dump", () => {
    const helper = readText("apps/desktop-ui/src/voice/preferred-dial-type.ts");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(helper).toContain("readPreferredDialType");
    expect(helper).toContain("writePreferredDialType");
    expect(home).toContain("data-preferred-dial");
    expect(home).toContain("writePreferredDialType");
    expect(door).toContain("settings-preferred-dial");
    expect(home).not.toContain("@/app/features");
  });
});
