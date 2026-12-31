import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  FILES_FACES_WAVE2,
  FILES_FACES_WAVE2_AV_PASS,
  FILES_FACES_WAVE2_MAIN_SHELL_DUMP,
  FILES_FACES_WAVE2_NAMED_ASK,
  FILES_FACES_WAVE2_OWNER,
  FILES_FACES_WAVE2_PASS_INVENT,
  FILES_FACES_WAVE2_PIP_PASS,
  FILES_FACES_WAVE2_PROOF_GATE,
  FILES_FACES_WAVE2_SOFT_L3_INVENT,
  FILES_FACES_WAVE2_SPEED_PASS,
  FILES_FACES_WAVE2_STAMP,
  FILES_FACES_WAVE2_SURFACES,
  FILES_FACES_WAVE2_WAVEFORM_PASS,
  MEDIA_PLAYBACK_SPEEDS,
} from "./files-faces-wave2";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("files faces Wave 2 · thread players · preview chrome", () => {
  it("pins design · frontend · honesty", () => {
    const design = "specs/backend/files-faces-wave2-design-2026-12.md";
    const spec = "docs/frontend-spec-files-faces-wave2.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("L-NO-INVENT-PASS");
    expect(readText(design)).toContain("MediaPlayerChrome");
    expect(readText(design)).toContain("createPreviewObjectUrl");
    expect(readText(spec)).toContain("verify:files-faces-wave2");
    expect(readText(spec)).toContain("media-player-chrome--ffw2");
    expect(FILES_FACES_WAVE2).toBe(true);
    expect(FILES_FACES_WAVE2_PASS_INVENT).toBe(false);
    expect(FILES_FACES_WAVE2_AV_PASS).toBe(false);
    expect(FILES_FACES_WAVE2_PIP_PASS).toBe(false);
    expect(FILES_FACES_WAVE2_SPEED_PASS).toBe(false);
    expect(FILES_FACES_WAVE2_WAVEFORM_PASS).toBe(false);
    expect(FILES_FACES_WAVE2_SOFT_L3_INVENT).toBe(false);
    expect(FILES_FACES_WAVE2_MAIN_SHELL_DUMP).toBe(false);
    expect(FILES_FACES_WAVE2_NAMED_ASK).toBe("files faces Wave 2");
    expect(FILES_FACES_WAVE2_PROOF_GATE).toBe("verify:files-faces-wave2");
    expect(FILES_FACES_WAVE2_OWNER).toContain("MediaPlayerChrome");
    expect(FILES_FACES_WAVE2_STAMP).toBe("ffw2");
    expect(FILES_FACES_WAVE2_SURFACES).toEqual([
      "media-player-chrome--ffw2",
      "thread-attachment-card--ffw2",
      "vault-preview--ffw2",
    ]);
    expect(MEDIA_PLAYBACK_SPEEDS).toEqual([0.5, 0.75, 1, 1.25, 1.5, 2]);
  });

  it("wires MediaPlayerChrome · hydrate · no features dump", () => {
    const chrome = readText("apps/desktop-ui/src/storage/MediaPlayerChrome.tsx");
    expect(chrome).toContain("media-player-chrome--ffw2");
    expect(chrome).toContain("DonorBeta7VideoPlayerSurface");
    expect(chrome).toContain("DonorBeta7AudioPlayerSurface");
    expect(chrome).toContain("PiP Pass not claimed");
    expect(chrome).not.toMatch(/from ["']@\/app\/features/);

    const video = readText("apps/desktop-ui/src/donor/DonorBeta7VideoPlayerSurface.tsx");
    expect(video).toContain("media-player-speed");
    expect(video).toContain("media-player-pip");
    expect(video).toContain("playbackRate");
    expect(video).toContain("PiP Pass not claimed");
    expect(video).not.toMatch(/from ["']@\/app\/features/);

    const card = readText("apps/desktop-ui/src/storage/ThreadAttachmentCard.tsx");
    expect(card).toContain("thread-attachment-card--ffw2");
    expect(card).toContain("MediaPlayerChrome");
    expect(card).toContain("FILES_FACES_WAVE2_STAMP");
    expect(card).toContain('data-donor="beta7"');

    const preview = readText("apps/desktop-ui/src/storage/VaultPreviewDoor.tsx");
    expect(preview).toContain("vault-preview--ffw2");
    expect(preview).toContain("MediaPlayerChrome");
    expect(preview).toContain("FILES_FACES_WAVE2_STAMP");

    const hydrate = readText("apps/desktop-ui/src/donor/hydrate-thread-attachment-previews.ts");
    expect(hydrate).toContain("createPreviewObjectUrl");
    expect(hydrate).toContain("revokePreviewObjectUrl");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("hydrateThreadAttachmentPreviews");
    expect(home).toContain("previewUrl: threadAttachmentPreviews");
    expect(home).toContain("VaultPreviewDoor");
    expect(home).toContain("onPlayerStatus");
    expect(home).not.toMatch(/from ["']@\/app\/features/);

    const bubble = readText("apps/desktop-ui/src/donor/MessageBubbleSurface.tsx");
    expect(bubble).toContain("onPlayerStatus");
    expect(bubble).toContain("ThreadAttachmentCard");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("media-player-chrome--ffw2");
    expect(css).toContain("thread-attachment-card--ffw2");
    expect(css).toContain("vault-preview--ffw2");
  });
});
