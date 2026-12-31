import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R47 remaster storage/file UX depth", () => {
  it("pins design · AV invent not claimed", () => {
    const design = readText(
      "specs/backend/r47-remaster-storage-file-ux-depth-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r47-remaster-storage-file-ux-depth.md");
    expect(design).toContain("discardItem");
    expect(design).toContain("Multi-file attach");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/AV product\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-discard");
    expect(spec).toContain("multiple");
  });

  it("wires multi-attach · discard · Files send-to-chat without PWA dump", () => {
    const ports = readText("apps/desktop-ui/src/quarantine/ports.ts");
    const lab = readText("apps/desktop-ui/src/quarantine/lab-quarantine-ports.ts");
    const native = readText("apps/desktop-ui/src/quarantine/native-quarantine-ports.ts");
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const door = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const fs = readText("apps/desktop-ui/src/quarantine/appdata-fs.ts");
    expect(ports).toContain("discardItem");
    expect(lab).toContain("discardItem");
    expect(native).toContain("discardItem");
    expect(fs).toContain("removeRelative");
    expect(panel).toContain("quarantine-discard");
    expect(panel).toContain("onConfirmDiscard");
    expect(door).toContain("multiple");
    expect(door).toContain("onSendToChat");
    expect(door).toContain("AV invent not claimed");
    expect(door).not.toContain("@/app/features");
    expect(home).toContain('multiple');
    expect(home).toContain("onSendToChat");
    expect(home).not.toContain("@/app/features");
  });
});
