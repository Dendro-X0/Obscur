import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  VODOZEMAC_WASM_BROWSER_URL_OWNED,
  VODOZEMAC_WASM_DUAL_LOGIN_CLAIMABLE,
  VODOZEMAC_WASM_GA,
  VODOZEMAC_WASM_MXC_PASS_CLAIMABLE,
  VODOZEMAC_WASM_OLM_CLAIMABLE,
  VODOZEMAC_WASM_OLM_PASS_CLAIMABLE,
  VODOZEMAC_WASM_SFU_CLAIMABLE,
  VODOZEMAC_WASM_TIP,
  VODOZEMAC_WASM_TIP_NAMED_ASK,
  VODOZEMAC_WASM_TIP_OWNER,
  VODOZEMAC_WASM_TIP_PROOF_GATE,
  VODOZEMAC_WASM_TOR_CLAIMABLE,
} from "./vodozemac-wasm-tip";
import { MATRIX_PROMOTE_OLM_CLAIMABLE } from "./matrix-promote-tip-stranger-primary";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("vodozemac wasm tip", () => {
  it("pins design · browser URL ownership · olmClaimable false", () => {
    const design = readText("specs/backend/vodozemac-wasm-tip-design-2026-12.md");
    const investigation = readText(
      "specs/backend/vodozemac-wasm-tip-investigation-2026-12.md",
    );
    const frontend = readText("docs/frontend-spec-vodozemac-wasm-tip.md");
    expect(design).toContain("vodozemac wasm tip");
    expect(design).toContain("optimizeDeps.exclude");
    expect(design).toContain("olmClaimable=false");
    expect(investigation).toContain("text/html");
    expect(investigation).toContain(".vite/deps");
    expect(frontend).toContain("verify:vodozemac-wasm-tip");
    expect(VODOZEMAC_WASM_TIP).toBe(true);
    expect(VODOZEMAC_WASM_BROWSER_URL_OWNED).toBe(true);
    expect(VODOZEMAC_WASM_OLM_CLAIMABLE).toBe(false);
    expect(VODOZEMAC_WASM_OLM_PASS_CLAIMABLE).toBe(false);
    expect(MATRIX_PROMOTE_OLM_CLAIMABLE).toBe(false);
    expect(VODOZEMAC_WASM_MXC_PASS_CLAIMABLE).toBe(false);
    expect(VODOZEMAC_WASM_DUAL_LOGIN_CLAIMABLE).toBe(false);
    expect(VODOZEMAC_WASM_TOR_CLAIMABLE).toBe(false);
    expect(VODOZEMAC_WASM_SFU_CLAIMABLE).toBe(false);
    expect(VODOZEMAC_WASM_GA).toBe(false);
    expect(VODOZEMAC_WASM_TIP_NAMED_ASK).toBe("vodozemac wasm tip");
    expect(VODOZEMAC_WASM_TIP_PROOF_GATE).toBe("verify:vodozemac-wasm-tip");
    expect(VODOZEMAC_WASM_TIP_OWNER).toContain("vodozemac-engine.ts");
  });

  it("pins vite alias + engine ?url init · door honesty · no MainShell", () => {
    const vite = readText("apps/desktop-ui/vite.config.ts");
    expect(vite).toContain('exclude: ["@kinsh/vodozemac-wasm"]');
    expect(vite).toContain("assetsInclude");
    expect(vite).toContain("obscur-vodozemac-wasm-url");
    expect(vite).toContain("@obscur/vodozemac-wasm-bg?url");
    expect(vite).toContain("kinsh_vodozemac_wasm_bg.wasm");

    const engine = readText("apps/desktop-ui/src/matrix/crypto/vodozemac-engine.ts");
    expect(engine).toContain("@obscur/vodozemac-wasm-bg?url");
    expect(engine).toContain("loadBrowserVodozemacWasmUrl");
    expect(engine).toContain("≠ Olm Pass");
    expect(engine).not.toMatch(/from ["']@\/app\/features/);

    const publish = readText("apps/desktop-ui/src/matrix/matrix-keys-session-publish.ts");
    expect(publish).toContain("authenticated session");
    expect(publish).toContain("createVodozemacMatrixCryptoPorts");
    expect(publish).not.toContain("mp3k-keys-");

    const door = readText("apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx");
    expect(door).toContain("vodozemac wasm tip");
    expect(door).toContain("≠ Olm Pass");

    const uiPkg = readText("apps/desktop-ui/package.json");
    const rootPkg = readText("package.json");
    expect(uiPkg).toContain("verify:vodozemac-wasm-tip");
    expect(rootPkg).toContain("verify:vodozemac-wasm-tip");

    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-03-vodozemac-wasm-tip.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
  });
});
