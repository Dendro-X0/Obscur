import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

/**
 * R1 — remaster messenger shell · chats primary · Soft L3 Fixed not claimed.
 */
describe("R1 remaster product chrome", () => {
  it("pins R0 inventory and R1 design", () => {
    const charter = readText("specs/backend/product-acceleration-restore-charter-2026-11.md");
    const r0 = readText("specs/backend/r0-product-restore-inventory-2026-11.md");
    const r1 = readText("specs/backend/r1-remaster-product-chrome-design-2026-11.md");
    expect(charter).toContain("R1");
    expect(r0).toContain("Messenger shell layout");
    expect(r1).toContain("L-CHATS-PRIMARY");
    expect(r1).toContain("L-RAIL");
    expect(r1).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
  });

  it("home defaults to chats shell with product-doors rail", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const doors = readText("apps/desktop-ui/src/product/ProductDoors.tsx");
    expect(home).toContain("pt-shell");
    expect(home).toContain('data-testid="shell-nav-chats"');
    expect(home).toContain("variant=\"shell\"");
    expect(home).toContain("<ProductDoors");
    expect(home).not.toContain("@/app/features");
    expect(doors).toContain('data-testid="product-doors"');
    expect(doors).toContain('variant?: "stack" | "shell"');
    expect(doors).toContain("product-doors-rail");
  });

  it("frontend spec exists for R1 shell", () => {
    const spec = readText("docs/frontend-spec-r1-remaster-shell.md");
    expect(spec).toContain("Chats");
    expect(spec).toContain("product-doors");
  });
});
