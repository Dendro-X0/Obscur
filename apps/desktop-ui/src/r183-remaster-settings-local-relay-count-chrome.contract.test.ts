import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R183 remaster Settings local relay count chrome", () => {
  it("pins design · Soft L3 / Continuity / live mesh / Tor Verified invent not claimed", () => {
    const design = readText(
      "specs/backend/r183-remaster-settings-local-relay-count-chrome-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r183-remaster-settings-local-relay-count-chrome.md");
    expect(design).toContain("settings-relay-count");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-relay-count");
  });

  it("wires local relay count without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("settings-relay-count");
    expect(door).toContain("residue.relayList.length");
    expect(door).not.toContain("@/app/features");
  });
});
