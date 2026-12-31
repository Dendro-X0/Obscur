import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("PT3 lab H-dc invite soak contract", () => {
  it("documents soak checklist without Soft L3 Pass claims", () => {
    const checklist = readText("specs/backend/pt3-lab-hdc-trust-invite-soak-2026-11.md");
    expect(checklist).toContain("pt3-lab-hdc-trust-invite-soak.mjs");
    expect(checklist).toContain("Soft L3 Fixed");
    expect(checklist).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(checklist).toContain("dual-profile");
  });

  it("ships headless soak script with non-claims", () => {
    const soak = readText("scripts/pt3-lab-hdc-trust-invite-soak.mjs");
    expect(soak).toContain("≠ Soft L3 Fixed");
    expect(soak).toContain("pt3-dual-profile-invite.soak.test.ts");
    expect(soak).toContain("private-trust-invite.test.ts");
    expect(soak).toContain("pt3-lab-hdc-trust-invite-soak-latest.md");
  });
});
