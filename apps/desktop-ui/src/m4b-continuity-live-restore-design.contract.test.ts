import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("M4b Continuity live-restore design · Pass (L3) retained", () => {
  it("design Pass · L3/L4 bars · refuse live delta · parent Continuity Pass tip", () => {
    const design = readText("specs/backend/m4b-continuity-live-restore-design-2026-11.md");
    const spec = readText("docs/frontend-spec-m4b-continuity-live-restore.md");
    const parent = readText("specs/backend/continuity-pass-tip-design-2026-11.md");
    expect(design).toMatch(/\*\*Pass\*\*/);
    expect(design).toMatch(/Landed \(L1/);
    expect(design).not.toContain("Active=false");
    expect(design).toContain("OBSCUR_CONTINUITY_LIVE_L3_NAMED_ASK=1");
    expect(design).toContain("OBSCUR_CONTINUITY_LIVE_L4_NAMED_ASK=1");
    expect(design).toContain("verify:m4b-continuity-live-restore-design");
    expect(design).toContain("verify:m4b-continuity-live-restore");
    expect(design).toContain("Tauri");
    expect(design).toContain("ContinuityLiveRestoreL3ReadinessPanel");
    expect(design).toMatch(/Out of M4b v1|live delta/);
    expect(design).toContain("≠ invent");
    expect(parent).toMatch(/\*\*Pass\*\*/);
    expect(spec).toContain("ContinuityDoor");
    expect(spec).toContain("Tauri");
    expect(spec).toContain("live_restore_l3");
    expect(spec).toMatch(/\*\*Pass\*\*/);
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("implement checkpoint Pass · verify wired · L3 claimable artifact", () => {
    const checkpoint = "docs/handoffs/session-checkpoint-2026-11-30-m4b-continuity-live-restore.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const text = readText(checkpoint);
    expect(text).toMatch(/\*\*Pass\*\*/);
    expect(text).toMatch(/Landed \(L1/);
    expect(text).toContain("continuityLiveL3Claimable");

    const artifact = readText("docs/handoffs/m4b-continuity-live-restore-l3-latest.json");
    expect(artifact).toContain("\"liveRestoreL3Pass\": true");
    expect(artifact).toContain("\"continuityLiveL3Claimable\": true");

    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:m4b-continuity-live-restore-design\"");
    expect(rootPkg).toContain("\"verify:m4b-continuity-live-restore\"");
    expect(uiPkg).toContain("m4b-continuity-live-restore-design.contract.test.ts");
  });

  it("gap-map M4b Pass · Continuity Pass tip Pass retained", () => {
    const gap = readText("specs/backend/strategic-product-gap-map-2026-11.md");
    expect(gap).toMatch(/M4b[\s\S]*\*\*Pass\*\*/);
    expect(gap).toMatch(/Landed \(L1\)/);
    const tip = readText("specs/backend/continuity-pass-tip-design-2026-11.md");
    expect(tip).toMatch(/\*\*Pass\*\*/);
  });
});
