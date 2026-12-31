import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR11,
  HUMAN_FIRST_HFR11_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR11_NAMED_ASK,
  HUMAN_FIRST_HFR11_OWNER,
  HUMAN_FIRST_HFR11_PASS_INVENT,
  HUMAN_FIRST_HFR11_PROOF_GATE,
  HUMAN_FIRST_HFR11_STAMP,
} from "./human-first-remaster-hfr11";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR11 · messenger stranger lab demote · ≠ MainShell dump", () => {
  it("pins design · frontend · Pass invent false · MainShell dump false", () => {
    const design = "specs/backend/human-first-remaster-hfr11-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr11.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("HFR11");
    expect(readText(design)).toContain("ProductStatusStrip");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr11");
    expect(readText(spec)).toContain("Quiet");
    expect(HUMAN_FIRST_HFR11).toBe(true);
    expect(HUMAN_FIRST_HFR11_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR11_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR11_NAMED_ASK).toBe("human-first-remaster HFR11");
    expect(HUMAN_FIRST_HFR11_PROOF_GATE).toBe("verify:human-first-remaster-hfr11");
    expect(HUMAN_FIRST_HFR11_OWNER).toContain("PrivateTrustHome");
    expect(HUMAN_FIRST_HFR11_STAMP).toBe("hfr11");
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr11");
  });

  it("wires stranger demotions · soak tags · no MainShell", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("HUMAN_FIRST_HFR11_STAMP");
    expect(home).toContain("data-hfr11=");
    expect(home).toContain('props.demoFace === true ? null : "no-conversations"');
    expect(home).toContain("props.demoFace !== true || Boolean(activeConversationId)");
    expect(home).toMatch(
      /starred-only-thread[\s\S]*relative-timestamps[\s\S]*compact-density/,
    );
    expect(home).toContain("props.demoFace !== true ? (");
    expect(home).not.toMatch(/from ["']@\/app\/features/);

    const filesEmpty = readText("apps/desktop-ui/src/storage/FilesEmptyState.tsx");
    expect(filesEmpty).toMatch(
      /files-empty-honesty[\s\S]*data-lab-soak-panel="true"/,
    );

    const quarantine = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(quarantine).toContain("HFR11");
    expect(quarantine).toContain('variant === "thread"');
    expect(quarantine).toMatch(
      /quarantine-honesty[\s\S]*data-lab-soak-panel="true"/,
    );

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR11");
    expect(css).toContain('data-testid="starred-only-thread"');
    expect(css).toContain('data-testid="compact-density"');
  });

  it("checkpoint · verify wired · checklist", () => {
    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-03-human-first-remaster-hfr11.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).toContain("Pass invent false");
    expect(ck).toContain("MainShell");

    expect(readText("package.json")).toContain("\"verify:human-first-remaster-hfr11\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "human-first-remaster-hfr11.contract.test.ts",
    );
    expect(
      readText("docs/assets/demo/human-first-remaster-2026-12/presenter-checklist.md"),
    ).toContain("HFR11");
  });
});
