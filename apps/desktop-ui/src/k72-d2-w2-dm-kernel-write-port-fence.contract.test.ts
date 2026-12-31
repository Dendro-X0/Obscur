/**
 * K72 / #2148 — D2 W2 fence: remaster-only send owner · write-port lab residual.
 * Soft L3 invent not claimed · Tor Verified not claimed · live home Pass not claimed · MainShell not claimed.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  K71_D2_NEXT_SUBTRACT_CLASS_ID,
  K71_D2_W2_FENCE_STATUS,
} from "./k71-d2-kill-classes";
import {
  K72_D2_NEXT_SUBTRACT_CLASS_ID,
  K72_REMASTER_DM_SEND_OWNER_PATHS,
  K72_W2_LAB_RESIDUAL_CALLER_PATHS,
  K72_W2_WRITE_PORT_PATH,
} from "./k72-d2-w2-fence";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const SRC_ROOT = HERE;

const collectTsFiles = (dir: string, out: string[] = []): string[] => {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.endsWith(".contract.test.ts")) {
      continue;
    }
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      collectTsFiles(full, out);
      continue;
    }
    if (/\.(ts|tsx)$/.test(name) && !name.endsWith(".test.ts") && !name.endsWith(".test.tsx")) {
      out.push(full);
    }
  }
  return out;
};

describe("K72 D2 W2 dm-kernel write-port fence", () => {
  it("pins design · remaster owner · W2 residual · next W3", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k72-d2-w2-dm-kernel-write-port-fence-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K72");
    expect(design).toContain("DmStorePorts");
    expect(design).toContain("wireT3SendOutbox");
    expect(design).toContain("dm-kernel-write-port");
    expect(design).toContain("#2149 K73");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/live home Pass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    // K72 historical next was W3; tip now past K80 → U-BAND.
    expect(K72_D2_NEXT_SUBTRACT_CLASS_ID).toBe("W3");
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
    expect(K71_D2_W2_FENCE_STATUS).toBe("k72-fenced-lab-residual");
  });

  it("pins remaster send owner files and W2 residual callers on disk", () => {
    for (const rel of K72_REMASTER_DM_SEND_OWNER_PATHS) {
      expect(existsSync(join(REPO_ROOT, rel)), rel).toBe(true);
    }
    expect(existsSync(join(REPO_ROOT, K72_W2_WRITE_PORT_PATH))).toBe(true);
    for (const rel of K72_W2_LAB_RESIDUAL_CALLER_PATHS) {
      expect(existsSync(join(REPO_ROOT, rel)), rel).toBe(true);
    }

    const writePort = readFileSync(join(REPO_ROOT, K72_W2_WRITE_PORT_PATH), "utf8");
    expect(writePort).toContain("DM_KERNEL_WRITE_PORT_REMASTER_STRANGER_OWNER");
    expect(writePort).toContain("false");
    expect(writePort).toContain("DM_KERNEL_WRITE_PORT_LAB_RESIDUAL");
    expect(writePort).toContain("K72");

    const dmStore = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/messaging/dm-store-ports.ts"),
      "utf8",
    );
    expect(dmStore).toContain("insertMessage");
    expect(dmStore).toContain("enqueueOutbox");
    expect(dmStore).not.toContain("dm-kernel-write-port");
  });

  it("remaster product src does not import dm-kernel write APIs", () => {
    const files = collectTsFiles(SRC_ROOT);
    const hits: string[] = [];
    /** Import shapes only — inventory/fence honesty strings allowed. */
    const forbidden = [
      /from\s+["'][^"']*dm-kernel-write-port["']/,
      /import\s*\{[^}]*(writeDmKernelMessage|writeDmKernelConversation)[^}]*\}/,
    ];
    const allowHonesty = new Set([
      "k71-d2-kill-classes.ts",
      "k72-d2-w2-fence.ts",
    ]);
    for (const file of files) {
      const rel = relative(SRC_ROOT, file).replace(/\\/g, "/");
      if (allowHonesty.has(rel.split("/").pop() ?? "")) {
        continue;
      }
      const text = readFileSync(file, "utf8");
      for (const re of forbidden) {
        if (re.test(text)) {
          hits.push(rel);
          break;
        }
      }
    }
    expect(hits).toEqual([]);
  });
});
