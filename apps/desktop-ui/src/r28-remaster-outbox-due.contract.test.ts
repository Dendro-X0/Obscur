import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R28 remaster outbox due (read-only)", () => {
  it("pins design · Soft L3 Fixed / delivered not claimed", () => {
    const design = readText(
      "specs/backend/r28-remaster-outbox-due-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r28-remaster-outbox-due.md");
    expect(design).toContain("OutboxDuePorts");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/delivered\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-outbox-due");
    expect(spec).toContain("settings-outbox-due-list");
  });

  it("wires prefer-native ports without PWA dump or delivered invent", () => {
    const native = readText(
      "apps/desktop-ui/src/settings/native-outbox-due-ports.ts",
    );
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const app = readText("apps/desktop-ui/src/App.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(native).toContain("buildDmListOutboxDueRequest");
    expect(door).toContain("outboxDuePorts");
    expect(door).toContain("settings-outbox-due");
    expect(door).toContain("delivered invent not claimed");
    expect(door).not.toContain("@/app/features");
    expect(app).toContain("resolveDesktopUiOutboxDuePorts");
    expect(app).toContain("outboxDuePorts={resolvedOutboxDue.ports}");
    expect(home).toContain("outboxDuePorts");
    expect(home).not.toContain("@/app/features");
  });
});
