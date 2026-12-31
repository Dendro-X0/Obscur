/**
 * MB1 — message bubbles · chat area pixel densify + clipboard image paste.
 * Soft L3 invent not claimed · Pass invent false · media upload Pass invent false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("MB1 message bubbles · chat pixel densify", () => {
  it("pins pixel brief · geometry CSS · identity · paste wire · Pass invent false", () => {
    const briefPath = "docs/program/message-bubbles-chat-pixel-brief-2026-12.md";
    expect(existsSync(join(REPO_ROOT, briefPath))).toBe(true);
    const brief = readText(briefPath);
    expect(brief).toContain("min-width: 0");
    expect(brief).toContain("overflow-x: hidden");
    expect(brief).toContain("clipboard");
    expect(brief).toContain("≠ Soft L3 Fixed");
    expect(brief).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(brief).not.toMatch(/media upload Pass\s*\*\*Pass\*\*/);

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toMatch(/max-width:\s*min\(48rem,\s*85%\)/);
    expect(css).toMatch(/max-width:\s*min\(52rem,\s*85%\)/);
    expect(css).toContain("overflow-x: hidden");
    expect(brief).toContain("overflow-x: hidden");
    expect(css).toContain(".message-bubble-identity");
    expect(css).toContain(".message-bubble-stack");
    expect(css).toContain(".message-bubble-avatar");
    expect(css).toContain("padding-inline: 0.75rem");
    expect(css).toContain("overflow-wrap: break-word");
    expect(css).toContain("word-break: normal");
    /* Adaptive: min-content must not override max-width (page h-scroll). */
    expect(css).not.toMatch(/\.message-bubble-surface\s*\{[^}]*min-width:\s*min-content/s);

    const bubble = readText("apps/desktop-ui/src/donor/MessageBubbleSurface.tsx");
    expect(bubble).toContain("showIdentity");
    expect(bubble).toContain("peerLabel");
    expect(bubble).toContain("avatarUrl");
    expect(bubble).toContain("message-bubble-stack");
    expect(bubble).toContain("message-bubble-identity-label");
    expect(bubble).toContain("flush with the bubble edge");
    expect(bubble).toContain("YOU");
    expect(bubble).toContain("≠ invent remote face");
    expect(bubble).toContain("max-w-full");
    expect(bubble).not.toMatch(/from ["']@\/app\/features/);

    const collapse = readText(
      "apps/desktop-ui/src/private-trust/chrome/long-message-body.ts",
    );
    expect(collapse).toMatch(/LONG_MESSAGE_COLLAPSE_CHARS\s*=\s*520/);
    expect(brief).toContain("520");
    expect(brief).toContain("flush with bubble");

    const bodyLinks = readText("apps/desktop-ui/src/donor/MessageBodyLinksSurface.tsx");
    expect(bodyLinks).toContain("break-normal");
    expect(bodyLinks).toContain("[overflow-wrap:break-word]");
    expect(bodyLinks).not.toMatch(/break-words(?!-)/);

    const composer = readText(
      "apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx",
    );
    expect(composer).toContain("onPasteImages");
    expect(composer).toContain("collectClipboardImageFiles");
    expect(composer).toContain("onPaste={onPaste}");

    const helper = readText(
      "apps/desktop-ui/src/private-trust/chrome/collect-clipboard-image-files.ts",
    );
    expect(helper).toContain("image/");
    expect(helper).toContain("≠ media upload Pass");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("showIdentity");
    expect(home).toContain("onPasteImages");
    expect(home).toContain("onStagePendingFileList");
    expect(home).toContain("cross-device clipboard sync invent not claimed");
  });
});
