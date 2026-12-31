import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R71 remaster export local thread plaintext", () => {
  it("pins design · Soft L3 / Continuity / peer share invent not claimed", () => {
    const design = readText(
      "specs/backend/r71-remaster-export-local-thread-plaintext-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r71-remaster-export-local-thread-plaintext.md");
    expect(design).toContain("formatThreadPlaintext");
    expect(design).toContain("downloadThreadPlaintext");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-export-thread");
    expect(spec).toContain("groups-export-thread");
  });

  it("wires export controls without MainShell dump", () => {
    const helper = readText("apps/desktop-ui/src/private-trust/export-thread-plaintext.ts");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const threadActions = readText("apps/desktop-ui/src/private-trust/chrome/ChatsThreadHeaderActions.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(helper).toContain("formatThreadPlaintext");
    expect(helper).toContain("downloadThreadPlaintext");
    expect(helper).toContain("≠ Soft L3 invent");
    expect(home + threadActions).toContain("chats-export-thread");
    expect(home).toContain("downloadThreadPlaintext");
    expect(door).toContain("groups-export-thread");
    expect(door).toContain("downloadThreadPlaintext");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
