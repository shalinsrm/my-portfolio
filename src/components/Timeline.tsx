"use client";

import { Experience } from "@/lib/schemas";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import TimelineItem from "./TimelineItem";
import { Button } from "./ui/Button";
import { Card, CardContent } from "./ui/Card";

interface Props {
  experience: Experience[];
  /** If set and there are more items than this, the rest collapse behind a "Show more" button. */
  initialCount?: number;
}

export default function Timeline({ experience, initialCount }: Props) {
  const [expanded, setExpanded] = useState(false);

  const collapsible =
    typeof initialCount === "number" && experience.length > initialCount;
  const visible =
    collapsible && !expanded ? experience.slice(0, initialCount) : experience;
  const hiddenCount = experience.length - (initialCount ?? 0);

  return (
    <Card>
      <CardContent className="p-0">
        <ul className="ml-10 border-l">
          {visible.map((exp, id) => (
            <TimelineItem key={id} experience={exp} />
          ))}
        </ul>
        {collapsible && (
          <div className="flex justify-center pb-4 pt-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setExpanded((prev) => !prev)}
              className="gap-1 text-muted-foreground"
            >
              {expanded ? "Show less" : `Show ${hiddenCount} more`}
              <ChevronDown
                className={`size-4 transition-transform ${
                  expanded ? "rotate-180" : ""
                }`}
              />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
