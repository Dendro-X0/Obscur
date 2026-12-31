import { useEffect, useRef } from "react";

/**
 * U3 — browser/hardware back leaves narrow thread (PWA mobile-dm donor).
 * Gated by `enabled` (narrow thread pane) — no PWA shell-contract import.
 */
export function useNarrowMessengerBackNavigation(
  enabled: boolean,
  onBack: () => void,
): void {
  const onBackRef = useRef(onBack);
  const historyPushedRef = useRef(false);

  useEffect(() => {
    onBackRef.current = onBack;
  }, [onBack]);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") {
      historyPushedRef.current = false;
      return;
    }

    const handlePopState = (): void => {
      onBackRef.current();
    };

    if (!historyPushedRef.current) {
      window.history.pushState({ obscurNarrowMessengerThread: true }, "");
      historyPushedRef.current = true;
    }

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [enabled]);
}
