import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(__dirname);
const CHROME = join(ROOT, "private-trust", "chrome");
const STYLES = join(ROOT, "styles.css");
const INDEX = join(CHROME, "index.ts");

const HOSTS = ["Present", "Label", "Active", "Visible", "Shown"] as const;
const SLICES = ["Present", "Label", "Active", "Visible", "Shown"] as const;

describe("U616 reaction-picker-open-busy-active full deepen L-BATCH chrome contract", () => {
  it("wires five hosts × five deepen slices · CSS · index · first-pack intact · ≠ reaction sync invent", () => {
    const styles = readFileSync(STYLES, "utf8");
    const index = readFileSync(INDEX, "utf8");
    expect(styles).toContain("U616 — reaction-picker-open-busy-active full deepen L-BATCH cues");
    expect(styles).toContain(".pt-reaction-picker-open-busy-active-shown-shown-cue");

    for (const host of HOSTS) {
      const hostFile = join(CHROME, `ReactionPickerOpenBusyActive${host}CueView.tsx`);
      const hostSrc = readFileSync(hostFile, "utf8");
      expect(hostSrc).toContain("U616 L-BATCH");
      expect(hostSrc).toContain("≠ reaction sync invent");
      for (const slice of SLICES) {
        const view = `ReactionPickerOpenBusyActive${host}${slice}CueView`;
        const helper = `formatReactionPickerOpenBusyActive${host}${slice}CueLabel`;
        expect(hostSrc).toContain(view);
        expect(hostSrc).toContain(helper);
        expect(readFileSync(join(CHROME, `${view}.tsx`), "utf8")).toContain(
          `data-testid="reaction-picker-open-busy-active-${host.toLowerCase()}-${slice.toLowerCase()}-cue"`,
        );
        expect(
          readFileSync(
            join(
              CHROME,
              `format-reaction-picker-open-busy-active-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label.ts`,
            ),
            "utf8",
          ),
        ).toContain(`export const ${helper}`);
        expect(index).toContain(`from "./${view}"`);
        expect(index).toContain(
          `from "./format-reaction-picker-open-busy-active-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label"`,
        );
      }
    }

    expect(
      readFileSync(
        join(CHROME, "format-reaction-picker-open-busy-active-present-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Present"');
    expect(
      readFileSync(
        join(CHROME, "format-reaction-picker-open-busy-active-active-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Busy"');
  });
});
