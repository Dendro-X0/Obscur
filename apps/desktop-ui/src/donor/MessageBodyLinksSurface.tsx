/**
 * U11 / PB8V1 — presentational message body with http(s) links.
 * Props only · ≠ Soft L3 invent · ≠ link-preview invent · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { splitMessageBodyLinks } from "../private-trust/chrome/split-message-body-links";

export type MessageBodyLinksSurfaceProps = Readonly<{
  body: string;
  /** Outgoing bubbles use lighter link color. */
  outgoing?: boolean;
  className?: string;
  testId?: string;
}>;

export function MessageBodyLinksSurface(props: MessageBodyLinksSurfaceProps) {
  const segments = splitMessageBodyLinks(props.body);
  const outgoing = props.outgoing === true;
  return (
    <p
      className={cn(
        /* MB1 — break-word only; never break-all on plain body (links keep break-all). */
        "message-body-links-surface m-0 whitespace-pre-wrap break-normal [overflow-wrap:break-word]",
        props.className,
      )}
      data-testid={props.testId ?? "message-bubble-body"}
      data-u11-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      {segments.map((segment, index) => {
        if (segment.kind === "text") {
          return <span key={`t-${index}`}>{segment.value}</span>;
        }
        return (
          <a
            key={`l-${index}`}
            href={segment.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "break-all underline underline-offset-2",
              outgoing
                ? "text-white/95 hover:text-white"
                : "text-sky-700 hover:text-sky-800 dark:text-sky-300 dark:hover:text-sky-200",
            )}
            data-testid="message-body-link"
            onClick={(event) => event.stopPropagation()}
          >
            {segment.value}
          </a>
        );
      })}
    </p>
  );
}
