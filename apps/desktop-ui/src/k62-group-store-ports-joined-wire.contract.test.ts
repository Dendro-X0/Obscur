/**
 * K62 / #2125 — L-BATCH: GroupStorePorts + native JoinedGroups via GroupStore.
 * Soft L3 invent not claimed · multiparty sync Pass not claimed · Tor Verified not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K62 GroupStorePorts + JoinedGroups wire", () => {
  it("pins design · L-BATCH · GroupStore · native JoinedGroups via groupStore", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("3–5");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k62-group-store-ports-joined-wire-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K62");
    expect(design).toContain("GroupStorePorts");
    expect(design).toContain("WORKSPACE_ENGINE_METHODS");
    expect(design).not.toMatch(/multiparty sync Pass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const ports = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/groups/group-store-ports.ts"),
      "utf8",
    );
    expect(ports).toContain("GroupStorePorts");
    expect(ports).toContain("listGroups");
    expect(ports).toContain("upsertGroup");
    expect(ports).toContain("listGroupMessages");
    expect(ports).toContain("insertGroupMessage");
    expect(ports).toContain("insertGroupTombstone");

    const nativeGroup = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/groups/native-group-store-ports.ts"),
      "utf8",
    );
    expect(nativeGroup).toContain("buildWorkspaceListGroupsRequest");
    expect(nativeGroup).toContain("buildWorkspaceUpsertGroupRequest");
    expect(nativeGroup).toContain("buildWorkspaceListGroupMessagesRequest");
    expect(nativeGroup).toContain("buildWorkspaceInsertGroupMessageRequest");
    expect(nativeGroup).toContain("buildWorkspaceInsertGroupTombstoneRequest");
    expect(nativeGroup).not.toContain("@/app/features");

    const nativeJoined = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/groups/native-joined-groups-ports.ts"),
      "utf8",
    );
    expect(nativeJoined).toContain("createNativeGroupStorePorts");
    expect(nativeJoined).toContain("groupStore.listGroups");
    expect(nativeJoined).toContain("groupStore.upsertGroup");
    expect(nativeJoined).toContain("groupStore.listGroupMessages");
    expect(nativeJoined).toContain("groupStore.insertGroupMessage");
    expect(nativeJoined).toContain("groupStore.insertGroupTombstone");
    expect(nativeJoined).not.toContain("buildWorkspaceListGroupsRequest");
    expect(nativeJoined).not.toContain("buildWorkspaceUpsertGroupRequest");
    expect(nativeJoined).not.toContain("@/app/features");
  });
});
