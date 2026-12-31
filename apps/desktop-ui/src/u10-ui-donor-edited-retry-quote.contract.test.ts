/**
 * U10 / PHASE-UI-DONOR — edited / retry / reply-quote Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed · AV invent not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  U10_EDITED_LABEL_SURFACE,
  U10_EDITED_PATH,
  U10_FAILED_SEND_RETRY_SURFACE,
  U10_FROM_U9_NEXT,
  U10_NEXT_CUT_ID,
  U10_QUOTE_PATH,
  U10_REPLY_QUOTE_PREVIEW_SURFACE,
  U10_RETRY_PATH,
  U10_UI_DONOR_EDITED_RETRY_QUOTE_TIP,
} from "./u10-ui-donor-edited-retry-quote";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const FORBIDDEN_FEATURES_IMPORT = /from\s+["']@\/app\/features/;

describe("U10 UI donor edited / retry / reply-quote", () => {
  it("pins design · three planes · wires · NEXT NAMED-ASK · Tor refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u10-ui-donor-edited-retry-quote-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U10");
    expect(design).toContain("EditedLabelSurface");
    expect(design).toContain("FailedSendRetrySurface");
    expect(design).toContain("ReplyQuotePreviewSurface");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/AV Pass\s*\*\*Pass\*\*/);

    for (const rel of [U10_EDITED_PATH, U10_RETRY_PATH, U10_QUOTE_PATH]) {
      expect(existsSync(join(REPO_ROOT, rel))).toBe(true);
      const src = readFileSync(join(REPO_ROOT, rel), "utf8");
      expect(src).not.toMatch(FORBIDDEN_FEATURES_IMPORT);
      expect(src).toContain("data-u10-donor");
    }

    const bubble = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/donor/MessageBubbleSurface.tsx"),
      "utf8",
    );
    expect(bubble).toContain("EditedLabelSurface");
    expect(bubble).toContain("FailedSendRetrySurface");
    expect(bubble).toContain("ReplyQuotePreviewSurface");
    expect(bubble).not.toContain("EditedLabelView");
    expect(bubble).not.toContain("FailedSendRetryChip");
    expect(bubble).not.toContain("ReplyQuotePreviewView");
    expect(bubble).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    expect(U10_UI_DONOR_EDITED_RETRY_QUOTE_TIP).toBe(true);
    expect(U10_EDITED_LABEL_SURFACE).toBe(true);
    expect(U10_FAILED_SEND_RETRY_SURFACE).toBe(true);
    expect(U10_REPLY_QUOTE_PREVIEW_SURFACE).toBe(true);
    expect(U10_FROM_U9_NEXT).toBe("NAMED-ASK");
    expect(U10_NEXT_CUT_ID).toBe("NAMED-ASK");
  });
});
