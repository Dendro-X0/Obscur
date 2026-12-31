import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(__dirname);
const CHROME = join(ROOT, "private-trust", "chrome");
const STYLES = join(ROOT, "styles.css");
const INDEX = join(CHROME, "index.ts");

const HOSTS = ["Present", "Label", "Active", "Visible", "Shown"] as const;
const SLICES = ["Present", "Label", "Active", "Visible", "Shown"] as const;

describe("U269 message-overflow-open-present full deepen L-BATCH chrome contract", () => {
  it("wires five hosts × five deepen slices · CSS · index · PresentPresentPresent · first-pack intact · ≠ delete-for-everyone invent", () => {
    const styles = readFileSync(STYLES, "utf8");
    const index = readFileSync(INDEX, "utf8");
    expect(styles).toContain("U269 — message-overflow-open-present full deepen L-BATCH cues");
    expect(styles).toContain(".pt-message-overflow-open-present-shown-shown-cue");
    expect(styles).toContain(".pt-message-overflow-open-present-present-present-cue");

    for (const host of HOSTS) {
      const hostFile = join(CHROME, `MessageOverflowOpenPresent${host}CueView.tsx`);
      const hostSrc = readFileSync(hostFile, "utf8");
      expect(hostSrc).toContain("U269 L-BATCH");
      expect(hostSrc).toContain("≠ delete-for-everyone invent");
      for (const slice of SLICES) {
        const view = `MessageOverflowOpenPresent${host}${slice}CueView`;
        const helper = `formatMessageOverflowOpenPresent${host}${slice}CueLabel`;
        expect(hostSrc).toContain(view);
        expect(hostSrc).toContain(helper);
        expect(readFileSync(join(CHROME, `${view}.tsx`), "utf8")).toContain(
          `data-testid="message-overflow-open-present-${host.toLowerCase()}-${slice.toLowerCase()}-cue"`,
        );
        expect(
          readFileSync(
            join(
              CHROME,
              `format-message-overflow-open-present-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label.ts`,
            ),
            "utf8",
          ),
        ).toContain(`export const ${helper}`);
        expect(index).toContain(`from "./${view}"`);
        expect(index).toContain(
          `from "./format-message-overflow-open-present-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label"`,
        );
      }
    }

    expect(
      readFileSync(
        join(CHROME, "format-message-overflow-open-present-present-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Present"');
    expect(
      readFileSync(
        join(CHROME, "format-message-overflow-open-present-active-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Menu"');
    expect(
      readFileSync(
        join(CHROME, "format-message-overflow-open-present-present-present-cue-label.ts"),
        "utf8",
      ),
    ).toContain("formatMessageOverflowOpenPresentPresentPresentCueLabel");
  });
});
