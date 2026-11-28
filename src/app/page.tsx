import Experience from "@/components/Experience";
import LinkWithIcon from "@/components/LinkWithIcon";
import Posts from "@/components/Posts";
import Projects from "@/components/Projects";
import Socials from "@/components/Socials";
import NowPlaying from "@/components/NowPlaying";
import { getPosts } from "@/lib/posts";
import { BLOG_ENABLED } from "@/lib/features";
import { ArrowDown, ArrowDownRight, ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import path from "path";

export const metadata = {
  title: "Home | Shalin Madabhavi",
};

const blogDirectory = path.join(process.cwd(), "content");
// const TED_BIRTH_YEAR = 1997;
const LIMIT = 2; // max show 2

export default async function Home() {
  const posts = BLOG_ENABLED ? await getPosts(blogDirectory, LIMIT) : [];

  return (
    <article className="mt-8 flex flex-col gap-16 pb-16">
      <section className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
        <Image
          className="rounded-lg"
          src="/shalinoutlinetransparent.png"
          alt="Photo of Shalin"
          width={240}
          height={240}
          priority
        />
        <div className="flex max-w-[320px] flex-col sm:max-w-full">
          <h1 className="title text-balance text-4xl sm:text-5xl">
            Hey! I'm Shalin 👋
          </h1>

          <p className="mt-4 whitespace-nowrap text-sm font-medium sm:text-base">
            I'm an avid cybersecurity enthusiast &
          </p>

          <p className="mt-2 whitespace-nowrap text-sm font-medium sm:text-base">
            engineer from the Bay Area 🌉
          </p>

          {/* <div className="mt-6 flex items-center gap-1">
            <p className="text-balance text-sm font-semibold sm:text-base">
              For Q&A, raise a ticket with Ted Support
            </p>
            <ArrowDownRight className="hidden size-5 animate-bounce sm:block" />
            <ArrowDown className="block size-5 animate-bounce sm:hidden" />
          </div> */}

          {/* <p className="mt-1 text-xs font-light">
            For escalations, please find my
            <Link
              href="https://www.instagram.com/gomugomu.cat"
              target="_blank"
              className="link font-semibold"
              title="meow"
            >
              &nbsp;Ted Lead&nbsp;
            </Link>
            instead.
          </p> */}

          <section className="mt-4 flex flex-wrap items-center gap-4">
            <Socials />
          </section>
          <div className="mt-5 w-full">
            <NowPlaying />
          </div>
        </div>
      </section>

      <Experience />

      <section className="flex flex-col gap-4">
        <h2 className="title text-2xl sm:text-3xl">awards & accomplishments</h2>
        <p className="text-sm font-medium sm:text-base">
          See some of my awards and accomplishments{" "}
          <Link
            href="/achievements"
            className="font-semibold underline underline-offset-4 transition-colors hover:text-muted-foreground"
          >
            here
          </Link>
          .
        </p>
      </section>

      <section className="flex flex-col gap-8">
        <div className="flex justify-between">
          <h2 className="title text-2xl sm:text-3xl">featured projects</h2>
          <LinkWithIcon
            href="/projects"
            position="right"
            icon={<ArrowRightIcon className="size-5" />}
            text="view more"
          />
        </div>
        <Projects limit={LIMIT} />
      </section>

      {BLOG_ENABLED && (
        <section className="flex flex-col gap-8">
          <div className="flex justify-between">
            <h2 className="title text-3xl">recent posts</h2>
            <LinkWithIcon
              href="/blog"
              position="right"
              icon={<ArrowRightIcon className="size-5" />}
              text="view more"
            />
          </div>
          <Posts posts={posts} />
        </section>
      )}
    </article>
  );
}
