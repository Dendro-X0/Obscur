import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR15,
  HUMAN_FIRST_HFR15_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR15_NAMED_ASK,
  HUMAN_FIRST_HFR15_OWNER,
  HUMAN_FIRST_HFR15_PASS_INVENT,
  HUMAN_FIRST_HFR15_PROOF_GATE,
  HUMAN_FIRST_HFR15_STAMP,
} from "./human-first-remaster-hfr15";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR15 · transient product kit · ≠ MainShell dump", () => {
  it("pins design · frontend · Pass invent false · MainShell dump false", () => {
    const design = "specs/backend/human-first-remaster-hfr15-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr15.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("transient product kit");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr15");
    expect(readText(spec)).toContain("RemasterLoadingSkeletons");
    expect(HUMAN_FIRST_HFR15).toBe(true);
    expect(HUMAN_FIRST_HFR15_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR15_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR15_NAMED_ASK).toBe("human-first-remaster HFR15");
    expect(HUMAN_FIRST_HFR15_PROOF_GATE).toBe("verify:human-first-remaster-hfr15");
    expect(HUMAN_FIRST_HFR15_OWNER).toContain("MediaPreviewLightbox");
    expect(HUMAN_FIRST_HFR15_STAMP).toBe("hfr15");
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr15");
  });

  it("productizes preview · wires skeletons · illustrated empties · no MainShell", () => {
    const lightbox = readText("apps/desktop-ui/src/quarantine/MediaPreviewLightbox.tsx");
    expect(lightbox).toContain('data-obscur-visual="hfr15"');
    expect(lightbox).toContain("media-preview-lightbox-stage");
    expect(lightbox).toContain('data-lab-soak-panel="true"');
    expect(lightbox).toContain("media-preview-lightbox-aria-label-copy-copy");
    expect(lightbox).not.toContain("@/app/features");
    expect(lightbox).not.toMatch(/from ["']@\/app\/features/);
    expect(lightbox).not.toMatch(/\bMainShell\b/);

    const skeletons = readText("apps/desktop-ui/src/shell/RemasterLoadingSkeletons.tsx");
    expect(skeletons).toContain("RemasterVaultGridSkeleton");
    expect(skeletons).toContain("RemasterChatListSkeleton");
    expect(skeletons).toContain("RemasterThreadSkeleton");
    expect(skeletons).toContain("obscur-skeleton-shimmer");

    const quarantine = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(quarantine).toContain("RemasterVaultGridSkeleton");
    expect(quarantine).toContain("loading?");

    const filesEmpty = readText("apps/desktop-ui/src/storage/FilesEmptyState.tsx");
    expect(filesEmpty).toContain("EmptyState");
    expect(filesEmpty).toContain('type="files"');
    expect(filesEmpty).toContain('data-lab-soak-panel="true"');

    const trustEmpty = readText("apps/desktop-ui/src/trust/TrustEmptyState.tsx");
    expect(trustEmpty).toContain("EmptyState");
    expect(trustEmpty).toContain('type="contacts"');

    const groupsEmpty = readText("apps/desktop-ui/src/groups/GroupsEmptyState.tsx");
    expect(groupsEmpty).toContain("EmptyState");
    expect(groupsEmpty).toContain('type="rooms"');
    expect(groupsEmpty).toContain('data-lab-soak-panel="true"');

    const emptyKit = readText("packages/ui-kit/src/components/empty-state.tsx");
    expect(emptyKit).toContain('"files"');
    expect(emptyKit).toContain('"contacts"');
    expect(emptyKit).toContain('"rooms"');

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR15");
    expect(css).toContain("obscur-skeleton-shimmer");
    expect(css).toContain("media-preview-lightbox-stage");
    expect(css).toContain("remaster-vault-grid-skeleton");
  });
});
