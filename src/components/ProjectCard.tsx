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
    <Card className="flex flex-col pb-6 sm:row-span-4 sm:grid sm:grid-rows-subgrid sm:gap-y-0">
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
      <CardContent className="flex flex-col gap-2">
        <CardTitle>{name}</CardTitle>
        <Markdown className="prose max-w-full text-pretty font-sans text-xs text-muted-foreground dark:prose-invert">
          {description}
        </Markdown>
      </CardContent>
      <CardFooter className="flex-wrap content-start gap-1 pb-0">
        {tags?.map((tag) => (
          <Badge
            key={tag}
            className="px-1 py-0 text-[10px]"
            variant="secondary"
          >
            {tag}
          </Badge>
        ))}
      </CardFooter>
      {links && links.length > 0 && (
        <CardFooter className="flex-wrap items-start gap-1 pb-0 pt-4">
          {links.toSorted().map((link, idx) => (
            <Link href={link?.href} key={idx} target="_blank">
              <Badge className="flex gap-2 px-2 py-1 text-[10px] leading-[15px]">
                <Icon name={link.icon} className="size-3" />
                {link.name}
              </Badge>
            </Link>
          ))}
        </CardFooter>
      )}
    </Card>
  );
}
