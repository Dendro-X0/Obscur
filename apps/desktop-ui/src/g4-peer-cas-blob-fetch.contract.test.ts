import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("G4 peer CAS blob fetch", () => {
  it("pins design · ports · fetch plane · Home Fetch · no features dump", () => {
    const design = readText("specs/backend/g4-peer-cas-blob-fetch-design-2026-11.md");
    const ports = readText("apps/desktop-ui/src/quarantine/ports.ts");
    const cas = readText("apps/desktop-ui/src/private-trust/cas-blob-ports.ts");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const bubble = readText("apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx");

    expect(design).toContain("verify:g4-cas");
    expect(design).toContain("L-HASH-VERIFY");
    expect(design).toContain("peerBlobCasClaimable");
    expect(design).not.toMatch(/Matrix mxc.*\*\*Pass\*\*/i);

    expect(ports).toContain("hasItem");
    expect(ports).toContain("readBytesById");

    expect(cas).toContain("fetchPeerCasBlobIntoQuarantine");
    expect(cas).toContain("createMemoryCasBlobBus");
    expect(cas).toContain("CasBlobTransport");
    expect(cas).not.toMatch(/from\s+["']@\/app\/features/);

    expect(home).toContain("casBlobTransport");
    expect(home).toContain("fetchPeerCasBlobIntoQuarantine");
    expect(home).toContain("onFetchCasBlob");
    expect(home).not.toMatch(/from\s+["']@\/app\/features/);

    expect(bubble).toContain("message-cas-fetch");
    expect(bubble).toContain("attachmentChip");
  });
});
