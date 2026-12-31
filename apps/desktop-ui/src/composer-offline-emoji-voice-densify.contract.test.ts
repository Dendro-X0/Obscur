import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("composer offline emoji + voice densify", () => {
  it("locks tip · frontend spec · cue assets · no PWA dump", () => {
    const tip = "docs/program/composer-offline-emoji-voice-densify-2026-12.md";
    const spec = "docs/frontend-spec-composer-offline-emoji-voice-densify.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(
      REPO_ROOT,
      "docs/assets/ui-cues/old-chat-2026-12/old-composer-bar.png",
    ))).toBe(true);
    expect(existsSync(join(
      REPO_ROOT,
      "docs/assets/ui-cues/old-chat-2026-12/old-composer-emoji-picker.png",
    ))).toBe(true);
    expect(readText(tip)).toContain("Offline emoji pack");
    expect(readText(tip)).toContain("Voice input");
    expect(readText(tip)).not.toMatch(/from ["']@\/app\/features/);
    expect(readText(spec)).toContain("ComposerOfflineEmojiPicker");
    expect(readText(spec)).toContain("ComposerVoiceNoteSurface");
  });

  it("ComposerView wires offline picker + voice capture props", () => {
    const view = readText("apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx");
    expect(view).toContain("ComposerOfflineEmojiPicker");
    expect(view).toContain("ComposerVoiceNoteSurface");
    expect(view).toContain("onVoiceNoteCapture");
    expect(view).toContain("composer-input-bar");
    expect(view).not.toContain("@/app/features");
    expect(view).not.toContain("ComposerQuickEmojiSurface");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("onVoiceNoteCapture");
    expect(home).toContain("onStagePendingFileList");
  });

  it("ships locale keys for emoji packs + voice", () => {
    const en = JSON.parse(readText("apps/desktop-ui/src/i18n/locales/en.json")) as {
      translation: Record<string, string>;
    };
    expect(en.translation["messenger.composer.emoji.pack.unicode"]).toBe("Unicode");
    expect(en.translation["messenger.composer.emoji.search"]).toContain("Search");
    expect(en.translation["messenger.composer.voice"]).toBe("Voice");
    expect(en.translation["messenger.composer.voice.stop"]).toBe("Stop");
  });
});
