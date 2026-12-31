import { describe, expect, it } from "vitest";
import {
  buildFriendCodeFromSuffix,
  extractFriendCodeSuffix,
  FRIEND_CODE_PREFIX,
  FRIEND_CODE_SUFFIX_LENGTH,
  generateRandomFriendCode,
  isCanonicalFriendCode,
  normalizeFriendCodeSuffixInput,
} from "./friend-code-format";

describe("friend-code-format (short human codes)", () => {
  it("builds OBSCUR- + 6-char suffix", () => {
    expect(buildFriendCodeFromSuffix("pl5tkj")).toBe("OBSCUR-PL5TKJ");
    expect(extractFriendCodeSuffix("OBSCUR-PL5TKJ")).toBe("PL5TKJ");
    expect(normalizeFriendCodeSuffixInput("obscur-ab12cd")).toBe("AB12CD");
    expect(isCanonicalFriendCode("OBSCUR-PL5TKJ")).toBe(true);
    expect(isCanonicalFriendCode("OB2-toolong")).toBe(false);
  });

  it("generates short codes people can type", () => {
    const code = generateRandomFriendCode();
    expect(code.startsWith(`${FRIEND_CODE_PREFIX}-`)).toBe(true);
    expect(extractFriendCodeSuffix(code)).toHaveLength(FRIEND_CODE_SUFFIX_LENGTH);
    expect(code.length).toBeLessThanOrEqual(FRIEND_CODE_PREFIX.length + 1 + FRIEND_CODE_SUFFIX_LENGTH);
    expect(isCanonicalFriendCode(code)).toBe(true);
  });
});
