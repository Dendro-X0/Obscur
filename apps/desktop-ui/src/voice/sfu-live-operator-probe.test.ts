import { describe, expect, it, vi } from "vitest";
import {
  isLabOnlySfuOperatorUrl,
  probeLiveSfuOperator,
} from "./sfu-live-operator-probe";

describe("sfu-live-operator-probe", () => {
  it("treats lab.local / loopback as not live", () => {
    expect(isLabOnlySfuOperatorUrl("https://sfu.lab.local")).toBe(true);
    expect(isLabOnlySfuOperatorUrl("http://localhost:8080")).toBe(true);
    expect(isLabOnlySfuOperatorUrl("http://127.0.0.1:9000")).toBe(true);
    expect(isLabOnlySfuOperatorUrl("https://sfu.operator.example")).toBe(false);
  });

  it("Incomplete when URL missing", async () => {
    const result = await probeLiveSfuOperator({ operatorUrl: null });
    expect(result.live).toBe(false);
    expect(result.reasonCode).toBe("missing_url");
  });

  it("Incomplete for lab-only URL without fetch", async () => {
    const fetchImpl = vi.fn();
    const result = await probeLiveSfuOperator({
      operatorUrl: "https://sfu.lab.local",
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });
    expect(result.labOnly).toBe(true);
    expect(result.live).toBe(false);
    expect(result.reasonCode).toBe("lab_only");
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("live ok on healthy non-lab response", async () => {
    const fetchImpl = vi.fn(async () => new Response("ok", { status: 200 }));
    const result = await probeLiveSfuOperator({
      operatorUrl: "https://sfu.operator.example/health",
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });
    expect(result.live).toBe(true);
    expect(result.ok).toBe(true);
    expect(result.reasonCode).toBe("ok");
  });

  it("Blocked on unreachable non-lab URL", async () => {
    const fetchImpl = vi.fn(async () => {
      throw new Error("ECONNREFUSED");
    });
    const result = await probeLiveSfuOperator({
      operatorUrl: "https://sfu.operator.example",
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });
    expect(result.live).toBe(false);
    expect(result.reasonCode).toBe("unreachable");
  });
});
