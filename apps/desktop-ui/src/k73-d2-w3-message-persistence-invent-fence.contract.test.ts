/**
 * K73 / #2149 — D2 W3 fence: remaster DmStore durability · PWA persistence invent lab residual.
 * Soft L3 invent not claimed · Tor Verified not claimed · live home Pass not claimed · MainShell not claimed.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  K71_D2_NEXT_SUBTRACT_CLASS_ID,
  K71_D2_W3_FENCE_STATUS,
} from "./k71-d2-kill-classes";
import {
  K73_D2_NEXT_SUBTRACT_CLASS_ID,
  K73_REMASTER_DM_DURABILITY_OWNER_PATHS,
  K73_W3_PERSISTENCE_INVENT_PATHS,
} from "./k73-d2-w3-fence";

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

describe("K73 D2 W3 message persistence invent fence", () => {
  it("pins design · remaster durability · W3 residual · next W1", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k73-d2-w3-message-persistence-invent-fence-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K73");
    expect(design).toContain("DmStorePorts");
    expect(design).toContain("message-queue");
    expect(design).toContain("message-persistence-service");
    expect(design).toContain("#2150 K74");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/live home Pass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    // K73 historical next was W1; tip now past K80 → U-BAND.
    expect(K73_D2_NEXT_SUBTRACT_CLASS_ID).toBe("W1");
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
    expect(K71_D2_W3_FENCE_STATUS).toBe("k73-fenced-lab-residual");
  });

  it("pins remaster durability owner and W3 residual markers on disk", () => {
    for (const rel of K73_REMASTER_DM_DURABILITY_OWNER_PATHS) {
      expect(existsSync(join(REPO_ROOT, rel)), rel).toBe(true);
    }
    for (const rel of K73_W3_PERSISTENCE_INVENT_PATHS) {
      expect(existsSync(join(REPO_ROOT, rel)), rel).toBe(true);
      const text = readFileSync(join(REPO_ROOT, rel), "utf8");
      expect(text).toContain("REMASTER_STRANGER_OWNER");
      expect(text).toContain("LAB_RESIDUAL");
      expect(text).toContain("K73");
    }

    const dmStore = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/messaging/dm-store-ports.ts"),
      "utf8",
    );
    expect(dmStore).toContain("insertMessage");
    expect(dmStore).not.toContain("message-persistence-service");
    expect(dmStore).not.toContain("message-queue");
  });

  it("remaster product src does not import W3 persistence invent modules", () => {
    const files = collectTsFiles(SRC_ROOT);
    const hits: string[] = [];
    const forbidden = [
      /from\s+["'][^"']*message-persistence-service["']/,
      /from\s+["'][^"']*message-queue["']/,
      /from\s+["'][^"']*messaging-chat-state-ui-mirror["']/,
      /import\s*\{[^}]*messagingChatStateUiMirror[^}]*\}/,
    ];
    const allowHonesty = new Set([
      "k71-d2-kill-classes.ts",
      "k72-d2-w2-fence.ts",
      "k73-d2-w3-fence.ts",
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
