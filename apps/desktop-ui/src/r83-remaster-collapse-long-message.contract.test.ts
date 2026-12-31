import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R83 remaster collapse long message bodies", () => {
  it("pins design · Soft L3 / Continuity invent not claimed", () => {
    const design = readText(
      "specs/backend/r83-remaster-collapse-long-message-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r83-remaster-collapse-long-message.md");
    expect(design).toContain("message-body-expand");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-thread-body-expand");
  });

  it("wires collapse without MainShell dump", () => {
    const helper = readText(
      "apps/desktop-ui/src/private-trust/chrome/long-message-body.ts",
    );
    const bubble = readText(
      "apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx",
    );
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(helper).toContain("collapseLongMessageBody");
    expect(helper).toContain("≠ Soft L3 invent");
    expect(bubble).toContain("message-body-expand");
    expect(door).toContain("groups-thread-body-expand");
    expect(bubble).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
