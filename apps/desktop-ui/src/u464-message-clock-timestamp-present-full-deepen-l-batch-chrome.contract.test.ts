import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(__dirname);
const CHROME = join(ROOT, "private-trust", "chrome");
const STYLES = join(ROOT, "styles.css");
const INDEX = join(CHROME, "index.ts");

const HOSTS = ["Present", "Label", "Active", "Visible", "Shown"] as const;
const SLICES = ["Present", "Label", "Active", "Visible", "Shown"] as const;

describe("U464 message-clock-timestamp-present full deepen L-BATCH chrome contract", () => {
  it("wires five hosts × five deepen slices · CSS · index · first-pack intact · ≠ clock sync invent", () => {
    const styles = readFileSync(STYLES, "utf8");
    const index = readFileSync(INDEX, "utf8");
    expect(styles).toContain("U464 — message-clock-timestamp-present full deepen L-BATCH cues");
    expect(styles).toContain(".pt-message-clock-timestamp-present-shown-shown-cue");

    for (const host of HOSTS) {
      const hostFile = join(CHROME, `MessageClockTimestampPresent${host}CueView.tsx`);
      const hostSrc = readFileSync(hostFile, "utf8");
      expect(hostSrc).toContain("U464 L-BATCH");
      expect(hostSrc).toContain("≠ clock sync invent");
      for (const slice of SLICES) {
        const view = `MessageClockTimestampPresent${host}${slice}CueView`;
        const helper = `formatMessageClockTimestampPresent${host}${slice}CueLabel`;
        expect(hostSrc).toContain(view);
        expect(hostSrc).toContain(helper);
        expect(readFileSync(join(CHROME, `${view}.tsx`), "utf8")).toContain(
          `data-testid="message-clock-timestamp-present-${host.toLowerCase()}-${slice.toLowerCase()}-cue"`,
        );
        expect(
          readFileSync(
            join(
              CHROME,
              `format-message-clock-timestamp-present-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label.ts`,
            ),
            "utf8",
          ),
        ).toContain(`export const ${helper}`);
        expect(index).toContain(`from "./${view}"`);
        expect(index).toContain(
          `from "./format-message-clock-timestamp-present-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label"`,
        );
      }
    }

    expect(
      readFileSync(
        join(CHROME, "format-message-clock-timestamp-present-present-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Present"');
    expect(
      readFileSync(
        join(CHROME, "format-message-clock-timestamp-present-active-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Clock"');
  });
});
