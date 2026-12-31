import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("G4c-wire live T3 attachment", () => {
  it("pins design · codec · native T3 send · no features dump", () => {
    const design = readText("specs/backend/g4c-wire-live-t3-attachment-design-2026-11.md");
    const codec = readText("apps/desktop-ui/src/private-trust/attachment-wire-v1.ts");
    const native = readText("apps/desktop-ui/src/private-trust/native-private-trust-ports.ts");

    expect(design).toContain("obscur-att-v1");
    expect(design).toContain("verify:g4c-wire-live");
    expect(design).toContain("L-POINTER-ONLY");
    expect(design).not.toMatch(/peer blob.*\*\*Pass\*\*/i);

    expect(codec).toContain("ATTACHMENT_WIRE_V1_PREFIX");
    expect(codec).toContain("obscur-att-v1:");
    expect(codec).not.toMatch(/from\s+["']@\/app\/features/);

    expect(native).toContain("encodeAttachmentWireV1");
    expect(native).toContain("decodeAttachmentWireV1");
    expect(native).toContain("sendPrivateTrustT3ViaHost");
    expect(native).not.toMatch(/from\s+["']@\/app\/features/);
  });
});
