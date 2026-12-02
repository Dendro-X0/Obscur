import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("U4 demo-face lab panel depth contract", () => {
  it("design + frontend spec lock lab soak hide · DemoFace lab-soak (HFR1)", () => {
    const design = readText("specs/backend/u4-demo-face-lab-panel-depth-design-2026-11.md");
    const spec = readText("docs/frontend-spec-u4-demo-face-lab-panel-depth.md");
    expect(design).toContain("data-lab-soak-panel");
    expect(design).toContain("DemoFaceHonestyPanel");
    expect(design).toContain("HFR1");
    expect(spec).toContain("data-lab-soak-panel");
    expect(spec).toContain("DemoFaceHonestyPanel is lab-soak");
  });

  it("marks lab soak panels · CSS hides under demo face · DemoFace marked (HFR1)", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    const multiparty = readText("apps/desktop-ui/src/groups/MultipartySyncHonestyPanel.tsx");
    const fileTransfer = readText("apps/desktop-ui/src/private-trust/FileTransferHonestyPanel.tsx");
    const sfu = readText("apps/desktop-ui/src/voice/SfuHonestyPanel.tsx");
    const conference = readText("apps/desktop-ui/src/voice/ConferenceRoomPanel.tsx");
    const media = readText("apps/desktop-ui/src/voice/MediaPartialHonestyPanel.tsx");
    const demo = readText("apps/desktop-ui/src/shell/DemoFaceHonestyPanel.tsx");
    expect(css).toContain('[data-lab-soak-panel="true"]');
    expect(multiparty).toContain('data-lab-soak-panel="true"');
    expect(fileTransfer).toContain('data-lab-soak-panel="true"');
    expect(sfu).toContain('data-lab-soak-panel="true"');
    expect(conference).toContain('data-lab-soak-panel="true"');
    expect(media).toContain('data-lab-soak-panel="true"');
    expect(demo).toContain('data-lab-soak-panel="true"');
  });
});
