/**
 * U15 — presentational message body with http(s) links.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ link-preview invent · ≠ Tor Verified.
 */

import { cn } from "@dweb/ui-kit/cn";
import { splitMessageBodyLinks } from "./split-message-body-links";

export type MessageBodyLinksViewProps = Readonly<{
  body: string;
  /** Outgoing bubbles use lighter link color. */
  outgoing?: boolean;
  className?: string;
  testId?: string;
}>;

export function MessageBodyLinksView(props: MessageBodyLinksViewProps) {
  const segments = splitMessageBodyLinks(props.body);
  const outgoing = props.outgoing === true;
  return (
    <p
      className={cn("m-0 whitespace-pre-wrap break-words", props.className)}
      data-testid={props.testId ?? "message-bubble-body"}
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
              "underline underline-offset-2 break-all",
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
