import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R155 remaster Groups member copy pubkey", () => {
  it("pins design · Soft L3 / Continuity / multiparty invent not claimed", () => {
    const design = readText(
      "specs/backend/r155-remaster-groups-member-copy-pubkey-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r155-remaster-groups-member-copy-pubkey.md");
    expect(design).toContain("groups-member-copy-pubkey");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-member-copy-pubkey");
  });

  it("wires member copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-member-copy-pubkey");
    expect(door).toContain("copyMessagePlaintext(member.memberPubkey)");
    expect(door).not.toContain("@/app/features");
  });
});
