/**
 * U11 / #2140 — L-BATCH: search-hit scroll + message highlight chrome.
 * Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified not claimed · MainShell not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U11 search-hit scroll + highlight chrome", () => {
  it("pins design · L-BATCH · scroll helper · bubble highlight · home wire · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u11-search-hit-scroll-highlight-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U11");
    expect(design).toContain("scrollMessageIntoView");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/scroll-message-into-view.ts"),
      "utf8",
    );
    expect(helper).toContain("message-bubble");
    expect(helper).not.toContain("@/app/features");

    const bubble = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx"),
      "utf8",
    );
    expect(bubble).toContain("highlighted");
    expect(bubble).toContain("pt-message-bubble-highlighted");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("scrollMessageIntoView");
    expect(home).toContain("highlightMessageId");
    expect(home).toContain("highlighted={highlightMessageId === message.id}");
    expect(home).not.toContain("@/app/features");
    expect(home).not.toContain("MessagingProvider");
  });
});
