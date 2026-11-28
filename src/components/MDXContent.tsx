import { getNodeText, slugify } from "@/lib/toc";
import { MDXRemote, MDXRemoteProps } from "next-mdx-remote/rsc";
import { JSX, ReactNode } from "react";
import Callout from "./blog/Callout";
import ChallengeInfo from "./blog/ChallengeInfo";
import Pre from "./blog/Pre";
import Counter from "./Counter";

// Headings get a slug id (so the TOC can link/scrollspy to them) and
// scroll-margin so the sticky header doesn't cover them when jumped to.
function heading(level: 2 | 3 | 4) {
  const Tag = `h${level}` as keyof JSX.IntrinsicElements;
  return function Heading({ children }: { children?: ReactNode }) {
    const id = slugify(getNodeText(children));
    return (
      <Tag id={id} className="scroll-mt-24">
        {children}
      </Tag>
    );
  };
}

const components = {
  // Inline `code` is left plain (styled as a pill by prose); only fenced code
  // blocks are syntax-highlighted, which the `pre` wrapper (Pre) handles.
  pre: Pre,
  h2: heading(2),
  h3: heading(3),
  h4: heading(4),
  Callout,
  ChallengeInfo,
  Info: (props: any) => <Callout type="info" {...props} />,
  Important: (props: any) => <Callout type="important" {...props} />,
  Warning: (props: any) => <Callout type="warning" {...props} />,
  Tip: (props: any) => <Callout type="tip" {...props} />,
  Note: (props: any) => <Callout type="note" {...props} />,
  Counter,
};

export default function MDXContent(
  props: JSX.IntrinsicAttributes & MDXRemoteProps,
) {
  return (
    <MDXRemote
      {...props}
      components={{ ...components, ...(props.components || {}) }}
    />
  );
}
