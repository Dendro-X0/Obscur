import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(__dirname);
const CHROME = join(ROOT, "private-trust", "chrome");
const STYLES = join(ROOT, "styles.css");
const INDEX = join(CHROME, "index.ts");

const HOSTS = ["Present", "Label", "Active", "Visible", "Shown"] as const;
const SLICES = ["Present", "Label", "Active", "Visible", "Shown"] as const;

describe("U254 list-filter-text-present full deepen L-BATCH chrome contract", () => {
  it("wires five hosts × five deepen slices · CSS · index · first-pack intact · ≠ search sync invent", () => {
    const styles = readFileSync(STYLES, "utf8");
    const index = readFileSync(INDEX, "utf8");
    expect(styles).toContain("U254 — list-filter-text-present full deepen L-BATCH cues");
    expect(styles).toContain(".pt-list-filter-text-present-shown-shown-cue");
    expect(styles).toContain(".pt-list-filter-text-present-present-present-cue");

    for (const host of HOSTS) {
      const hostFile = join(CHROME, `ListFilterTextPresent${host}CueView.tsx`);
      const hostSrc = readFileSync(hostFile, "utf8");
      expect(hostSrc).toContain("U254 L-BATCH");
      expect(hostSrc).toContain("≠ search sync invent");
      for (const slice of SLICES) {
        const view = `ListFilterTextPresent${host}${slice}CueView`;
        const helper = `formatListFilterTextPresent${host}${slice}CueLabel`;
        expect(hostSrc).toContain(view);
        expect(hostSrc).toContain(helper);
        expect(
          readFileSync(join(CHROME, `${view}.tsx`), "utf8"),
        ).toContain(
          `data-testid="list-filter-text-present-${host.toLowerCase()}-${slice.toLowerCase()}-cue"`,
        );
        expect(
          readFileSync(
            join(
              CHROME,
              `format-list-filter-text-present-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label.ts`,
            ),
            "utf8",
          ),
        ).toContain(`export const ${helper}`);
        expect(index).toContain(`from "./${view}"`);
        expect(index).toContain(
          `from "./format-list-filter-text-present-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label"`,
        );
      }
    }

    expect(
      readFileSync(
        join(CHROME, "format-list-filter-text-present-present-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Present"');
    expect(
      readFileSync(
        join(CHROME, "format-list-filter-text-present-active-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Filter"');
    expect(
      readFileSync(
        join(
          CHROME,
          "format-list-filter-text-present-present-present-cue-label.ts",
        ),
        "utf8",
      ),
    ).toContain("formatListFilterTextPresentPresentPresentCueLabel");
  });
});
