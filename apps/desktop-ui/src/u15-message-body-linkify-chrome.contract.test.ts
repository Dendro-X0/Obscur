/**
 * U15 / #2144 — L-BATCH: presentational message body http(s) linkify.
 * Soft L3 invent not claimed · link-preview invent not claimed · Tor Verified not claimed · MainShell not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U15 message body linkify chrome", () => {
  it("pins design · L-BATCH · split helper · bubble + groups wire · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u15-message-body-linkify-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U15");
    expect(design).toContain("splitMessageBodyLinks");
    expect(design).toContain("MessageBodyLinksView");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/link-preview invent\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/split-message-body-links.ts"),
      "utf8",
    );
    expect(helper).toContain("https?");
    expect(helper).not.toContain("@/app/features");

    const bubble = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx"),
      "utf8",
    );
    expect(bubble).toContain("MessageBodyLinksView");
    expect(bubble).not.toContain("@/app/features");

    const door = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/groups/GroupsDoor.tsx"),
      "utf8",
    );
    expect(door).toContain("MessageBodyLinksView");
    expect(door).toContain("groups-thread-body");
    expect(door).not.toContain("@/app/features");
    expect(door).not.toContain("MessagingProvider");
  });
});
