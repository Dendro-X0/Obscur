import { describe, expect, it } from "vitest";
import { classifyMatrixAuthPath } from "../dual-login-product-path-tip";
import { matrixLoginPassword } from "./matrix-cs-client";

describe("dual_login product path", () => {
  it("classifies password as dual-capable and token as single-session", () => {
    expect(classifyMatrixAuthPath({ password: "x" })).toBe("password_dual_capable");
    expect(classifyMatrixAuthPath({ accessToken: "tok" })).toBe("token_single_session");
    expect(classifyMatrixAuthPath({})).toBe("none");
  });

  it("password login twice can mint two device ids (mock HS · ≠ live Pass)", async () => {
    let n = 0;
    const fetchImpl: typeof fetch = async () => {
      n += 1;
      const deviceId = `DEV${n}`;
      return new Response(
        JSON.stringify({
          access_token: `tok-${deviceId}`,
          user_id: "@alice:example.org",
          device_id: deviceId,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    };

    const a = await matrixLoginPassword({
      homeserverUrl: "https://example.org",
      userId: "@alice:example.org",
      password: "secret",
      fetchImpl,
    });
    const b = await matrixLoginPassword({
      homeserverUrl: "https://example.org",
      userId: "@alice:example.org",
      password: "secret",
      fetchImpl,
    });

    expect(a.deviceId).toBe("DEV1");
    expect(b.deviceId).toBe("DEV2");
    expect(a.deviceId).not.toBe(b.deviceId);
  });
});
