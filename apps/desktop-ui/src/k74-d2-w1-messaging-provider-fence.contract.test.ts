/**
 * K74 / #2150 — D2 W1 fence: remaster PrivateTrustHome · MessagingProvider lab residual.
 * Soft L3 invent not claimed · Tor Verified not claimed · live home Pass not claimed · MainShell not claimed.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  K71_D2_NEXT_SUBTRACT_CLASS_ID,
  K71_D2_W1_FENCE_STATUS,
} from "./k71-d2-kill-classes";
import {
  K74_D2_NEXT_SUBTRACT_CLASS_ID,
  K74_REMASTER_CONVERSATION_FACE_OWNER_PATHS,
  K74_W1_MESSAGING_PROVIDER_PATH,
} from "./k74-d2-w1-fence";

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

describe("K74 D2 W1 MessagingProvider fence", () => {
  it("pins design · remaster face · W1 residual · next W4", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k74-d2-w1-messaging-provider-fence-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K74");
    expect(design).toContain("PrivateTrustHome");
    expect(design).toContain("MessagingProvider");
    expect(design).toContain("#2151 K75");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/live home Pass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    // K74 historical next was W4; tip now past K80 → U-BAND.
    expect(K74_D2_NEXT_SUBTRACT_CLASS_ID).toBe("W4");
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
    expect(K71_D2_W1_FENCE_STATUS).toBe("k74-fenced-lab-residual");
  });

  it("pins remaster face owner and W1 residual markers on disk", () => {
    for (const rel of K74_REMASTER_CONVERSATION_FACE_OWNER_PATHS) {
      expect(existsSync(join(REPO_ROOT, rel)), rel).toBe(true);
    }
    expect(existsSync(join(REPO_ROOT, K74_W1_MESSAGING_PROVIDER_PATH))).toBe(true);

    const provider = readFileSync(join(REPO_ROOT, K74_W1_MESSAGING_PROVIDER_PATH), "utf8");
    expect(provider).toContain("MESSAGING_PROVIDER_REMASTER_STRANGER_OWNER");
    expect(provider).toContain("MESSAGING_PROVIDER_LAB_RESIDUAL");
    expect(provider).toContain("K74");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).not.toMatch(/from\s+["'][^"']*MessagingProvider["']/);
    expect(home).not.toMatch(/from\s+["'][^"']*messaging-provider["']/);
  });

  it("remaster product src does not import MessagingProvider", () => {
    const files = collectTsFiles(SRC_ROOT);
    const hits: string[] = [];
    const forbidden = [
      /from\s+["'][^"']*MessagingProvider["']/,
      /from\s+["'][^"']*messaging-provider["']/,
      /import\s*\{[^}]*MessagingProvider[^}]*\}/,
    ];
    const allowHonesty = new Set([
      "k71-d2-kill-classes.ts",
      "k74-d2-w1-fence.ts",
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
