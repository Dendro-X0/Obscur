import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  advanceTorConnectionAssist,
  parseTorAssistStep,
  readTorAssistStep,
  writeTorAssistStep,
} from "./tor-connection-assist";

describe("tor-connection-assist (R6k)", () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
      dispatchEvent: vi.fn(),
    });
  });

  it("advances idle → obfs4 → snowflake → prompt_import → restart", () => {
    const first = advanceTorConnectionAssist("idle");
    expect(first.nextStep).toBe("obfs4");
    expect(first.bridges?.source).toBe("obfs4");
    expect(first.honesty).toContain("≠ Tor Verified");
    expect(first.suggestAdvanced).toBe(false);

    const second = advanceTorConnectionAssist("obfs4");
    expect(second.nextStep).toBe("snowflake");
    expect(second.bridges?.source).toBe("snowflake");

    const third = advanceTorConnectionAssist("snowflake");
    expect(third.nextStep).toBe("prompt_import");
    expect(third.bridges).toBeUndefined();
    expect(third.suggestAdvanced).toBe(true);
    expect(third.honesty).toContain("Import");

    const fourth = advanceTorConnectionAssist("prompt_import");
    expect(fourth.nextStep).toBe("obfs4");
    expect(fourth.bridges?.source).toBe("obfs4");
  });

  it("persists assist step in residue", () => {
    expect(parseTorAssistStep(undefined)).toBe("idle");
    const profileId = `r6k-${Date.now()}`;
    expect(readTorAssistStep(profileId)).toBe("idle");
    expect(writeTorAssistStep(profileId, "snowflake")).toBe("snowflake");
    expect(readTorAssistStep(profileId)).toBe("snowflake");
  });
});
