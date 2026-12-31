import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R66 remaster copy message plaintext", () => {
  it("pins design · Soft L3 / Continuity / peer share invent not claimed", () => {
    const design = readText(
      "specs/backend/r66-remaster-copy-message-plaintext-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r66-remaster-copy-message-plaintext.md");
    expect(design).toContain("copyMessagePlaintext");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("message-copy-plaintext");
    expect(spec).toContain("groups-thread-copy-plaintext");
  });

  it("wires copy controls without MainShell dump", () => {
    const helper = readText("apps/desktop-ui/src/private-trust/copy-message-plaintext.ts");
    const bubble = readText("apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(helper).toContain("copyMessagePlaintext");
    expect(helper).toContain("≠ Soft L3 invent");
    expect(bubble).toContain("message-copy-plaintext");
    expect(bubble).toContain("onCopyPlaintext");
    expect(home).toContain("copyMessagePlaintext");
    expect(door).toContain("groups-thread-copy-plaintext");
    expect(door).toContain("copyMessagePlaintext");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
