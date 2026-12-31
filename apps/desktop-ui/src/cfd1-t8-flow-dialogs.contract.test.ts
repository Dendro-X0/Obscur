/**
 * T8 — flow dialogs already product-shaped (create group · add peer · invite · share).
 * Soft L3 invent not claimed · Pass invent false · MainShell dump false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("T8 flow dialogs (product paths)", () => {
  it("keeps create/add/invite/share as dialogs · ≠ inline form-only · no MainShell dump", () => {
    const create = "apps/desktop-ui/src/groups/GroupsCreateRoomDialog.tsx";
    const add = "apps/desktop-ui/src/trust/TrustAddPeerDialog.tsx";
    const invite = "apps/desktop-ui/src/trust/InvitationComposerDialog.tsx";
    const share = "apps/desktop-ui/src/trust/ShareContactDialog.tsx";
    for (const path of [create, add, invite, share]) {
      expect(existsSync(join(REPO_ROOT, path))).toBe(true);
      const text = readText(path);
      expect(text).toMatch(/Dialog|dialog|role=\"dialog\"|data-testid=.*dialog/i);
      expect(text).toContain("Soft L3");
      expect(text).not.toMatch(/from ["']@\/app\/features/);
    }

    const groups = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(groups).toContain("GroupsCreateRoomDialog");
    const trust = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(trust).toContain("TrustAddPeerDialog");
  });
});
