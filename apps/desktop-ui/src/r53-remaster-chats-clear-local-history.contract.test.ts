import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R53 remaster chats clear local history", () => {
  it("pins design · Soft L3 / peer wipe not claimed", () => {
    const design = readText(
      "specs/backend/r53-remaster-chats-clear-local-history-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r53-remaster-chats-clear-local-history.md");
    expect(design).toContain("clearLocalHistory");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-clear-history-confirm");
  });

  it("wires clearLocalHistory without MainShell dump", () => {
    const ports = readText("apps/desktop-ui/src/private-trust/ports.ts");
    const lab = readText("apps/desktop-ui/src/private-trust/lab-private-trust-ports.ts");
    const native = readText("apps/desktop-ui/src/private-trust/native-private-trust-ports.ts");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const threadActions = readText("apps/desktop-ui/src/private-trust/chrome/ChatsThreadHeaderActions.tsx");
    expect(ports).toContain("clearLocalHistory");
    expect(lab).toContain("clearLocalHistory");
    expect(native).toContain("clearLocalHistory");
    expect(native).toContain("deleteMessages");
    expect(home + threadActions).toContain("chats-clear-history");
    expect(home).toContain("Soft L3 invent not claimed");
    expect(home).toContain("peer remote wipe not claimed");
    expect(home).not.toContain("@/app/features");
  });
});
