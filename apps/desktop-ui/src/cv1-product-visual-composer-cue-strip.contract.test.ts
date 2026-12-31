import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("CV1 ComposerView cue strip", () => {
  it("design + frontend spec lock strip · no MainShell", () => {
    const design = readText(
      "specs/backend/cv1-product-visual-composer-cue-strip-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-cv1-product-visual-composer-cue-strip.md");
    expect(design).toContain("ComposerView");
    expect(design).toContain("ProductStatusStrip");
    expect(design).toContain("verify:cv1-visual");
    expect(design).toContain("_cue_retired_cv1");
    expect(spec).toContain("composer-draft-copy");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("ComposerView keeps functional surfaces · drops CueView / Copy theater", () => {
    const composer = readText(
      "apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx",
    );
    expect(composer).toContain("data-obscur-visual=");
    expect(composer).toContain("GA1B_STAMP");
    expect(composer).toContain("`cv1 ");
    expect(composer).toContain("ProductStatusStrip");
    expect(composer).toContain("ComposerReplyBarSurface");
    expect(composer).toContain("ComposerPendingAttachmentsSurface");
    expect(composer).toContain("ComposerOfflineEmojiPicker");
    expect(composer).toContain("ComposerVoiceNoteSurface");
    expect(composer).toContain("ComposerTransportStatusSurface");
    expect(composer).toContain("composer-send");
    expect(composer).toContain("composer-attach");
    expect(composer).toContain("composer-emoji-toggle");
    expect(composer).toContain("composer-input-bar");
    expect(composer).toContain("composer-draft-copy");
    expect(composer).toContain("onVoiceNoteCapture");
    expect(composer).not.toMatch(/\b\w*CueView\b/);
    expect(composer).not.toContain("composer-send-copy");
    expect(composer).not.toContain("composer-attach-copy");
    expect(composer).not.toContain("composer-copy\"");
    expect(composer).not.toContain("Copy-copy");
    expect(composer).not.toMatch(/from ["']@\/app\/features/);
  });

  it("retired presence pins quarantined", () => {
    const readme = readText("apps/desktop-ui/src/_cue_retired_cv1/README.md");
    const vitest = readText("apps/desktop-ui/vitest.config.ts");
    expect(readme).toContain("CV1");
    expect(vitest).toContain("_cue_retired_cv1");
  });

  it("evidence records shrink below PTH1 877KB baseline", () => {
    const path = "docs/handoffs/cv1-chunk-baseline-latest.json";
    expect(existsSync(join(REPO_ROOT, path))).toBe(true);
    const evidence = JSON.parse(readText(path)) as {
      after?: { privateTrustHomeJsKb?: number };
      before?: { privateTrustHomeJsKb?: number };
    };
    expect(evidence.before?.privateTrustHomeJsKb ?? 0).toBeGreaterThan(800);
    expect(evidence.after?.privateTrustHomeJsKb ?? 9999).toBeLessThan(
      evidence.before?.privateTrustHomeJsKb ?? 0,
    );
    expect(evidence.after?.privateTrustHomeJsKb ?? 9999).toBeLessThan(900);
  });
});
