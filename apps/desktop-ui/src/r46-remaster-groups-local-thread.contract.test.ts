import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R46 remaster Groups local thread", () => {
  it("pins design · multiparty Pass not claimed", () => {
    const design = readText(
      "specs/backend/r46-remaster-groups-local-thread-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r46-remaster-groups-local-thread.md");
    expect(design).toContain("listMessages");
    expect(design).toContain("sendMessage");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/multiparty Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-thread-send");
  });

  it("wires local thread without PWA community dump", () => {
    const ports = readText("apps/desktop-ui/src/groups/ports.ts");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const lab = readText("apps/desktop-ui/src/groups/lab-joined-groups-ports.ts");
    const native = readText("apps/desktop-ui/src/groups/native-joined-groups-ports.ts");
    expect(ports).toContain("listMessages");
    expect(ports).toContain("sendMessage");
    expect(door).toContain("groups-thread");
    expect(door).toContain("groups-thread-send");
    expect(door).toContain("multiparty sync Pass not claimed");
    expect(door).not.toContain("@/app/features");
    expect(lab).toContain("sendMessage");
    expect(native).toContain("buildWorkspaceListGroupMessagesRequest");
    expect(native).toContain("buildWorkspaceInsertGroupMessageRequest");
    expect(native).not.toContain("@/app/features");
  });
});
