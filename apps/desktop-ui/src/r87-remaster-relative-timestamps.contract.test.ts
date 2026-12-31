import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R87 remaster relative timestamps toggle", () => {
  it("pins design · Soft L3 / Continuity invent not claimed", () => {
    const design = readText(
      "specs/backend/r87-remaster-relative-timestamps-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r87-remaster-relative-timestamps.md");
    expect(design).toContain("formatMessageTimestamp");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-relative-time");
    expect(spec).toContain("groups-relative-time");
  });

  it("wires relative timestamps without MainShell dump", () => {
    const helper = readText(
      "apps/desktop-ui/src/private-trust/chrome/format-message-timestamp.ts",
    );
    const bubble = readText(
      "apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx",
    );
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const threadActions = readText("apps/desktop-ui/src/private-trust/chrome/ChatsThreadHeaderActions.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(helper).toContain("formatMessageTimestamp");
    expect(helper).toContain("≠ Soft L3 invent");
    expect(bubble).toContain("timestampMode");
    expect(home + threadActions).toContain("chats-relative-time");
    expect(door).toContain("groups-relative-time");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
