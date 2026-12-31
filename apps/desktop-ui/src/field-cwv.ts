/**
 * CWV1 — field-shaped Core Web Vitals collectors (remaster).
 * LCP · INP · CLS via PerformanceObserver · session buffer on window.__obscurFieldCwv.
 * ≠ invent CrUX field Pass · ≠ Soft L3 · ≠ MainShell · ≠ N1/N2 Pass.
 */

export const CWV1_VISUAL_STAMP = "cwv1" as const;

/** web.dev good thresholds (stable Core Web Vitals). */
export const CWV_GOOD_LCP_MS = 2500;
export const CWV_GOOD_INP_MS = 200;
export const CWV_GOOD_CLS = 0.1;

export type FieldCwvMetricName = "LCP" | "INP" | "CLS" | "FCP" | "TTFB";

export type FieldCwvSample = Readonly<{
  name: FieldCwvMetricName;
  value: number;
  rating: "good" | "needs-improvement" | "poor";
  atMs: number;
}>;

export type FieldCwvSnapshot = Readonly<{
  stamp: typeof CWV1_VISUAL_STAMP;
  startedAtMs: number;
  samples: ReadonlyArray<FieldCwvSample>;
  latest: Partial<Record<FieldCwvMetricName, FieldCwvSample>>;
}>;

declare global {
  interface Window {
    __obscurFieldCwv?: FieldCwvSnapshot;
  }
}

export const rateLcp = (ms: number): FieldCwvSample["rating"] => (
  ms <= CWV_GOOD_LCP_MS ? "good" : ms <= 4000 ? "needs-improvement" : "poor"
);

export const rateInp = (ms: number): FieldCwvSample["rating"] => (
  ms <= CWV_GOOD_INP_MS ? "good" : ms <= 500 ? "needs-improvement" : "poor"
);

export const rateCls = (value: number): FieldCwvSample["rating"] => (
  value <= CWV_GOOD_CLS ? "good" : value <= 0.25 ? "needs-improvement" : "poor"
);

export const evaluateCoreGood = (
  latest: Partial<Record<FieldCwvMetricName, FieldCwvSample>>,
): boolean => (
  latest.LCP?.rating === "good"
  && latest.INP?.rating === "good"
  && latest.CLS?.rating === "good"
);

const pushSample = (
  state: { samples: FieldCwvSample[]; latest: Partial<Record<FieldCwvMetricName, FieldCwvSample>> },
  sample: FieldCwvSample,
): void => {
  state.samples.push(sample);
  state.latest[sample.name] = sample;
  if (typeof window !== "undefined") {
    const prev = window.__obscurFieldCwv;
    window.__obscurFieldCwv = {
      stamp: CWV1_VISUAL_STAMP,
      startedAtMs: prev?.startedAtMs ?? sample.atMs,
      samples: [...state.samples],
      latest: { ...state.latest },
    };
  }
};

/**
 * Start field-shaped CWV observers. Safe to call once at boot.
 * No network beacon this tip — buffer only.
 */
export const startFieldCwvCollection = (): (() => void) => {
  if (typeof window === "undefined" || typeof PerformanceObserver === "undefined") {
    return () => undefined;
  }

  const startedAtMs = performance.now();
  const state = {
    samples: [] as FieldCwvSample[],
    latest: {} as Partial<Record<FieldCwvMetricName, FieldCwvSample>>,
  };
  window.__obscurFieldCwv = {
    stamp: CWV1_VISUAL_STAMP,
    startedAtMs,
    samples: [],
    latest: {},
  };

  const observers: PerformanceObserver[] = [];
  let clsValue = 0;

  try {
    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const last = entries[entries.length - 1] as PerformanceEntry & { startTime?: number };
      if (!last) {
        return;
      }
      const value = last.startTime;
      pushSample(state, {
        name: "LCP",
        value,
        rating: rateLcp(value),
        atMs: performance.now(),
      });
    });
    lcpObserver.observe({ type: "largest-contentful-paint", buffered: true } as PerformanceObserverInit);
    observers.push(lcpObserver);
  } catch {
    // Browser may lack LCP entry type.
  }

  try {
    const clsObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as Array<PerformanceEntry & {
        hadRecentInput?: boolean;
        value?: number;
      }>) {
        if (entry.hadRecentInput) {
          continue;
        }
        clsValue += entry.value ?? 0;
      }
      pushSample(state, {
        name: "CLS",
        value: Number(clsValue.toFixed(4)),
        rating: rateCls(clsValue),
        atMs: performance.now(),
      });
    });
    clsObserver.observe({ type: "layout-shift", buffered: true } as PerformanceObserverInit);
    observers.push(clsObserver);
  } catch {
    // Browser may lack layout-shift.
  }

  try {
    const inpObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as Array<PerformanceEntry & {
        duration?: number;
        processingStart?: number;
        startTime?: number;
        interactionId?: number;
      }>) {
        // Prefer Event Timing interactions; duration approximates INP contribution.
        const duration = typeof entry.duration === "number"
          ? entry.duration
          : (entry.processingStart ?? 0) - (entry.startTime ?? 0);
        if (!Number.isFinite(duration) || duration < 0) {
          continue;
        }
        if (typeof entry.interactionId === "number" && entry.interactionId === 0) {
          continue;
        }
        const prev = state.latest.INP?.value ?? 0;
        const value = Math.max(prev, duration);
        pushSample(state, {
          name: "INP",
          value,
          rating: rateInp(value),
          atMs: performance.now(),
        });
      }
    });
    inpObserver.observe({
      type: "event",
      buffered: true,
      durationThreshold: 16,
    } as PerformanceObserverInit);
    observers.push(inpObserver);
  } catch {
    // Event timing may be unavailable.
  }

  try {
    const paintObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.name !== "first-contentful-paint") {
          continue;
        }
        pushSample(state, {
          name: "FCP",
          value: entry.startTime,
          rating: entry.startTime <= 1800 ? "good" : entry.startTime <= 3000 ? "needs-improvement" : "poor",
          atMs: performance.now(),
        });
      }
    });
    paintObserver.observe({ type: "paint", buffered: true } as PerformanceObserverInit);
    observers.push(paintObserver);
  } catch {
    // paint entries optional.
  }

  try {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (nav && Number.isFinite(nav.responseStart)) {
      const ttfb = nav.responseStart;
      pushSample(state, {
        name: "TTFB",
        value: ttfb,
        rating: ttfb <= 800 ? "good" : ttfb <= 1800 ? "needs-improvement" : "poor",
        atMs: performance.now(),
      });
    }
  } catch {
    // navigation timing optional.
  }

  return () => {
    for (const observer of observers) {
      try {
        observer.disconnect();
      } catch {
        // ignore
      }
    }
  };
};

export const readFieldCwvSnapshot = (): FieldCwvSnapshot | null => (
  typeof window === "undefined" ? null : (window.__obscurFieldCwv ?? null)
);
