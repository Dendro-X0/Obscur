import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R30 remaster outbox retry", () => {
  it("pins design · Soft L3 Fixed / delivered not claimed", () => {
    const design = readText(
      "specs/backend/r30-remaster-outbox-retry-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r30-remaster-outbox-retry.md");
    expect(design).toContain("OutboxDuePorts");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/delivered\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-outbox-due-refresh");
    expect(spec).toContain("settings-outbox-due-retry");
    expect(spec).toContain("settings-outbox-due-drop");
  });

  it("wires bump/remove without PWA dump or delivered invent", () => {
    const native = readText(
      "apps/desktop-ui/src/settings/native-outbox-due-ports.ts",
    );
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(native).toContain("buildDmBumpOutboxAttemptRequest");
    expect(native).toContain("buildDmRemoveOutboxRequest");
    expect(door).toContain("settings-outbox-due-refresh");
    expect(door).toContain("settings-outbox-due-retry");
    expect(door).toContain("settings-outbox-due-drop");
    expect(door).toContain("delivered invent not claimed");
    expect(door).not.toContain("@/app/features");
  });
});
