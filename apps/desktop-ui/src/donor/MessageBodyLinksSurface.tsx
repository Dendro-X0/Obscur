/**
 * U11 — presentational message body with http(s) links.
 * Props only · ≠ Soft L3 invent · ≠ link-preview invent · ≠ Tor Verified.
 */

import { cn } from "@dweb/ui-kit/cn";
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
        "message-body-links-surface m-0 whitespace-pre-wrap break-words",
        props.className,
      )}
      data-testid={props.testId ?? "message-bubble-body"}
      data-u11-donor="true"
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
