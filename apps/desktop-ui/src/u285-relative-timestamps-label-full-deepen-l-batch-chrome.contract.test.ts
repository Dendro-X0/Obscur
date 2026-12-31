import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(__dirname);
const CHROME = join(ROOT, "private-trust", "chrome");
const STYLES = join(ROOT, "styles.css");
const INDEX = join(CHROME, "index.ts");

const HOSTS = ["Present", "Label", "Active", "Visible", "Shown"] as const;
const SLICES = ["Present", "Label", "Active", "Visible", "Shown"] as const;

describe("U285 relative-timestamps-label full deepen L-BATCH chrome contract", () => {
  it("wires five hosts × five deepen slices · CSS · index · LabelLabelLabel · first-pack intact · ≠ clock sync invent", () => {
    const styles = readFileSync(STYLES, "utf8");
    const index = readFileSync(INDEX, "utf8");
    expect(styles).toContain("U285 — relative-timestamps-label full deepen L-BATCH cues");
    expect(styles).toContain(".pt-relative-timestamps-label-shown-shown-cue");
    expect(styles).toContain(".pt-relative-timestamps-label-label-label-cue");

    for (const host of HOSTS) {
      const hostFile = join(CHROME, `RelativeTimestampsLabel${host}CueView.tsx`);
      const hostSrc = readFileSync(hostFile, "utf8");
      expect(hostSrc).toContain("U285 L-BATCH");
      expect(hostSrc).toContain("≠ clock sync invent");
      for (const slice of SLICES) {
        const view = `RelativeTimestampsLabel${host}${slice}CueView`;
        const helper = `formatRelativeTimestampsLabel${host}${slice}CueLabel`;
        expect(hostSrc).toContain(view);
        expect(hostSrc).toContain(helper);
        expect(readFileSync(join(CHROME, `${view}.tsx`), "utf8")).toContain(
          `data-testid="relative-timestamps-label-${host.toLowerCase()}-${slice.toLowerCase()}-cue"`,
        );
        expect(
          readFileSync(
            join(
              CHROME,
              `format-relative-timestamps-label-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label.ts`,
            ),
            "utf8",
          ),
        ).toContain(`export const ${helper}`);
        expect(index).toContain(`from "./${view}"`);
        expect(index).toContain(
          `from "./format-relative-timestamps-label-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label"`,
        );
      }
    }

    expect(
      readFileSync(
        join(CHROME, "format-relative-timestamps-label-present-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Present"');
    expect(
      readFileSync(
        join(CHROME, "format-relative-timestamps-label-active-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Text"');
    expect(
      readFileSync(
        join(CHROME, "format-relative-timestamps-label-label-label-cue-label.ts"),
        "utf8",
      ),
    ).toContain("formatRelativeTimestampsLabelLabelLabelCueLabel");
  });
});
