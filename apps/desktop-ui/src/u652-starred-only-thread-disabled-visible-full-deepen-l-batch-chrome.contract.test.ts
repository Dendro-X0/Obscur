import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(__dirname);
const CHROME = join(ROOT, "private-trust", "chrome");
const STYLES = join(ROOT, "styles.css");
const INDEX = join(CHROME, "index.ts");

const HOSTS = ["Present", "Label", "Active", "Visible", "Shown"] as const;
const SLICES = ["Present", "Label", "Active", "Visible", "Shown"] as const;

describe("U652 starred-only-thread-disabled-visible full deepen L-BATCH chrome contract", () => {
  it("wires five hosts × five deepen slices · CSS · index · first-pack intact · ≠ star sync invent", () => {
    const styles = readFileSync(STYLES, "utf8");
    const index = readFileSync(INDEX, "utf8");
    expect(styles).toContain("U652 — starred-only-thread-disabled-visible full deepen L-BATCH cues");
    expect(styles).toContain(".pt-starred-only-thread-disabled-visible-shown-shown-cue");

    for (const host of HOSTS) {
      const hostFile = join(CHROME, `StarredOnlyThreadDisabledVisible${host}CueView.tsx`);
      const hostSrc = readFileSync(hostFile, "utf8");
      expect(hostSrc).toContain("U652 L-BATCH");
      expect(hostSrc).toContain("≠ star sync invent");
      for (const slice of SLICES) {
        const view = `StarredOnlyThreadDisabledVisible${host}${slice}CueView`;
        const helper = `formatStarredOnlyThreadDisabledVisible${host}${slice}CueLabel`;
        expect(hostSrc).toContain(view);
        expect(hostSrc).toContain(helper);
        expect(readFileSync(join(CHROME, `${view}.tsx`), "utf8")).toContain(
          `data-testid="starred-only-thread-disabled-visible-${host.toLowerCase()}-${slice.toLowerCase()}-cue"`,
        );
        expect(
          readFileSync(
            join(
              CHROME,
              `format-starred-only-thread-disabled-visible-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label.ts`,
            ),
            "utf8",
          ),
        ).toContain(`export const ${helper}`);
        expect(index).toContain(`from "./${view}"`);
        expect(index).toContain(
          `from "./format-starred-only-thread-disabled-visible-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label"`,
        );
      }
    }

    expect(
      readFileSync(
        join(CHROME, "format-starred-only-thread-disabled-visible-present-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Present"');
    expect(
      readFileSync(
        join(CHROME, "format-starred-only-thread-disabled-visible-active-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Visible"');
  });
});
