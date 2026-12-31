import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R45 remaster Groups create/upsert", () => {
  it("pins parity+beyond charter · multiparty Pass not claimed", () => {
    const charter = readText("specs/backend/parity-beyond-remaster-band-charter-2026-11.md");
    const design = readText("specs/backend/r45-remaster-groups-create-upsert-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r45-remaster-groups-create-upsert.md");
    expect(charter).toContain("Parity + beyond");
    expect(charter).toContain("mediocre Nostr");
    expect(design).toContain("createJoined");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/multiparty Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-create-submit");
  });

  it("wires create without PWA community dump", () => {
    const ports = readText("apps/desktop-ui/src/groups/ports.ts");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const lab = readText("apps/desktop-ui/src/groups/lab-joined-groups-ports.ts");
    const native = readText("apps/desktop-ui/src/groups/native-joined-groups-ports.ts");
    expect(ports).toContain("createJoined");
    expect(door).toContain("groups-create-submit");
    expect(door).toContain("multiparty sync Pass not claimed");
    expect(door).toContain("≠ mediocre Nostr groups");
    expect(door).not.toContain("@/app/features");
    expect(lab).toContain("private_trust");
    expect(native).toContain("buildWorkspaceUpsertGroupRequest");
    expect(native).not.toContain("@/app/features");
  });
});
