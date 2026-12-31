/**
 * Composer floating menus — fixed portal anchored to a trigger.
 * Avoids stretching the input bar / clipping under overflow:hidden shells.
 * ≠ Soft L3 invent · ≠ Tor Verified.
 */

import {
  useLayoutEffect,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type ComposerAnchoredFloatProps = Readonly<{
  open: boolean;
  anchorRef: RefObject<HTMLElement | null>;
  children: ReactNode;
  className?: string;
  testId?: string;
  /** Preferred panel width in px · clamped to viewport. */
  widthPx?: number;
  /** Gap between anchor top and float bottom. */
  gapPx?: number;
}>;

const clamp = (value: number, min: number, max: number): number => (
  Math.min(max, Math.max(min, value))
);

export function ComposerAnchoredFloat(props: ComposerAnchoredFloatProps) {
  const widthPx = props.widthPx ?? 360;
  const gapPx = props.gapPx ?? 8;
  const [style, setStyle] = useState<CSSProperties | null>(null);

  useLayoutEffect(() => {
    if (!props.open) {
      setStyle(null);
      return;
    }

    const update = () => {
      const anchor = props.anchorRef.current;
      if (!anchor || typeof window === "undefined") {
        return;
      }
      const rect = anchor.getBoundingClientRect();
      const maxViewport = Math.max(160, window.innerWidth - 24);
      const width = Math.min(widthPx, maxViewport);
      const left = clamp(rect.right - width, 12, window.innerWidth - width - 12);
      const bottom = Math.max(12, window.innerHeight - rect.top + gapPx);
      setStyle({
        position: "fixed",
        left: `${Math.round(left)}px`,
        bottom: `${Math.round(bottom)}px`,
        width: `${Math.round(width)}px`,
        zIndex: 80,
      });
    };

    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [props.open, props.anchorRef, widthPx, gapPx]);

  if (!props.open || !style || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      className={cn(
        "pt-composer-float-portal pt-composer-float-portal--pb8v1",
        props.className,
      )}
      data-testid={props.testId ?? "composer-float-portal"}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      style={style}
      role="presentation"
    >
      {props.children}
    </div>,
    document.body,
  );
}
