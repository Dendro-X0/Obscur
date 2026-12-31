import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("G4c-wire lab attachment honesty", () => {
  it("pins design · live wire Pass not claimed", () => {
    const design = readText("specs/backend/g4c-wire-lab-attachment-self-send-design-2026-11.md");
    expect(design).toContain("sendQuarantineAttachment");
    expect(design).toContain("attachment_wire_unready");
    expect(design).toContain("Landed");
    expect(design).not.toMatch(/live wire self-send\s*\*\*Pass\*\*/);
  });

  it("wires panel Send to chat · matrix refuse kept · no features import", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const lab = readText("apps/desktop-ui/src/private-trust/lab-private-trust-ports.ts");
    const native = readText("apps/desktop-ui/src/private-trust/native-private-trust-ports.ts");
    expect(panel).toContain('data-testid="quarantine-send-chat"');
    expect(home).toContain("onSendQuarantineToChat");
    expect(home).toContain("sendQuarantineAttachment");
    expect(lab).toContain("sendQuarantineAttachment");
    expect(native).toContain("attachment_wire_unready");
    expect(native).toContain("encodeAttachmentWireV1");
    expect(lab).not.toMatch(/from\s+["']@\/app\/features/);
    expect(native).not.toMatch(/from\s+["']@\/app\/features/);
  });
});
