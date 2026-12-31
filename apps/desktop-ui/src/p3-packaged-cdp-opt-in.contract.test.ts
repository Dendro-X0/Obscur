import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("P3 packaged CDP opt-in contract", () => {
  it("pins design · release default-off · OBSCUR_CDP_MAIN opt-in · lib applies args", () => {
    const design = readText("specs/backend/p3-packaged-cdp-opt-in-design-2026-11.md");
    const profiles = readText("apps/desktop/src-tauri/src/profiles.rs");
    const lib = readText("apps/desktop/src-tauri/src/lib.rs");
    const pkg = readText("apps/desktop-ui/package.json");

    expect(design).toContain("L-DEFAULT-OFF");
    expect(design).toContain("OBSCUR_CDP_MAIN");
    expect(design).toContain("verify:p3");

    expect(profiles).toContain("resolve_release_cdp_port");
    expect(profiles).toContain("release_cdp_defaults_off_without_env");
    expect(profiles).toContain("main_window_additional_browser_args");

    expect(lib).toContain("main_window_additional_browser_args");
    expect(lib).toContain("additional_browser_args");

    expect(pkg).toContain("\"verify:p3\"");
  });
});
