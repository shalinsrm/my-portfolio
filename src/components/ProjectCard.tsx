import { Badge } from "@/components/ui/Badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Project } from "@/lib/schemas";
import Link from "next/link";
import Markdown from "react-markdown";
import Icon from "./Icon";
import LightboxImage from "./LightboxImage";

interface Props {
  project: Project;
}

export function ProjectCard({ project }: Props) {
  const { name, description, image, tags, links } = project;

  return (
    <Card className="flex flex-col">
      <CardHeader>
        {image && (
          <LightboxImage
            src={image}
            alt={name}
            width={500}
            height={300}
            className="h-40 w-full object-cover object-top"
          />
        )}
      </CardHeader>
      {/* grow pushes the footer (tags + links) to the bottom so the tags
          line up across cards regardless of title/description length. */}
      <CardContent className="flex grow flex-col gap-2">
        <CardTitle>{name}</CardTitle>
        <Markdown className="prose max-w-full text-pretty font-sans text-xs text-muted-foreground dark:prose-invert">
          {description}
        </Markdown>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4">
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {tags.toSorted().map((tag) => (
              <Badge
                key={tag}
                className="px-1 py-0 text-[10px]"
                variant="secondary"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
        {links && links.length > 0 ? (
          <div className="flex flex-row flex-wrap items-start gap-1">
            {links.toSorted().map((link, idx) => (
              <Link href={link?.href} key={idx} target="_blank">
                <Badge
                  key={idx}
                  className="flex gap-2 px-2 py-1 text-[10px] leading-[15px]"
                >
                  <Icon name={link.icon} className="size-3" />
                  {link.name}
                </Badge>
              </Link>
            ))}
          </div>
        ) : (
          // Reserve one link row when cards are displayed side by side.
          <div aria-hidden="true" className="hidden h-[25px] sm:block" />
        )}
      </CardFooter>
    </Card>
  );
}
