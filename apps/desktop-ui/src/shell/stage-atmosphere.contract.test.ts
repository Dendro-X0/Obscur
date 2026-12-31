import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("Stage atmosphere · Settings / shell / Vault theme gradients", () => {
  it("defines atmosphere-stage and wires Settings + panel + vault", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("--atmosphere-stage:");
    expect(css).toContain("--atmosphere-shell:");
    expect(css).toMatch(/\.app-frame[\s\S]*?atmosphere-shell/);
    expect(css).toMatch(/\.product-doors-shell \.product-doors-panel[\s\S]*?atmosphere-stage/);
    expect(css).toMatch(/\.vault-browser--ffw3[\s\S]*?atmosphere-stage/);
    expect(css).toContain(".settings-stage-loading-overlay");
    expect(css).toContain(".vault-stage-loading-overlay");
    /* Seamless Settings — no floating opaque svd3 shell */
    expect(css).toMatch(
      /\.settings-door-layout\.settings-door-layout--svd3\s*\{[\s\S]*?background:\s*transparent/,
    );
    expect(css).toMatch(
      /\.settings-door-layout\.settings-door-layout--svd3\.settings-door-layout--hfr27 \.settings-stage-panel[\s\S]*?box-shadow:\s*none/,
    );
    /* Soft glass cards + identity/profiles · not opaque white islands */
    expect(css).toMatch(
      /\.settings-door-layout\.settings-door-layout--svd3 \.settings-section-card\s*\{[\s\S]*?background:\s*color-mix\(in oklch, var\(--background\) 28%/,
    );
    expect(css).toMatch(
      /\.settings-door-layout\.settings-door-layout--svd3 \.settings-section-card\.settings-identity-card[\s\S]*?box-shadow:\s*none/,
    );
    /* Quiet rail active · no saturated CTA brick */
    expect(css).toMatch(
      /\.product-doors-rail-btn\[aria-selected="true"\][\s\S]*?background:\s*color-mix\(in oklch, var\(--primary\) 16%/,
    );
    /* Settings stage scrolls · panel overflow-y auto under svd3 */
    expect(css).toMatch(
      /\.settings-door-layout--svd3 \.settings-stage-panel[\s\S]*?overflow-y:\s*auto/,
    );
    expect(css).toMatch(
      /\.product-doors-shell \.product-doors-panel\s*\{[\s\S]*?min-height:\s*0/,
    );
    /* Light CTAs stay on vibrant gradient (not washed pastel) */
    expect(css).toMatch(
      /--gradient-primary:\s*linear-gradient\([\s\S]*?0\.42 0\.26 310/,
    );
    /* Chat area · transparent layout / glass list · no opaque messenger card */
    expect(css).toMatch(
      /\.pt-layout\s*\{[\s\S]*?background:\s*transparent/,
    );
    expect(css).toMatch(
      /\.pt-list\s*\{[\s\S]*?background:\s*color-mix\(in oklch, var\(--background\) 18%/,
    );
    expect(css).toMatch(
      /\.pt-thread\s*\{[\s\S]*?background:\s*transparent/,
    );
    expect(css).toMatch(
      /\.pt-messages\s*\{[\s\S]*?max-height:\s*none/,
    );
    expect(css).toMatch(
      /\.composer-dock\s*\{[\s\S]*?border-radius:\s*0/,
    );
  });

  it("Settings + Vault hosts expose stage loading overlays", () => {
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(settings).toContain("settings-stage-loading");
    expect(settings).toContain("RemasterStageLoading");
    expect(settings).toContain("settingsStageBusy");

    const vault = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    expect(vault).toContain("vault-stage-loading");
    expect(vault).toContain("RemasterStageLoading");
  });
});
