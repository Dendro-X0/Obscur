import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R120 remaster export call records plaintext", () => {
  it("pins design · Soft L3 / conference / cloud export invent not claimed", () => {
    const design = readText(
      "specs/backend/r120-remaster-export-call-records-plaintext-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r120-remaster-export-call-records-plaintext.md");
    expect(design).toContain("formatCallRecordsPlaintext");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-call-records-export");
  });

  it("wires export without MainShell dump", () => {
    const helper = readText("apps/desktop-ui/src/voice/export-call-records-plaintext.ts");
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(helper).toContain("formatCallRecordsPlaintext");
    expect(door).toContain("formatCallRecordsPlaintext");
    expect(door).toContain("settings-call-records-export");
    expect(door).not.toContain("@/app/features");
  });
});
