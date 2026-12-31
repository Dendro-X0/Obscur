import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(__dirname);
const CHROME = join(ROOT, "private-trust", "chrome");
const STYLES = join(ROOT, "styles.css");
const INDEX = join(CHROME, "index.ts");

const HOSTS = ["Present", "Label", "Active", "Visible", "Shown"] as const;
const SLICES = ["Present", "Label", "Active", "Visible", "Shown"] as const;

describe("U241 composer-pending-flush full deepen L-BATCH chrome contract", () => {
  it("wires five hosts × five deepen slices · CSS · index · first-pack intact · ≠ media upload invent", () => {
    const styles = readFileSync(STYLES, "utf8");
    const index = readFileSync(INDEX, "utf8");
    expect(styles).toContain("U241 — composer-pending-flush full deepen L-BATCH cues");
    expect(styles).toContain(".pt-composer-pending-flush-shown-shown-cue");

    for (const host of HOSTS) {
      const hostFile = join(CHROME, `ComposerPendingFlush${host}CueView.tsx`);
      const hostSrc = readFileSync(hostFile, "utf8");
      expect(hostSrc).toContain("U241 L-BATCH");
      expect(hostSrc).toContain("≠ media upload invent");
      for (const slice of SLICES) {
        const view = `ComposerPendingFlush${host}${slice}CueView`;
        const helper = `formatComposerPendingFlush${host}${slice}CueLabel`;
        expect(hostSrc).toContain(view);
        expect(hostSrc).toContain(helper);
        expect(
          readFileSync(join(CHROME, `${view}.tsx`), "utf8"),
        ).toContain(`data-testid="composer-pending-flush-${host.toLowerCase()}-${slice.toLowerCase()}-cue"`);
        expect(
          readFileSync(
            join(
              CHROME,
              `format-composer-pending-flush-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label.ts`,
            ),
            "utf8",
          ),
        ).toContain(`export const ${helper}`);
        expect(index).toContain(`from "./${view}"`);
        expect(index).toContain(
          `from "./format-composer-pending-flush-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label"`,
        );
      }
    }

    expect(
      readFileSync(
        join(CHROME, "format-composer-pending-flush-present-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Flush"');
    expect(
      readFileSync(
        join(CHROME, "format-composer-pending-flush-active-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Clear"');
  });
});
