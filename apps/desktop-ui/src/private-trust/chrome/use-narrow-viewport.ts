import { useEffect, useState } from "react";
import { NARROW_MESSENGER_MAX_WIDTH_PX } from "./narrow-messenger-pane";

/**
 * Presentational matchMedia for remaster mobile breakpoint.
 * SSR / non-window → false (desktop split default).
 */
export function useNarrowViewport(
  maxWidthPx: number = NARROW_MESSENGER_MAX_WIDTH_PX,
): boolean {
  const [narrow, setNarrow] = useState(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return false;
    }
    return window.matchMedia(`(max-width: ${maxWidthPx}px)`).matches;
  });

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const media = window.matchMedia(`(max-width: ${maxWidthPx}px)`);
    const onChange = () => setNarrow(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [maxWidthPx]);

  return narrow;
}
