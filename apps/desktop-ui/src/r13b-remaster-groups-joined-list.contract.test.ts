import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R13b remaster Groups joined list (read-only)", () => {
  it("pins design · Soft L3 Fixed not claimed · no Soft L3 invent", () => {
    const design = readText(
      "specs/backend/r13b-remaster-groups-joined-list-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r13b-remaster-groups-joined-list.md");
    expect(design).toContain("listJoined");
    expect(design).toContain("Soft L3 Fixed");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-joined-readonly");
    expect(spec).toContain("groups-joined-list");
  });

  it("wires prefer-native ports without PWA dump or Nostr community invent", () => {
    const ports = readText("apps/desktop-ui/src/groups/ports.ts");
    const native = readText("apps/desktop-ui/src/groups/native-joined-groups-ports.ts");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const app = readText("apps/desktop-ui/src/App.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(ports).toContain("listJoined");
    // R45 adds createJoined (local private-trust upsert) — still refuse PWA/Nostr join invent APIs.
    expect(ports).not.toMatch(/\bjoinGroup\b|\bleaveGroup\b/);
    expect(native).toContain("buildWorkspaceListGroupsRequest");
    expect(door).toContain("joinedGroupsPorts");
    expect(door).toContain("groups-joined-readonly");
    expect(door).toContain("Soft L3 Fixed not claimed");
    expect(door).not.toContain("@/app/features");
    expect(app).toContain("resolveDesktopUiJoinedGroupsPorts");
    expect(app).toContain("joinedGroupsPorts={resolvedJoinedGroups.ports}");
    expect(home).toContain("joinedGroupsPorts");
    expect(home).not.toContain("@/app/features");
  });
});
