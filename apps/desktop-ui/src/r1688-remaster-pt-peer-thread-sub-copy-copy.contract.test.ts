import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1688 remaster Pt peer thread sub copy copy", () => {
  it("pins design · invent Pass not claimed · Matrix/Tor live deferred", () => {
    const design = readText("specs/backend/r1688-remaster-pt-peer-thread-sub-copy-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1688-remaster-pt-peer-thread-sub-copy-copy.md");
    expect(design).toContain("peer-thread-sub-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("peer-thread-sub-copy-copy");
  });

  it("wires peer-thread-sub-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(door).toContain("peer-thread-sub-copy-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
