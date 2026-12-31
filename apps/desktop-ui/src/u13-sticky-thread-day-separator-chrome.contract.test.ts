/**
 * U13 / #2142 — L-BATCH: sticky thread day separator chrome.
 * Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified not claimed · MainShell not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U13 sticky thread day separator chrome", () => {
  it("pins design · L-BATCH · sticky prop · home + groups wire · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u13-sticky-thread-day-separator-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U13");
    expect(design).toContain("sticky");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const view = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/ThreadDaySeparatorView.tsx"),
      "utf8",
    );
    expect(view).toContain("sticky");
    expect(view).toContain("pt-thread-day-separator-sticky");
    expect(view).toContain('data-sticky');
    expect(view).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    /* Remaster wires ThreadChromeSeparatorView · day chips scroll with timestamps (≠ sticky stack overlap). */
    expect(home).toContain("ThreadChromeSeparatorView");
    expect(home).toContain('kind="day"');
    expect(home).toContain("sticky");
    expect(home).not.toContain("@/app/features");
    expect(home).not.toContain("MessagingProvider");

    const door = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/groups/GroupsDoor.tsx"),
      "utf8",
    );
    expect(door).toContain("ThreadDaySeparatorSurface");
    expect(door).toContain("label={item.label}");
    expect(door).not.toContain("@/app/features");

    const css = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/styles.css"),
      "utf8",
    );
    expect(css).toContain(".pt-thread-day-separator-sticky");
    expect(css).toContain("position: sticky");
  });
});
