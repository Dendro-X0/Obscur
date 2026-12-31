import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  GA1B,
  GA1B_EDIT_SYNC_PASS,
  GA1B_GA_CLAIMABLE,
  GA1B_MAIN_SHELL_DUMP,
  GA1B_MEDIA_UPLOAD_PASS,
  GA1B_NAMED_ASK,
  GA1B_OWNER,
  GA1B_PASS_INVENT,
  GA1B_PROOF_GATE,
  GA1B_STAMP,
  GA1B_SURFACES,
} from "./ga1b-composer-edit-attach-cues";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("GA1b · composer edit/attach cues · invent soak · gaClaimable false", () => {
  it("pins design · frontend · invent false", () => {
    const design = "specs/backend/ga1-remaster-daily-depth-design-2026-12.md";
    const spec = "docs/frontend-spec-ga1b-composer-edit-attach-cues.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("GA1b");
    expect(readText(design)).toContain("edit sync");
    expect(readText(spec)).toContain("verify:ga1b");
    expect(readText(spec)).toContain("messenger.composer");
    expect(GA1B).toBe(true);
    expect(GA1B_PASS_INVENT).toBe(false);
    expect(GA1B_EDIT_SYNC_PASS).toBe(false);
    expect(GA1B_MEDIA_UPLOAD_PASS).toBe(false);
    expect(GA1B_MAIN_SHELL_DUMP).toBe(false);
    expect(GA1B_GA_CLAIMABLE).toBe(false);
    expect(GA1B_NAMED_ASK).toBe("GA1b composer edit attach cues");
    expect(GA1B_PROOF_GATE).toBe("verify:ga1b");
    expect(GA1B_OWNER).toContain("ComposerView");
    expect(GA1B_STAMP).toBe("ga1b");
    expect([...GA1B_SURFACES]).toEqual([
      "messenger.composer",
      "composer-editing-cue",
      "composer-pending-count",
    ]);
  });

  it("wires ComposerView i18n · invent soak · locale keys · no PWA dump", () => {
    const view = readText("apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx");
    expect(view).toContain("useRemasterI18n");
    expect(view).toContain("messenger.composer");
    expect(view).toContain("GA1B_STAMP");
    expect(view).toContain("messenger.composer.editing.label");
    expect(view).toContain("messenger.composer.pending.count");
    expect(view).toContain("messenger.composer.hint.pending");
    expect(view).toContain("messenger.composer.copyDraft.ok");
    // Staged files alone enable Send (messenger path · ≠ Files-only flush).
    expect(view).toContain("pendingCount > 0");
    expect(view).toMatch(/draft\.trim\(\)\.length > 0 \|\| pendingCount > 0/);
    expect(view).not.toContain("Editing local message");
    expect(view).not.toContain("Soft L3 invent not claimed");
    expect(view).not.toContain("cloud drafts invent not claimed");
    expect(view).not.toContain("@/app/features");

    const donor = readText(
      "apps/desktop-ui/src/donor/ComposerPendingAttachmentsSurface.tsx",
    );
    expect(donor).toContain("addMoreLabel");
    expect(donor).toContain("flushManyLabel");
    expect(donor).not.toContain("quarantine");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("sendQuarantineAttachment");
    expect(home).toContain("attachBytes");
    expect(home).toContain("hasStaged");

    const en = JSON.parse(readText("apps/desktop-ui/src/i18n/locales/en.json")) as {
      translation: Record<string, string>;
    };
    expect(en.translation["messenger.composer.editing.label"]).toBe(
      "Editing on this device",
    );
    expect(en.translation["messenger.composer.pending.count.one"]).toBe(
      "1 file staged",
    );
    expect(en.translation["messenger.composer.hint.pending"]).toContain("Send to chat");
    expect(en.translation["messenger.composer.pending.flush.one"]).toContain("Files only");
    expect(en.translation["messenger.composer.copyDraft.ok"]).toBe("Draft copied");

    for (const locale of ["cn", "es", "fr", "de"] as const) {
      const bundle = JSON.parse(
        readText(`apps/desktop-ui/src/i18n/locales/${locale}.json`),
      ) as { translation: Record<string, string> };
      expect(bundle.translation["messenger.composer.editing.cancel"]).toBeTruthy();
      expect(bundle.translation["messenger.composer.pending.flush.many"]).toContain("{n}");
      expect(bundle.translation["messenger.composer.hint.pending"]).toBeTruthy();
    }

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("GA1b");
    expect(css).toContain("pt-composer--ga1b");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:ga1b");

    const checklist = readText("docs/program/ga-release-checklist-2026-12.md");
    expect(checklist).toContain("GA1b");
  });
});
