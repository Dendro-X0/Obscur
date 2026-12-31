import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R70 remaster reply / quote local cue", () => {
  it("pins design · Soft L3 / Continuity / multiparty reply invent not claimed", () => {
    const design = readText(
      "specs/backend/r70-remaster-reply-quote-local-cue-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r70-remaster-reply-quote-local-cue.md");
    expect(design).toContain("formatReplyQuotedPlaintext");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("message-reply-cue");
    expect(spec).toContain("composer-reply-cue");
    expect(spec).toContain("groups-thread-reply-cue");
  });

  it("wires reply cue without MainShell dump", () => {
    const helper = readText("apps/desktop-ui/src/private-trust/reply-quote-cue.ts");
    const bubble = readText("apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx");
    const composer = readText("apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx");
    const replyBar = readText("apps/desktop-ui/src/donor/ComposerReplyBarSurface.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(helper).toContain("formatReplyQuotedPlaintext");
    expect(helper).toContain("≠ Soft L3 invent");
    expect(bubble).toContain("message-reply-cue");
    expect(composer).toContain("ComposerReplyBarSurface");
    expect(replyBar).toContain("composer-reply-cue");
    expect(replyBar).toContain("composer-reply-cancel");
    expect(home).toContain("formatReplyQuotedPlaintext");
    expect(door).toContain("groups-thread-reply-cue");
    expect(door).toContain("groups-composer-reply-cue");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
