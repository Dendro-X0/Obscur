import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  NETWORK_PRODUCT_STAGES_STAMP,
  networkProductStageTitle,
} from "./network-product-stages";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("Network product stages · pages not dialogs", () => {
  it("titles product stages", () => {
    expect(NETWORK_PRODUCT_STAGES_STAMP).toBe("nps1");
    expect(networkProductStageTitle("add-contact", "CONNECTIONS")).toBe("ADD CONTACT");
    expect(networkProductStageTitle("share-me", "CONNECTIONS")).toBe("SHARE ME");
    expect(networkProductStageTitle("connection-profile", "CONNECTIONS")).toBe("CONNECTION PROFILE");
    expect(networkProductStageTitle("directory", "CONNECTIONS")).toBe("CONNECTIONS");
  });

  it("wires NetworkDoor + Trust faces for stage layout", () => {
    const network = readText("apps/desktop-ui/src/network/NetworkDoor.tsx");
    expect(network).toContain("productStage");
    expect(network).toContain("NETWORK_PRODUCT_STAGES_STAMP");
    expect(network).toContain("onProductStageChange");
    expect(network).toContain("networkProductStageTitle");
    expect(network).toContain("connection-profile");
    expect(network).toContain("classifyAddPeerInput");
    expect(network).not.toContain('setProductStage("add-contact")');

    const add = readText("apps/desktop-ui/src/trust/TrustAddPeerDialog.tsx");
    expect(add).toContain('layout === "stage"');
    expect(add).toContain("data-layout");
    expect(add).toContain("Back");

    const share = readText("apps/desktop-ui/src/trust/ShareContactDialog.tsx");
    expect(share).toContain('layout === "stage"');
    expect(share).toContain("network-product-stage");

    const profile = readText("apps/desktop-ui/src/donor/ConnectionProfileSurface.tsx");
    expect(profile).toContain('layout === "stage"');
    expect(profile).toContain("connection-profile-stage");

    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain("shareLayout");
    expect(door).toContain("profileLayout");
    expect(door).toContain("showDirectoryRoster");
    expect(door).toContain('layout="dialog"');
    expect(door).not.toContain('open ? "add-contact"');

    const design = readText("specs/backend/network-product-stages-design-2026-12.md");
    expect(design).toContain("L-PAGE-NOT-DIALOG");
    expect(design).toContain("nps1");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".network-product-stage");
    expect(css).toContain("place-items: center");
    expect(css).toContain(".trust-add-peer-stage .trust-add-peer-actions");
    expect(css).toContain("justify-content: center");
  });
});
