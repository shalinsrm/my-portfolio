"use client";

import { cn } from "@/lib/utils";
import { Check, Copy } from "lucide-react";
import { isValidElement, useRef, useState } from "react";
import { highlight } from "sugar-high";

interface Props extends React.HTMLAttributes<HTMLPreElement> {
  /** Optional filename/label shown in the header bar. */
  title?: string;
}

export default function Pre({ children, title, className, ...props }: Props) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  // MDX gives us the inner <code> element; pull its raw text + language out
  // and syntax-highlight the block here (inline code stays plain).
  const codeEl = isValidElement(children) ? children : null;
  const codeProps = (codeEl?.props ?? {}) as {
    children?: string;
    className?: string;
  };
  const rawCode = String(codeProps.children ?? "").replace(/\n$/, "");
  const codeHTML = highlight(rawCode);

  const copy = async () => {
    const text = preRef.current?.querySelector("code")?.textContent ?? "";
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="group not-prose relative my-6 overflow-hidden rounded-lg border bg-card">
      {title && (
        <div className="flex items-center justify-between border-b bg-muted/40 px-4 py-2 font-mono text-xs text-muted-foreground">
          <span>{title}</span>
        </div>
      )}
      <button
        type="button"
        onClick={copy}
        aria-label="Copy code"
        className="absolute right-3 top-3 z-10 rounded-md border bg-background/80 p-1.5 text-muted-foreground opacity-0 backdrop-blur transition hover:text-foreground group-hover:opacity-100"
      >
        {copied ? (
          <Check className="size-3.5 text-emerald-400" />
        ) : (
          <Copy className="size-3.5" />
        )}
      </button>
      <pre
        ref={preRef}
        className={cn(
          "code-block overflow-x-auto p-4 font-mono text-sm leading-relaxed",
          className,
        )}
        {...props}
      >
        <code
          className={codeProps.className}
          dangerouslySetInnerHTML={{ __html: codeHTML }}
        />
      </pre>
    </div>
  );
}
