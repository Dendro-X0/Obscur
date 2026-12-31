import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R57 remaster chats delete local message", () => {
  it("pins design · Soft L3 / peer remote delete not claimed", () => {
    const design = readText(
      "specs/backend/r57-remaster-chats-delete-local-message-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r57-remaster-chats-delete-local-message.md");
    expect(design).toContain("deleteLocalMessage");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("message-delete-local");
  });

  it("wires deleteLocalMessage without MainShell dump", () => {
    const ports = readText("apps/desktop-ui/src/private-trust/ports.ts");
    const lab = readText("apps/desktop-ui/src/private-trust/lab-private-trust-ports.ts");
    const native = readText("apps/desktop-ui/src/private-trust/native-private-trust-ports.ts");
    const bubble = readText("apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(ports).toContain("deleteLocalMessage");
    expect(lab).toContain("deleteLocalMessage");
    expect(native).toContain("deleteLocalMessage");
    expect(native).toContain("buildDmDeleteMessageRequest");
    expect(bubble).toContain("message-delete-local");
    expect(home).toContain("onDeleteLocalMessage");
    expect(home).toContain("Soft L3 invent not claimed");
    expect(home).toContain("peer remote delete");
    expect(home).not.toContain("@/app/features");
  });
});
