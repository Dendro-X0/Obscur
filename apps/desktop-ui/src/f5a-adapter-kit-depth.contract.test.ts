import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  F5A_ADAPTER_KIT_DEPTH_TIP,
  F5A_ENGINE_SKELETON_EXAMPLE,
  F5A_MAINSHELL_REFUSED,
  F5A_NPM_PUBLISH_PASS_CLAIMABLE,
  F5A_PORTS_CONSUME_EXAMPLE,
  F5A_PORTS_MAP_GROUPS,
  F5A_PORTS_MAP_QUARANTINE,
  F5A_SDK_PASS_CLAIMABLE,
} from "./f5a-adapter-kit-depth";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("F5a adapter kit depth", () => {
  it("pins design · sdkPassClaimable false · ≠ npm publish Pass", () => {
    const design = readText(
      "specs/backend/f5a-adapter-kit-depth-design-2026-12.md",
    );
    const spec = readText("docs/frontend-spec-f5a-adapter-kit-depth.md");
    expect(design).toContain("JoinedGroupsPorts");
    expect(design).toContain("QuarantinePorts");
    expect(design).toContain("obscur-adapter-ports-consume");
    expect(design).toContain("sdkPassClaimable=false");
    expect(design).not.toMatch(/sdkPassClaimable\s*=\s*true/);
    expect(design).toContain("npm publish");
    expect(spec).toContain("verify:f5a-adapter-kit-depth");
    expect(F5A_ADAPTER_KIT_DEPTH_TIP).toBe(true);
    expect(F5A_SDK_PASS_CLAIMABLE).toBe(false);
    expect(F5A_NPM_PUBLISH_PASS_CLAIMABLE).toBe(false);
    expect(F5A_MAINSHELL_REFUSED).toBe(true);
    expect(F5A_PORTS_MAP_GROUPS && F5A_PORTS_MAP_QUARANTINE).toBe(true);
  });

  it("wires ports-map · dual examples · verifies without MainShell", () => {
    const portsMap = readText("docs/program/adapter-kit/ports-map.md");
    const readme = readText("docs/program/adapter-kit/README.md");
    const consume = readText("docs/program/adapter-kit/consume-path.md");
    const exampleSrc = readText(
      `${F5A_PORTS_CONSUME_EXAMPLE}/src/ports-consume-check.ts`,
    );
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");

    expect(portsMap).toContain("JoinedGroupsPorts");
    expect(portsMap).toContain("QuarantinePorts");
    expect(portsMap).toContain("obscur-adapter-ports-consume");
    expect(readme).toContain("obscur-adapter-ports-consume");
    expect(consume).toContain("obscur-adapter-ports-consume");
    expect(existsSync(join(REPO_ROOT, F5A_ENGINE_SKELETON_EXAMPLE))).toBe(true);
    expect(existsSync(join(REPO_ROOT, F5A_PORTS_CONSUME_EXAMPLE))).toBe(true);
    expect(exampleSrc).toContain("@obscur/engine-contracts");
    expect(exampleSrc).toContain("sdkPassClaimable=false");
    expect(exampleSrc).not.toMatch(/from\s+["']@\/app\/features/);
    expect(exampleSrc).not.toMatch(/from\s+["'][^"']*apps\/desktop-ui/);
    expect(uiPkg).toContain("verify:f5a-adapter-kit-depth");
    expect(rootPkg).toContain("verify:f5a-adapter-kit-depth");
  });
});
