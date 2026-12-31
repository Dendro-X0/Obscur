import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R75 remaster starred messages local", () => {
  it("pins design · Soft L3 / Continuity / multiparty invent not claimed", () => {
    const design = readText(
      "specs/backend/r75-remaster-starred-messages-local-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r75-remaster-starred-messages-local.md");
    expect(design).toContain("setMessageStarred");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("message-star-toggle");
    expect(spec).toContain("groups-thread-star-toggle");
  });

  it("wires star controls without MainShell dump", () => {
    const helper = readText("apps/desktop-ui/src/private-trust/message-stars.ts");
    const bubble = readText("apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(helper).toContain("MESSAGE_STARS_STORAGE_PREFIX");
    expect(helper).toContain("≠ Soft L3 invent");
    expect(bubble).toContain("message-star-toggle");
    expect(bubble).toContain("data-starred");
    expect(home).toContain("setMessageStarred");
    expect(door).toContain("groups-thread-star-toggle");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
