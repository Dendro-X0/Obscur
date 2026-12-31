/**
 * MF3 / V11 — messenger fidelity densify (header · bubble · composer).
 * Soft L3 invent not claimed · Pass invent false · MainShell dump false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { MESSENGER_FIDELITY_WAVE3_STAMP } from "./messenger-fidelity-wave3";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("MF3 messenger fidelity densify (V11)", () => {
  it("stamps wave3 · densifies thread header · no MainShell dump", () => {
    expect(MESSENGER_FIDELITY_WAVE3_STAMP).toBe("mf3");
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/donor/ThreadHeaderBar.tsx")))
      .toBe(true);
    const header = readText("apps/desktop-ui/src/donor/ThreadHeaderBar.tsx");
    expect(header).toContain("MESSENGER_FIDELITY_WAVE3_STAMP");
    expect(header).toContain("thread-header-bar--mf3");
    expect(header).toContain("thread-header-bar-avatar");
    expect(header).toContain("presence wins");
    expect(header).toContain("Soft L3 invent");
    expect(header).not.toMatch(/from ["']@\/app\/features/);
  });

  it("densifies bubble meta + composer shell · Pass invent false", () => {
    const bubble = readText("apps/desktop-ui/src/donor/MessageBubbleSurface.tsx");
    expect(bubble).toContain("MESSENGER_FIDELITY_WAVE3_STAMP");
    expect(bubble).toContain("message-bubble-meta-inside--mf3");
    expect(bubble).toContain("Soft L3 invent");
    expect(bubble).not.toMatch(/from ["']@\/app\/features/);

    const composer = readText(
      "apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx",
    );
    expect(composer).toContain("MESSENGER_FIDELITY_WAVE3_STAMP");
    expect(composer).toContain("pt-composer--mf3");
    expect(composer).toContain("pt-composer-input-bar--mf3");
    expect(composer).toContain("text-muted-foreground");
    expect(composer).not.toContain("text-zinc-500 dark:text-zinc-400");

    const actions = readText(
      "apps/desktop-ui/src/private-trust/chrome/ChatsThreadHeaderActions.tsx",
    );
    expect(actions).toContain("pt-peer-call-actions--mf3");
    expect(actions).toContain('data-obscur-visual="mf3"');
  });

  it("pins dual-theme MF3 CSS · no #fff bleach fills", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".thread-header-bar--mf3");
    expect(css).toContain(".thread-header-bar-avatar");
    expect(css).toContain(".message-bubble-meta-inside--mf3");
    expect(css).toContain(".pt-composer-input-bar--mf3");
    expect(css).toContain("var(--muted-foreground)");
    expect(css).not.toMatch(/\.thread-header-bar-avatar\s*\{[^}]*background:\s*#fff/s);
    expect(css).not.toMatch(/\.pt-composer-input-bar--mf3\s*\{[^}]*background:\s*#fff/s);
  });
});
