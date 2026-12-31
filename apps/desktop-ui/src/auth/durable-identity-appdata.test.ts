import { describe, expect, it } from "vitest";
import { createMemoryAppDataFs } from "../quarantine/appdata-fs";
import {
  durableIdentityRelativePath,
  mirrorViteIdentityRecordDurable,
  parseDurableIdentityRecord,
  PP1_CONTINUITY_PASS_INVENT,
  PP1_DURABLE_IDENTITY,
  PP1_GA_CLAIMABLE_INVENT,
  PP1_PASS_INVENT,
  PP1_SOFT_L3_INVENT,
  PP1_STAMP,
  readViteIdentityRecordDurable,
} from "./durable-identity-appdata";

describe("PP1 · durable identity AppData sidecar", () => {
  it("pins invent false · path shape", () => {
    expect(PP1_DURABLE_IDENTITY).toBe(true);
    expect(PP1_PASS_INVENT).toBe(false);
    expect(PP1_CONTINUITY_PASS_INVENT).toBe(false);
    expect(PP1_SOFT_L3_INVENT).toBe(false);
    expect(PP1_GA_CLAIMABLE_INVENT).toBe(false);
    expect(PP1_STAMP).toBe("pp1");
    expect(durableIdentityRelativePath("alice")).toBe(
      "profiles/alice/identity.record.json",
    );
    expect(parseDurableIdentityRecord({
      encryptedPrivateKey: "blob",
      publicKeyHex: "ab".repeat(32),
    })?.publicKeyHex).toBe("ab".repeat(32));
  });

  it("mirrors and reads AppData sidecar", async () => {
    const fs = createMemoryAppDataFs();
    const envelope =
      '{"v":2,"alg":"Argon2id/AES-256-GCM","m":65536,"t":3,"p":4,"saltB64":"x","ivB64":"y","ciphertextB64":"z"}';
    const record = {
      encryptedPrivateKey: envelope,
      publicKeyHex: "cd".repeat(32),
      username: "tester",
    };
    const write = await mirrorViteIdentityRecordDurable("default", record, fs);
    expect(write.durable).toBe(true);
    expect(write.path).toBe("profiles/default/identity.record.json");

    const read = await readViteIdentityRecordDurable("default", fs);
    expect(read.durableHit).toBe(true);
    expect(read.record?.encryptedPrivateKey).toBe(envelope);
    expect(read.record?.username).toBe("tester");
  });

  it("refuses mirroring passwordless sentinel into AppData", async () => {
    const fs = createMemoryAppDataFs();
    const write = await mirrorViteIdentityRecordDurable("default", {
      encryptedPrivateKey: "__obscur_native_only__",
      publicKeyHex: "cd".repeat(32),
    }, fs);
    expect(write.durable).toBe(false);
    expect(write.reason).toBe("refuse_non_passphrase_mirror");
  });
});
