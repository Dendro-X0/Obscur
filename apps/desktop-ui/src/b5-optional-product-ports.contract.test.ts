/**
 * B5 — optional product ports (typing · presence · peer wipe · delivered · push).
 * Sync Pass / Tor Verified not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("B5 optional product ports", () => {
  it("pins design · freeze · non-claims", () => {
    const design = readText("specs/backend/b5-optional-product-ports-design-2026-11.md");
    expect(design).toContain("B5");
    expect(design).toContain("ProductSignals");
    expect(design).toContain("peerReceiptEvidence");
    expect(design).not.toMatch(/typing sync\s*\*\*Pass\*\*/i);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    const freeze = readText("specs/backend/backend-done-freeze-design-2026-11.md");
    expect(freeze).toMatch(/\|\s*\*\*B5\*\*.*\*\*Landed/);
  });

  it("wires rust port · engine dm methods · remaster ports · no features dump", () => {
    const rust = readText("packages/libobscur/src/ports/product_signals.rs");
    expect(rust).toContain("ProductSignalsPort");
    expect(rust).toContain("PeerReceiptRequired");
    expect(rust).toContain("wipe_peer_local_thread");

    const invoke = readText("packages/libobscur/src/engine_invoke.rs");
    expect(invoke).toContain("setTyping");
    expect(invoke).toContain("wipePeerLocalThread");
    expect(invoke).toContain("markDeliveredWithPeerReceipt");
    expect(invoke).toContain("registerPushToken");

    const ports = readText("apps/desktop-ui/src/product-signals/ports.ts");
    expect(ports).toContain("ProductSignalsPorts");
    expect(ports).not.toContain("@/app/features");

    const native = readText("apps/desktop-ui/src/product-signals/native-product-signals-ports.ts");
    expect(native).toContain("createNativeProductSignalsPorts");
    expect(native).toContain("markDeliveredWithPeerReceipt");

    const lab = readText("apps/desktop-ui/src/product-signals/lab-product-signals-ports.ts");
    expect(lab).toContain("createLabProductSignalsPorts");
  });
});
