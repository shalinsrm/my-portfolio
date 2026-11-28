import TableOfContents from "@/components/blog/TableOfContents";
import LinkWithIcon from "@/components/LinkWithIcon";
import MDXContent from "@/components/MDXContent";
import { getPostBySlug, getPosts } from "@/lib/posts";
import { extractToc } from "@/lib/toc";
import { formatDate } from "@/lib/utils";
import { ArrowLeftIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import { notFound } from "next/navigation";
import path from "path";

const blogDirectory = path.join(process.cwd(), "content");

export async function generateStaticParams() {
  const posts = await getPosts(blogDirectory);
  const slugs = posts.map((post) => ({ slug: post.slug }));

  return slugs;
}

export default async function Post({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const post = await getPostBySlug(blogDirectory, slug);

  if (!post) {
    notFound();
  }

  const { metadata, content } = post;
  const { title, image, publishedAt } = metadata;
  const toc = extractToc(content);

  return (
    <article className="mt-8 flex flex-col gap-8 pb-16">
      <LinkWithIcon
        href="/blog"
        position="left"
        icon={<ArrowLeftIcon className="size-5" />}
        text="back to blog"
      />

      {image && (
        <div className="relative mb-6 h-96 w-full overflow-hidden rounded-lg">
          <Image src={image} alt={title || ""} className="object-cover" fill />
        </div>
      )}

      <header>
        <h1 className="title">{title}</h1>
        <p className="mt-2 text-xs text-muted-foreground">
          {formatDate(publishedAt ?? "")}
        </p>
      </header>

      {/* Sticky table of contents, floated into the right margin on wide screens. */}
      {toc.length > 0 && (
        <aside className="fixed left-[calc(50%+25rem)] top-32 hidden max-h-[calc(100vh-9rem)] w-52 overflow-y-auto xl:block">
          <TableOfContents items={toc} />
        </aside>
      )}

      <main className="prose max-w-full dark:prose-invert">
        <MDXContent source={content} />
      </main>
    </article>
  );
}
