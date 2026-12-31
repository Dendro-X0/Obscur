import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R61 remaster Groups delete local message", () => {
  it("pins design · Soft L3 / multiparty / peer delete invent not claimed", () => {
    const design = readText(
      "specs/backend/r61-remaster-groups-delete-local-message-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r61-remaster-groups-delete-local-message.md");
    expect(design).toContain("deleteLocalMessage");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-thread-delete-local");
  });

  it("wires deleteLocalMessage without MainShell dump", () => {
    const ports = readText("apps/desktop-ui/src/groups/ports.ts");
    const lab = readText("apps/desktop-ui/src/groups/lab-joined-groups-ports.ts");
    const native = readText("apps/desktop-ui/src/groups/native-joined-groups-ports.ts");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(ports).toContain("deleteLocalMessage");
    expect(lab).toContain("deleteLocalMessage");
    expect(native).toContain("deleteLocalMessage");
    expect(native).toContain("buildWorkspaceInsertGroupTombstoneRequest");
    expect(door).toContain("groups-thread-delete-local");
    expect(door).toContain("onDeleteLocalMessage");
    expect(door).not.toContain("@/app/features");
  });
});
