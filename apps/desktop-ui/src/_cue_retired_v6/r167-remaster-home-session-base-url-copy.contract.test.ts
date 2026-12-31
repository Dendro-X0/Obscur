import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R167 remaster home session base URL copy", () => {
  it("pins design · Soft L3 / Continuity / P4i live invent not claimed", () => {
    const design = readText(
      "specs/backend/r167-remaster-home-session-base-url-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r167-remaster-home-session-base-url-copy.md");
    expect(design).toContain("home-session-base-url-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("home-session-base-url-copy");
  });

  it("wires home base URL copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/private-trust/PrivateHomeSessionDoor.tsx");
    expect(door).toContain("home-session-base-url-copy");
    expect(door).toContain("copyMessagePlaintext(baseUrl)");
    expect(door).not.toContain("@/app/features");
  });
});
