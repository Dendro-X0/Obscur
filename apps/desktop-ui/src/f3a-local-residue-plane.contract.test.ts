import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  F3A_DM_COMPOSER_DRAFTS_KERNEL_OWNED,
  F3A_GROUP_COMPOSER_DRAFTS_KERNEL_OWNED,
  F3A_IPC_NOTE_MARKER,
  F3A_LOCAL_MESSAGE_EDITS_KERNEL_OWNED,
  F3A_LOCAL_RESIDUE_MOD_PATH,
  F3A_LOCAL_RESIDUE_PLANE_TIP,
  F3A_REMASTER_LOCAL_STORAGE_PIN_OK,
} from "./f3a-local-residue-plane";
import { COMPOSER_DRAFTS_STORAGE_PREFIX } from "./private-trust/composer-drafts";
import { LOCAL_MESSAGE_EDITS_STORAGE_PREFIX } from "./private-trust/local-message-edits";
import { GROUP_COMPOSER_DRAFTS_STORAGE_PREFIX } from "./groups/group-composer-drafts";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("F3a local residue policy plane", () => {
  it("pins design · Soft L3 invent not claimed · ≠ residual-zero", () => {
    const design = readText(
      "specs/backend/f3a-local-residue-policy-plane-design-2026-12.md",
    );
    const spec = readText("docs/frontend-spec-f3a-local-residue-policy-plane.md");
    expect(design).toContain("libobscur::local_residue");
    expect(design).toContain("DM composer drafts");
    expect(design).toContain("Groups composer drafts");
    expect(design).toContain("Local message edits");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/residual-zero\s*\*\*true\*\*/);
    expect(spec).toContain("libobscur::local_residue");
    expect(F3A_LOCAL_RESIDUE_PLANE_TIP).toBe(true);
    expect(F3A_DM_COMPOSER_DRAFTS_KERNEL_OWNED).toBe(true);
    expect(F3A_GROUP_COMPOSER_DRAFTS_KERNEL_OWNED).toBe(true);
    expect(F3A_LOCAL_MESSAGE_EDITS_KERNEL_OWNED).toBe(true);
    expect(F3A_REMASTER_LOCAL_STORAGE_PIN_OK).toBe(true);
  });

  it("wires rust module · ipc note · remaster pins without MainShell", () => {
    expect(existsSync(join(REPO_ROOT, F3A_LOCAL_RESIDUE_MOD_PATH))).toBe(true);
    const rust = readText(F3A_LOCAL_RESIDUE_MOD_PATH);
    const ipc = readText("packages/libobscur/src/ipc/mod.rs");
    const lib = readText("packages/libobscur/src/lib.rs");
    const dm = readText("apps/desktop-ui/src/private-trust/composer-drafts.ts");
    const groups = readText("apps/desktop-ui/src/groups/group-composer-drafts.ts");
    const edits = readText("apps/desktop-ui/src/private-trust/local-message-edits.ts");
    expect(lib).toContain("pub mod local_residue");
    expect(rust).toContain("DM_COMPOSER_DRAFTS_STORAGE_PREFIX");
    expect(rust).toContain("GROUP_COMPOSER_DRAFTS_STORAGE_PREFIX");
    expect(rust).toContain("LOCAL_MESSAGE_EDITS_STORAGE_PREFIX");
    expect(ipc).toContain(F3A_IPC_NOTE_MARKER);
    expect(ipc).toContain("F3a");
    expect(dm).toContain("libobscur::local_residue");
    expect(groups).toContain("libobscur::local_residue");
    expect(edits).toContain("libobscur::local_residue");
    expect(COMPOSER_DRAFTS_STORAGE_PREFIX).toBe("obscur.vite.composer-drafts.v1");
    expect(GROUP_COMPOSER_DRAFTS_STORAGE_PREFIX).toBe("obscur.vite.group-composer-drafts.v1");
    expect(LOCAL_MESSAGE_EDITS_STORAGE_PREFIX).toBe("obscur.vite.local-message-edits.v1");
    expect(dm).not.toContain("@/app/features");
  });
});
