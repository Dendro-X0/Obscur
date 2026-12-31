import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(__dirname);
const CHROME = join(ROOT, "private-trust", "chrome");
const STYLES = join(ROOT, "styles.css");
const INDEX = join(CHROME, "index.ts");

const HOSTS = ["Present", "Label", "Active", "Visible", "Shown"] as const;
const SLICES = ["Present", "Label", "Active", "Visible", "Shown"] as const;

describe("U242 composer-pending-busy full deepen L-BATCH chrome contract", () => {
  it("wires five hosts × five deepen slices · CSS · index · first-pack intact · ≠ media upload invent", () => {
    const styles = readFileSync(STYLES, "utf8");
    const index = readFileSync(INDEX, "utf8");
    expect(styles).toContain("U242 — composer-pending-busy full deepen L-BATCH cues");
    expect(styles).toContain(".pt-composer-pending-busy-shown-shown-cue");

    for (const host of HOSTS) {
      const hostFile = join(CHROME, `ComposerPendingBusy${host}CueView.tsx`);
      const hostSrc = readFileSync(hostFile, "utf8");
      expect(hostSrc).toContain("U242 L-BATCH");
      expect(hostSrc).toContain("≠ media upload invent");
      for (const slice of SLICES) {
        const view = `ComposerPendingBusy${host}${slice}CueView`;
        const helper = `formatComposerPendingBusy${host}${slice}CueLabel`;
        expect(hostSrc).toContain(view);
        expect(hostSrc).toContain(helper);
        expect(
          readFileSync(join(CHROME, `${view}.tsx`), "utf8"),
        ).toContain(`data-testid="composer-pending-busy-${host.toLowerCase()}-${slice.toLowerCase()}-cue"`);
        expect(
          readFileSync(
            join(
              CHROME,
              `format-composer-pending-busy-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label.ts`,
            ),
            "utf8",
          ),
        ).toContain(`export const ${helper}`);
        expect(index).toContain(`from "./${view}"`);
        expect(index).toContain(
          `from "./format-composer-pending-busy-${host.toLowerCase()}-${slice.toLowerCase()}-cue-label"`,
        );
      }
    }

    expect(
      readFileSync(
        join(CHROME, "format-composer-pending-busy-present-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Busy"');
    expect(
      readFileSync(
        join(CHROME, "format-composer-pending-busy-active-cue-label.ts"),
        "utf8",
      ),
    ).toContain('return "Staging"');
  });
});
