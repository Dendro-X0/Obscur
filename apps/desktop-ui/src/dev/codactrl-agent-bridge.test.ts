import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { __test, installCodactrlAgentBridge } from "./codactrl-agent-bridge";

const here = dirname(fileURLToPath(import.meta.url));

describe("remaster codactrl agent bridge", () => {
  it("schema + profile cmds pinned", () => {
    expect(__test.SCHEMA).toBe("obscur.agent.bridge@0.1.0");
    expect(__test.PROFILES_OPEN_WINDOW_CMD).toBe("desktop_open_profile_window");
    expect(__test.PROFILES_LIST_CMD).toBe("desktop_list_profiles");
  });

  it("main.tsx installs bridge in DEV path", () => {
    const main = readFileSync(join(here, "../main.tsx"), "utf8");
    expect(main).toContain("installCodactrlAgentBridge");
  });

  it("install is a no-op outside browser/DEV contract shape", () => {
    expect(() => installCodactrlAgentBridge()).not.toThrow();
  });
});
