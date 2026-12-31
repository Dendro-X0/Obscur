/**
 * U20 / #2159 — L-BATCH: presentational in-bubble reply quote chrome.
 * Soft L3 invent not claimed · multiparty reply Pass not claimed · Tor Verified not claimed ·
 * B3/B4 Pass not claimed · backend complete not claimed · MainShell not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U20 in-bubble reply quote chrome", () => {
  it("pins design · L-BATCH · split · preview · bubble wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u20-in-bubble-reply-quote-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U20");
    expect(design).toContain("splitReplyQuotedBody");
    expect(design).toContain("ReplyQuotePreviewView");
    expect(design).toContain("#2160");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/multiparty reply Pass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/backend complete\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/split-reply-quoted-body.ts"),
      "utf8",
    );
    expect(helper).toContain("quoteSnippet");
    expect(helper).not.toContain("@/app/features");

    const view = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/ReplyQuotePreviewView.tsx"),
      "utf8",
    );
    expect(view).toContain("pt-reply-quote-preview");
    expect(view).toContain("data-testid=\"reply-quote-preview\"");
    expect(view).not.toContain("@/app/features");

    const bubble = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx"),
      "utf8",
    );
    expect(bubble).toContain("ReplyQuotePreviewView");
    expect(bubble).toContain("splitReplyQuotedBody");
    expect(bubble).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-reply-quote-preview");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
