import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("RF2 residual faces · Private home + Continuity stranger", () => {
  it("design locks kit polish · no MessageBubble cue-mine · no invent Pass", () => {
    const design = readText(
      "specs/backend/rf2-product-visual-residual-faces-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-rf2-product-visual-residual-faces.md");
    expect(design).toContain("PrivateHomeSessionDoor");
    expect(design).toContain("ContinuityEmptyState");
    expect(design).toContain("verify:rf2-visual");
    expect(design).toContain("MessageBubble");
    expect(design).toContain("≠ invent");
    expect(spec).toContain("home-session-save");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("Private home uses ui-kit · rf2 stamp · keeps functional copy", () => {
    const door = readText(
      "apps/desktop-ui/src/private-trust/PrivateHomeSessionDoor.tsx",
    );
    expect(door).toContain('data-obscur-visual="rf2"');
    expect(door).toContain('@dweb/ui-kit/button');
    expect(door).toContain('@dweb/ui-kit/input');
    expect(door).toContain("home-session-save");
    expect(door).toContain("home-session-base-url-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("auth-button");
    expect(door).not.toContain("Copy-copy");
    expect(door).not.toMatch(/from ["']@\/app\/features/);
  });

  it("Continuity empty + header stamp hfr3 (RF2 supersede) · honesty retained", () => {
    const empty = readText(
      "apps/desktop-ui/src/continuity/ContinuityEmptyState.tsx",
    );
    const header = readText(
      "apps/desktop-ui/src/continuity/ContinuityProductHeader.tsx",
    );
    expect(empty).toContain('data-obscur-visual="hfr3"');
    expect(empty).toContain("continuity-empty-honesty");
    expect(empty).toContain("Continuity Pass not claimed");
    expect(header).toContain('data-obscur-visual="hfr3"');
    expect(header).toContain("continuity-product-header-honesty");
    expect(header).toContain("Continuity Pass not claimed");
  });

  it("SoftL3 contact FP1 · Continuity readiness HFR1 · SoftL3Fixed rp1", () => {
    const contact = readText(
      "apps/desktop-ui/src/trust/SoftL3ContactReadinessPanel.tsx",
    );
    const continuity = readText(
      "apps/desktop-ui/src/continuity/ContinuityPassReadinessPanel.tsx",
    );
    const fixed = readText(
      "apps/desktop-ui/src/trust/SoftL3FixedReadinessPanel.tsx",
    );
    expect(contact).toContain('data-obscur-visual="fp1"');
    expect(continuity).toContain('data-obscur-visual="hfr1"');
    expect(fixed).toMatch(
      /data-obscur-visual=\{SL3F_VISUAL_STAMP\}|data-obscur-visual="(rp1|sl3f)"/,
    );
  });
});
