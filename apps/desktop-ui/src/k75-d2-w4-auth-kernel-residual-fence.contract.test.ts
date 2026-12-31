/**
 * K75 / #2151 — D2 W4 fence: remaster Auth/Session stores · auth-kernel lab residual.
 * Soft L3 invent not claimed · Tor Verified not claimed · live home Pass not claimed · MainShell not claimed.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  K71_D2_NEXT_SUBTRACT_CLASS_ID,
  K71_D2_W4_FENCE_STATUS,
} from "./k71-d2-kill-classes";
import {
  K75_D2_NEXT_SUBTRACT_CLASS_ID,
  K75_REMASTER_AUTH_OWNER_PATHS,
  K75_W4_AUTH_KERNEL_RESIDUAL_PATHS,
} from "./k75-d2-w4-fence";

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

describe("K75 D2 W4 auth-kernel residual fence", () => {
  it("pins design · remaster auth · W4 residual · next W5", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k75-d2-w4-auth-kernel-residual-fence-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K75");
    expect(design).toContain("AuthStorePorts");
    expect(design).toContain("SessionStorePorts");
    expect(design).toContain("auth-kernel");
    expect(design).toContain("#2152 K76");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/live home Pass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    expect(K75_D2_NEXT_SUBTRACT_CLASS_ID).toBe("W5");
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
    expect(K71_D2_W4_FENCE_STATUS).toBe("k75-fenced-lab-residual");
  });

  it("pins remaster auth owner and W4 residual markers on disk", () => {
    for (const rel of K75_REMASTER_AUTH_OWNER_PATHS) {
      expect(existsSync(join(REPO_ROOT, rel)), rel).toBe(true);
    }
    for (const rel of K75_W4_AUTH_KERNEL_RESIDUAL_PATHS) {
      expect(existsSync(join(REPO_ROOT, rel)), rel).toBe(true);
      const text = readFileSync(join(REPO_ROOT, rel), "utf8");
      expect(text).toContain("REMASTER_STRANGER_OWNER");
      expect(text).toContain("LAB_RESIDUAL");
      expect(text).toContain("K75");
    }

    const authStore = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/auth/auth-store-ports.ts"),
      "utf8",
    );
    expect(authStore).not.toContain("auth-kernel-boot-owner");
    expect(authStore).not.toContain("AuthKernelProvider");
  });

  it("remaster product src does not import auth-kernel modules", () => {
    const files = collectTsFiles(SRC_ROOT);
    const hits: string[] = [];
    const forbidden = [
      /from\s+["'][^"']*auth-kernel["']/,
      /from\s+["'][^"']*auth-kernel\//,
      /import\s*\{[^}]*AuthKernelProvider[^}]*\}/,
      /import\s*\{[^}]*useAuthKernelSurfaceActions[^}]*\}/,
    ];
    const allowHonesty = new Set([
      "k71-d2-kill-classes.ts",
      "k75-d2-w4-fence.ts",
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
