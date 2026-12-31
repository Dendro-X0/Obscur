/**
 * U11 / PHASE-UI-DONOR — body links / muted / pinned Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed · AV invent not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  U11_BODY_LINKS_PATH,
  U11_FROM_U10_NEXT,
  U11_MESSAGE_BODY_LINKS_SURFACE,
  U11_MUTED_BANNER_PATH,
  U11_NEXT_CUT_ID,
  U11_PINNED_BANNER_PATH,
  U11_THREAD_MUTED_BANNER_SURFACE,
  U11_THREAD_PINNED_BANNER_SURFACE,
  U11_UI_DONOR_BODY_LINKS_THREAD_BANNERS_TIP,
} from "./u11-ui-donor-body-links-thread-banners";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const FORBIDDEN_FEATURES_IMPORT = /from\s+["']@\/app\/features/;

describe("U11 UI donor body links / muted / pinned banners", () => {
  it("pins design · three planes · wires · NEXT NAMED-ASK · Tor refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u11-ui-donor-body-links-thread-banners-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U11");
    expect(design).toContain("MessageBodyLinksSurface");
    expect(design).toContain("ThreadMutedBannerSurface");
    expect(design).toContain("ThreadPinnedBannerSurface");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/AV Pass\s*\*\*Pass\*\*/);

    for (const rel of [U11_BODY_LINKS_PATH, U11_MUTED_BANNER_PATH, U11_PINNED_BANNER_PATH]) {
      expect(existsSync(join(REPO_ROOT, rel))).toBe(true);
      const src = readFileSync(join(REPO_ROOT, rel), "utf8");
      expect(src).not.toMatch(FORBIDDEN_FEATURES_IMPORT);
      expect(src).toContain("data-u11-donor");
    }

    const bubble = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/donor/MessageBubbleSurface.tsx"),
      "utf8",
    );
    expect(bubble).toContain("MessageBodyLinksSurface");
    expect(bubble).not.toContain("MessageBodyLinksView");
    expect(bubble).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("ThreadMutedBannerSurface");
    expect(home).toContain("ThreadPinnedBannerSurface");
    expect(home).not.toContain("ThreadMutedBannerView");
    expect(home).not.toContain("ThreadPinnedBannerView");
    expect(home).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    const groups = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/groups/GroupsDoor.tsx"),
      "utf8",
    );
    expect(groups).toContain("MessageBodyLinksSurface");
    expect(groups).not.toContain("MessageBodyLinksView");
    expect(groups).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    expect(U11_UI_DONOR_BODY_LINKS_THREAD_BANNERS_TIP).toBe(true);
    expect(U11_MESSAGE_BODY_LINKS_SURFACE).toBe(true);
    expect(U11_THREAD_MUTED_BANNER_SURFACE).toBe(true);
    expect(U11_THREAD_PINNED_BANNER_SURFACE).toBe(true);
    expect(U11_FROM_U10_NEXT).toBe("NAMED-ASK");
    expect(U11_NEXT_CUT_ID).toBe("NAMED-ASK");
  });
});
