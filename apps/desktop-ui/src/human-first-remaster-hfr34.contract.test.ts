import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR34,
  HUMAN_FIRST_HFR34_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR34_MULTIPARTY_SYNC_INVENT,
  HUMAN_FIRST_HFR34_NAMED_ASK,
  HUMAN_FIRST_HFR34_OWNER,
  HUMAN_FIRST_HFR34_PASS_INVENT,
  HUMAN_FIRST_HFR34_PROOF_GATE,
  HUMAN_FIRST_HFR34_STAMP,
  HUMAN_FIRST_HFR34_SURFACES,
} from "./human-first-remaster-hfr34";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR34 · directory shell fill · ≠ MainShell dump", () => {
  it("pins design · frontend · invent false · ladder", () => {
    const design = "specs/backend/human-first-remaster-hfr34-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr34.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("directory shell");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr34");
    expect(HUMAN_FIRST_HFR34).toBe(true);
    expect(HUMAN_FIRST_HFR34_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR34_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR34_MULTIPARTY_SYNC_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR34_NAMED_ASK).toBe("human-first-remaster HFR34");
    expect(HUMAN_FIRST_HFR34_PROOF_GATE).toBe("verify:human-first-remaster-hfr34");
    expect(HUMAN_FIRST_HFR34_OWNER).toContain("GroupsDoor");
    expect(HUMAN_FIRST_HFR34_STAMP).toBe("hfr34");
    expect([...HUMAN_FIRST_HFR34_SURFACES]).toEqual([
      "product-directory-shell",
      "product-directory-well",
      "trust-door--hfr34",
      "groups-door--hfr34",
    ]);
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr34");
  });

  it("wires Trust + Groups directory shell · lease soak · no PWA dump", () => {
    const trust = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(trust).toContain("trust-door--hfr34");
    expect(trust).toContain("TrustDirectoryChromeSurface");
    expect(trust).toContain("HUMAN_FIRST_HFR34_STAMP");
    expect(trust).not.toContain("@/app/features");

    const groups = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(groups).toContain("groups-door--hfr34");
    expect(groups).toContain("product-directory-shell");
    expect(groups).toContain("product-directory-well");
    expect(groups).toContain("groups-joined-error-lab");
    expect(groups).toContain("HUMAN_FIRST_HFR34_STAMP");
    expect(groups).not.toContain("@/app/features");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR34");
    expect(css).toContain("product-directory-shell");
    expect(css).toContain("product-directory-well");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:human-first-remaster-hfr34");
  });
});
