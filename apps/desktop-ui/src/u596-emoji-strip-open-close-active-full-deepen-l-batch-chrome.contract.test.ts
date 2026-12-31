import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(__dirname);
const CHROME = join(ROOT, "private-trust", "chrome");
const STYLES = join(ROOT, "styles.css");
const INDEX = join(CHROME, "index.ts");

const HOSTS = ["Present", "Label", "Active", "Visible", "Shown"] as const;
const SLICES = ["Present", "Label", "Active", "Visible", "Shown"] as const;

describe("U596 emoji-strip-open-close-active full deepen L-BATCH chrome contract", () => {
  it("wires five hosts × five deepen slices · CSS · index · first-pack intact · ≠ emoji-picker invent", () => {
    const styles = readFileSync(STYLES, "utf8");
    const index = readFileSync(INDEX, "utf8");
    expect(styles).toContain("U596 — emoji-strip-open-close-active full deepen L-BATCH cues");
    expect(styles).toContain(".pt-emoji-strip-open-close-active-shown-shown-cue");

    for (const host of HOSTS) {
      const hostFile = join(CHROME, `EmojiStripOpenCloseActive${host}CueView.tsx`);
      const hostSrc = readFileSync(hostFile, "utf8");
      expect(hostSrc).toContain("U596 L-BATCH");
      expect(hostSrc).toContain("≠ emoji-picker invent");
      for (const slice of SLICES) {
        const view = `EmojiStripOpenCloseActive${host}${slice}CueView`;
        const helper = `formatEmojiStripOpenCloseActive${host}${slice}CueLabel`;
        expect(hostSrc).toContain(view);
        expect(hostSrc).toContain(helper);
        expect(readFileSync(join(CHROME, `${view}.tsx`), "utf8")).toContain(
          `data-testid="emoji-strip-open-close-active-${host.toLowerCase()}-${slice.toLowerCase()}-cue"`,
        );
        expect(
          readFileSync(
            join(
              CHROME,
              `format-emoji-strip-open-close-active-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label.ts`,
            ),
            "utf8",
          ),
        ).toContain(`export const ${helper}`);
        expect(index).toContain(`from "./${view}"`);
        expect(index).toContain(
          `from "./format-emoji-strip-open-close-active-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label"`,
        );
      }
    }

    expect(
      readFileSync(
        join(CHROME, "format-emoji-strip-open-close-active-present-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Present"');
    expect(
      readFileSync(
        join(CHROME, "format-emoji-strip-open-close-active-active-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Close"');
  });
});
