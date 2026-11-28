import { Children, isValidElement, ReactNode } from "react";

export interface TocItem {
  id: string;
  text: string;
  level: number;
}

/** Turn heading text into a URL-safe id. Kept in sync with heading rendering. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[`*_~]/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

/** Recursively pull the plain-text out of React children (for heading ids). */
export function getNodeText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(getNodeText).join("");
  if (isValidElement(node)) {
    return getNodeText((node.props as { children?: ReactNode }).children);
  }
  return Children.toArray(node).map(getNodeText).join("");
}

/**
 * Extract h2–h4 headings from raw markdown for the table of contents.
 * Skips anything inside fenced code blocks so `# comments` aren't picked up.
 */
export function extractToc(markdown: string): TocItem[] {
  const toc: TocItem[] = [];
  let inFence = false;

  for (const line of markdown.split("\n")) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = /^(#{2,4})\s+(.+?)\s*#*\s*$/.exec(line);
    if (match) {
      const level = match[1].length;
      const text = match[2].replace(/[`*_~]/g, "").trim();
      toc.push({ id: slugify(text), text, level });
    }
  }

  return toc;
}
