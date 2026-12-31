import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(__dirname);
const CHROME = join(ROOT, "private-trust", "chrome");
const STYLES = join(ROOT, "styles.css");
const INDEX = join(CHROME, "index.ts");

const HOSTS = ["Present", "Label", "Active", "Visible", "Shown"] as const;
const SLICES = ["Present", "Label", "Active", "Visible", "Shown"] as const;

describe("U627 message-overflow-open-close-visible full deepen L-BATCH chrome contract", () => {
  it("wires five hosts × five deepen slices · CSS · index · first-pack intact · ≠ delete-for-everyone invent", () => {
    const styles = readFileSync(STYLES, "utf8");
    const index = readFileSync(INDEX, "utf8");
    expect(styles).toContain("U627 — message-overflow-open-close-visible full deepen L-BATCH cues");
    expect(styles).toContain(".pt-message-overflow-open-close-visible-shown-shown-cue");

    for (const host of HOSTS) {
      const hostFile = join(CHROME, `MessageOverflowOpenCloseVisible${host}CueView.tsx`);
      const hostSrc = readFileSync(hostFile, "utf8");
      expect(hostSrc).toContain("U627 L-BATCH");
      expect(hostSrc).toContain("≠ delete-for-everyone invent");
      for (const slice of SLICES) {
        const view = `MessageOverflowOpenCloseVisible${host}${slice}CueView`;
        const helper = `formatMessageOverflowOpenCloseVisible${host}${slice}CueLabel`;
        expect(hostSrc).toContain(view);
        expect(hostSrc).toContain(helper);
        expect(readFileSync(join(CHROME, `${view}.tsx`), "utf8")).toContain(
          `data-testid="message-overflow-open-close-visible-${host.toLowerCase()}-${slice.toLowerCase()}-cue"`,
        );
        expect(
          readFileSync(
            join(
              CHROME,
              `format-message-overflow-open-close-visible-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label.ts`,
            ),
            "utf8",
          ),
        ).toContain(`export const ${helper}`);
        expect(index).toContain(`from "./${view}"`);
        expect(index).toContain(
          `from "./format-message-overflow-open-close-visible-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label"`,
        );
      }
    }

    expect(
      readFileSync(
        join(CHROME, "format-message-overflow-open-close-visible-present-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Present"');
    expect(
      readFileSync(
        join(CHROME, "format-message-overflow-open-close-visible-active-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Visible"');
  });
});
