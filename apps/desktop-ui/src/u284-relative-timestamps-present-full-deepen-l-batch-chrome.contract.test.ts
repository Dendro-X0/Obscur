import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(__dirname);
const CHROME = join(ROOT, "private-trust", "chrome");
const STYLES = join(ROOT, "styles.css");
const INDEX = join(CHROME, "index.ts");

const HOSTS = ["Present", "Label", "Active", "Visible", "Shown"] as const;
const SLICES = ["Present", "Label", "Active", "Visible", "Shown"] as const;

describe("U284 relative-timestamps-present full deepen L-BATCH chrome contract", () => {
  it("wires five hosts × five deepen slices · CSS · index · PresentPresentPresent · first-pack intact · ≠ clock sync invent", () => {
    const styles = readFileSync(STYLES, "utf8");
    const index = readFileSync(INDEX, "utf8");
    expect(styles).toContain("U284 — relative-timestamps-present full deepen L-BATCH cues");
    expect(styles).toContain(".pt-relative-timestamps-present-shown-shown-cue");
    expect(styles).toContain(".pt-relative-timestamps-present-present-present-cue");

    for (const host of HOSTS) {
      const hostFile = join(CHROME, `RelativeTimestampsPresent${host}CueView.tsx`);
      const hostSrc = readFileSync(hostFile, "utf8");
      expect(hostSrc).toContain("U284 L-BATCH");
      expect(hostSrc).toContain("≠ clock sync invent");
      for (const slice of SLICES) {
        const view = `RelativeTimestampsPresent${host}${slice}CueView`;
        const helper = `formatRelativeTimestampsPresent${host}${slice}CueLabel`;
        expect(hostSrc).toContain(view);
        expect(hostSrc).toContain(helper);
        expect(readFileSync(join(CHROME, `${view}.tsx`), "utf8")).toContain(
          `data-testid="relative-timestamps-present-${host.toLowerCase()}-${slice.toLowerCase()}-cue"`,
        );
        expect(
          readFileSync(
            join(
              CHROME,
              `format-relative-timestamps-present-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label.ts`,
            ),
            "utf8",
          ),
        ).toContain(`export const ${helper}`);
        expect(index).toContain(`from "./${view}"`);
        expect(index).toContain(
          `from "./format-relative-timestamps-present-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label"`,
        );
      }
    }

    expect(
      readFileSync(
        join(CHROME, "format-relative-timestamps-present-present-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Present"');
    expect(
      readFileSync(
        join(CHROME, "format-relative-timestamps-present-active-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Relative"');
    expect(
      readFileSync(
        join(CHROME, "format-relative-timestamps-present-present-present-cue-label.ts"),
        "utf8",
      ),
    ).toContain("formatRelativeTimestampsPresentPresentPresentCueLabel");
  });
});
