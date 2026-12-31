import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("Strategic product gap map", () => {
  it("pins multi-month bands without Soft L3 Pass invent", () => {
    const map = readText("specs/backend/strategic-product-gap-map-2026-11.md");
    expect(map).toContain("ambition reset");
    expect(map).toContain("Band M1");
    expect(map).toContain("Band M3");
    expect(map).toContain("explicit reopen ask");
    expect(map).toContain("L1 / headless soak Pass");
    expect(map).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(map).not.toMatch(/Continuity Pass\s*\*\*claimed\*\*/);
    expect(map).toContain("fully featured");
  });
});
