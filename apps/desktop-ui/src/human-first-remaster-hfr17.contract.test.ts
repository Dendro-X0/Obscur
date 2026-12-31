import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR17,
  HUMAN_FIRST_HFR17_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR17_NAMED_ASK,
  HUMAN_FIRST_HFR17_OWNER,
  HUMAN_FIRST_HFR17_PASS_INVENT,
  HUMAN_FIRST_HFR17_PROOF_GATE,
  HUMAN_FIRST_HFR17_SCOPES,
  HUMAN_FIRST_HFR17_STAMP,
  trustEdgeStatePill,
} from "./human-first-remaster-hfr17";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR17 · Trust rows · ≠ MainShell dump", () => {
  it("pins design · frontend · Pass invent false · MainShell dump false", () => {
    const design = "specs/backend/human-first-remaster-hfr17-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr17.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("Trust rows");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr17");
    expect(readText(spec)).toContain("TrustContactRow");
    expect(HUMAN_FIRST_HFR17).toBe(true);
    expect(HUMAN_FIRST_HFR17_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR17_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR17_NAMED_ASK).toBe("human-first-remaster HFR17");
    expect(HUMAN_FIRST_HFR17_PROOF_GATE).toBe("verify:human-first-remaster-hfr17");
    expect(HUMAN_FIRST_HFR17_OWNER).toContain("TrustContactRow");
    expect(HUMAN_FIRST_HFR17_STAMP).toBe("hfr17");
    expect(HUMAN_FIRST_HFR17_SCOPES.map((row) => row.id)).toEqual([
      "people",
      "invitations",
      "blocked",
    ]);
    expect(trustEdgeStatePill("trusted")).toBe("TRUSTED");
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr17");
  });

  it("wires contact rows · scope nav · add dialog · no PWA dump", () => {
    const row = readText("apps/desktop-ui/src/trust/TrustContactRow.tsx");
    expect(row).toContain("TrustContactRowSurface");
    expect(row).not.toMatch(/from ["']@\/app\/features/);
    expect(row).not.toMatch(/import\s+.*MainShell/);
    const surface = readText("apps/desktop-ui/src/donor/TrustContactRowSurface.tsx");
    expect(surface).toContain("trust-contact-row");
    expect(surface).toContain("trust-contact-state-pill");
    expect(surface).not.toMatch(/\bMainShell\b/);

    const dialog = readText("apps/desktop-ui/src/trust/TrustAddPeerDialog.tsx");
    expect(dialog).toContain("trust-add-peer-dialog");
    expect(dialog).toContain("trust-peer-pubkey");
    expect(dialog).toContain("trust-send-invite");

    const nav = readText("apps/desktop-ui/src/trust/TrustScopeNav.tsx");
    expect(nav).toContain("trust-scope-nav");
    expect(nav).toContain("`trust-scope-${scope.id}`");

    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain("TrustContactRow");
    expect(door).toContain("TrustAddPeerDialog");
    expect(door).toContain("TrustDirectoryChromeSurface");
    expect(door).toContain("trust-add-peer-open");
    expect(door).not.toContain('className="auth-form" onSubmit={(event) => void onAddTrusted');

    const chrome = readText("apps/desktop-ui/src/donor/TrustDirectoryChromeSurface.tsx");
    expect(chrome).toContain("trust-scope-nav");
    expect(chrome).toContain("`trust-scope-${scope.id}`");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR17");
    expect(css).toContain("trust-contact-row");
    expect(css).toContain("trust-add-peer-dialog");
  });
});
