/**
 * camera/live SFU L3 — operator URL live reachability probe.
 * lab.local / loopback ≠ live · ≠ SFU video Pass.
 */

export type SfuLiveOperatorProbeResult = Readonly<{
  ok: boolean;
  live: boolean;
  labOnly: boolean;
  url: string | null;
  detail: string;
  reasonCode: "missing_url" | "lab_only" | "unreachable" | "bad_response" | "ok";
}>;

const LAB_ONLY_HOST = /(?:^|\.)(?:lab\.local|localhost|127\.0\.0\.1)(?::\d+)?$/i;

export const isLabOnlySfuOperatorUrl = (raw: string): boolean => {
  const trimmed = raw.trim();
  if (!trimmed) {
    return false;
  }
  try {
    const host = new URL(trimmed).hostname;
    return LAB_ONLY_HOST.test(host) || host === "sfu.lab.local";
  } catch {
    return /sfu\.lab\.local|localhost|127\.0\.0\.1/i.test(trimmed);
  }
};

export const probeLiveSfuOperator = async (params: Readonly<{
  operatorUrl: string | null | undefined;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
}>): Promise<SfuLiveOperatorProbeResult> => {
  const url = (params.operatorUrl ?? "").trim() || null;
  if (!url) {
    return {
      ok: false,
      live: false,
      labOnly: false,
      url: null,
      detail: "Operator SFU URL missing · live L3 Incomplete · ≠ invent SFU video Pass",
      reasonCode: "missing_url",
    };
  }
  if (isLabOnlySfuOperatorUrl(url)) {
    return {
      ok: false,
      live: false,
      labOnly: true,
      url,
      detail: "Operator URL is lab-only · live L3 Incomplete · ≠ invent SFU video Pass",
      reasonCode: "lab_only",
    };
  }

  const fetchImpl = params.fetchImpl ?? fetch;
  const timeoutMs = params.timeoutMs ?? 4_000;
  try {
    const response = await fetchImpl(url, {
      method: "GET",
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!response.ok) {
      return {
        ok: false,
        live: false,
        labOnly: false,
        url,
        detail: `Live SFU HTTP ${response.status} · Blocked · ≠ invent SFU video Pass`,
        reasonCode: "bad_response",
      };
    }
    return {
      ok: true,
      live: true,
      labOnly: false,
      url,
      detail: "Live SFU operator reachable · ≠ invent SFU video Pass",
      reasonCode: "ok",
    };
  } catch (error) {
    return {
      ok: false,
      live: false,
      labOnly: false,
      url,
      detail:
        `Live SFU unreachable (${error instanceof Error ? error.message : "network"}) · Blocked · ≠ invent SFU video Pass`,
      reasonCode: "unreachable",
    };
  }
};
