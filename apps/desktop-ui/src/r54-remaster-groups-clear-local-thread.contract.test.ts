import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R54 remaster Groups clear local thread", () => {
  it("pins design · multiparty wipe not claimed", () => {
    const design = readText(
      "specs/backend/r54-remaster-groups-clear-local-thread-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r54-remaster-groups-clear-local-thread.md");
    expect(design).toContain("clearLocalThread");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/multiparty wipe Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-clear-thread-confirm");
  });

  it("wires clearLocalThread without PWA community dump", () => {
    const ports = readText("apps/desktop-ui/src/groups/ports.ts");
    const lab = readText("apps/desktop-ui/src/groups/lab-joined-groups-ports.ts");
    const native = readText("apps/desktop-ui/src/groups/native-joined-groups-ports.ts");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(ports).toContain("clearLocalThread");
    expect(lab).toContain("clearLocalThread");
    expect(native).toContain("clearLocalThread");
    expect(native).toContain("buildWorkspaceInsertGroupTombstoneRequest");
    expect(door).toContain("groups-clear-thread");
    expect(door).toContain("multiparty wipe Pass not claimed");
    expect(door).not.toContain("@/app/features");
  });
});
