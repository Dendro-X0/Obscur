import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  PP1_CONTINUITY_PASS_INVENT,
  PP1_DURABLE_IDENTITY,
  PP1_GA_CLAIMABLE_INVENT,
  PP1_NAMED_ASK,
  PP1_OWNER,
  PP1_PASS_INVENT,
  PP1_PROOF_GATE,
  PP1_SOFT_L3_INVENT,
  PP1_STAMP,
} from "./auth/durable-identity-appdata";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("PP1 · remaster durable identity · invent false", () => {
  it("pins design · tip · invent false", () => {
    const design = "specs/backend/pp1-durable-identity-design-2026-12.md";
    const spec = "docs/frontend-spec-pp1-durable-identity.md";
    const tip = "docs/handoffs/session-checkpoint-2026-12-13-pp1-durable-identity.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("PP1");
    expect(readText(design)).toContain("identity.record.json");
    expect(readText(spec)).toContain("verify:pp1-durable-identity");
    expect(PP1_DURABLE_IDENTITY).toBe(true);
    expect(PP1_PASS_INVENT).toBe(false);
    expect(PP1_CONTINUITY_PASS_INVENT).toBe(false);
    expect(PP1_SOFT_L3_INVENT).toBe(false);
    expect(PP1_GA_CLAIMABLE_INVENT).toBe(false);
    expect(PP1_NAMED_ASK).toBe("PP1");
    expect(PP1_PROOF_GATE).toBe("verify:pp1-durable-identity");
    expect(PP1_OWNER).toContain("durable-identity-appdata");
    expect(PP1_STAMP).toBe("pp1");
  });

  it("wires create · hydrate · AuthDoor · package script", () => {
    const unlock = readText("apps/desktop-ui/src/auth/vite-passphrase-device-unlock.ts");
    expect(unlock).toContain("mirrorViteIdentityRecordDurable");
    expect(unlock).toContain("hydrateViteIdentityRecordFromDurable");
    expect(unlock).toContain("isDesktopUiTauriShell()");
    expect(unlock).toContain("Durable identity write failed");

    const auth = readText("apps/desktop-ui/src/auth/AuthDoor.tsx");
    expect(auth).toContain("hydrateViteIdentityRecordFromDurable");
    expect(auth).toContain("auth-door-durable-hydrate");
    expect(auth).toContain("PP1_STAMP");
    expect(auth).not.toMatch(/from ["']@\/app\/features/);

    const durable = readText("apps/desktop-ui/src/auth/durable-identity-appdata.ts");
    expect(durable).toContain("profiles/");
    expect(durable).toContain("identity.record.json");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:pp1-durable-identity");
  });
});
