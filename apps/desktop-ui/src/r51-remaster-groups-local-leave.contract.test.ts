import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R51 remaster Groups local leave", () => {
  it("pins design · multiparty leave not claimed", () => {
    const design = readText(
      "specs/backend/r51-remaster-groups-local-leave-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r51-remaster-groups-local-leave.md");
    expect(design).toContain("leaveJoined");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/multiparty leave Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-leave-confirm");
  });

  it("wires leaveJoined without PWA community dump", () => {
    const ports = readText("apps/desktop-ui/src/groups/ports.ts");
    const lab = readText("apps/desktop-ui/src/groups/lab-joined-groups-ports.ts");
    const native = readText("apps/desktop-ui/src/groups/native-joined-groups-ports.ts");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(ports).toContain("leaveJoined");
    expect(lab).toContain("leaveJoined");
    expect(native).toContain("group-left.v1.json");
    expect(native).toContain("leaveJoined");
    expect(door).toContain("groups-leave");
    expect(door).toContain("multiparty leave Pass not claimed");
    expect(door).not.toContain("@/app/features");
  });
});
