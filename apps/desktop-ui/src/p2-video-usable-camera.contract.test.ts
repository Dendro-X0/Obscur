import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("P2 video usable camera L2 contract", () => {
  it("pins design · soak · verify · lab canvas ≠ Pass", () => {
    const design = readText("specs/backend/p2-video-usable-camera-l2-design-2026-11.md");
    const pkg = readText("apps/desktop-ui/package.json");
    const soak = readText("apps/desktop-ui/src/voice/camera-usable-soak.ts");

    expect(design).toContain("videoUsableClaimable");
    expect(design).toContain("verify:p2");
    expect(design).toContain("lab canvas ≠ Pass");

    expect(pkg).toContain("\"verify:p2\"");

    expect(soak).toContain("runCameraUsableSoak");
    expect(soak).toContain("labCanvasNotUsed");
    expect(soak).toContain("videoUsableClaimable");
    expect(soak).not.toMatch(/from\s+["']@\/app\/features/);
  });
});
