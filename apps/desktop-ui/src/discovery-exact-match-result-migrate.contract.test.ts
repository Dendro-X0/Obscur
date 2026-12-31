import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("discovery Exact Match result migrate", () => {
  it("locks tip · cue · result-only scope", () => {
    const tip = "docs/program/discovery-exact-match-result-migrate-2026-12.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(existsSync(join(
      REPO_ROOT,
      "docs/assets/ui-cues/discovery-exact-2026-12/old-exact-match-face.png",
    ))).toBe(true);
    expect(readText(tip)).toContain("result card only");
    expect(readText(tip)).toContain("actions right");
    expect(readText(tip)).not.toMatch(/from ["']@\/app\/features/);
  });

  it("ships exact-card face row · via badge · NTP shell restored", () => {
    const door = readText("apps/desktop-ui/src/discovery/DiscoveryDoor.tsx");
    const surface = readText("apps/desktop-ui/src/donor/DiscoverySearchSurface.tsx");
    const css = readText("apps/desktop-ui/src/styles.css");

    expect(door).toContain("discovery-exact-card");
    expect(door).toContain("discovery-exact-face-row");
    expect(door).toContain("discovery-exact-via-badge");
    expect(door).toContain("discovery-vanity-unresolved-face");
    expect(door).toContain("bg-gradient-primary");
    expect(door).not.toContain("discovery-person-panel");
    expect(door).not.toContain("discovery-primary-cta");

    expect(surface).toContain("discovery-ntp-pill");
    expect(surface).toContain("discovery-engine-eyebrow");
    expect(surface).toContain("Obscur");
    expect(surface).toContain("discovery-hero-title");
    expect(surface).not.toContain("One search box for your network");
    expect(surface).not.toContain("discovery-ntp-field");

    expect(css).toContain(".discovery-exact-card");
    expect(css).toContain(".discovery-exact-face-row");
    expect(css).toContain("margin-left: auto");
    expect(css).toContain("discovery-ntp-pill");
  });
});
