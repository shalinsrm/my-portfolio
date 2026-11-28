"use client";

import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { ChevronDown, ExternalLink } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

interface Placement {
  place: string;
  title: string;
  detail: string;
  year: string;
  /** Competition end date (YYYY-MM-DD), used for the "Recent" sort. */
  date?: string;
  image?: string;
  report?: string;
  link?: { href: string; label: string };
}

type SortMode = "ranking" | "recent";

interface Props {
  placements: Placement[];
  /** How many to show before collapsing the rest behind a "Show more" button. */
  initialCount?: number;
}

// Metallic colors for podium finishes; everything else is full-contrast.
function placeColor(place: string) {
  if (place.startsWith("1st")) return "text-yellow-400"; // yellow
  if (place.startsWith("2nd")) return "text-[#C0C0C0]"; // silver
  if (place.startsWith("3rd")) return "text-[#CD7F32]"; // bronze
  return "text-foreground";
}

export default function CtfPlacements({ placements, initialCount }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState<SortMode>("ranking");
  const [activeImage, setActiveImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  // Close the lightbox on Escape.
  useEffect(() => {
    if (!activeImage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveImage(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeImage]);

  // "recent" sorts by competition end date (newest first); "ranking" keeps the
  // curated order the data is written in.
  const ordered =
    sort === "recent"
      ? [...placements].sort(
          (a, b) =>
            new Date(b.date ?? 0).getTime() - new Date(a.date ?? 0).getTime(),
        )
      : placements;

  const collapsible =
    typeof initialCount === "number" && ordered.length > initialCount;
  const visible =
    collapsible && !expanded ? ordered.slice(0, initialCount) : ordered;
  const hiddenCount = ordered.length - (initialCount ?? 0);

  return (
    <>
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="title text-2xl sm:text-3xl">cybersecurity competitions</h2>
          <div className="inline-flex rounded-lg bg-muted p-0.5 text-xs font-medium">
            {(
              [
                ["ranking", "Ranking"],
                ["recent", "Recent"],
              ] as [SortMode, string][]
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => setSort(mode)}
                className={`rounded-md px-3 py-1 transition-colors ${
                  sort === mode
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <Card>
          <CardContent className="divide-y p-0">
            {visible.map((ctf) => (
              <div
                key={ctf.title}
                className="flex items-center gap-4 px-5 py-4"
              >
                <span className="w-28 shrink-0 whitespace-nowrap text-base font-bold tabular-nums">
                  {ctf.place.split("/").map((part, idx) => {
                    const rank = part.trim();
                    return (
                      <span key={idx}>
                        {idx > 0 && (
                          <span className="text-muted-foreground"> / </span>
                        )}
                        <span className={placeColor(rank)}>{rank}</span>
                      </span>
                    );
                  })}
                </span>
                <div className="flex-1">
                  <h3 className="font-bold leading-tight">{ctf.title}</h3>
                  <p className="text-sm text-muted-foreground">{ctf.detail}</p>
                  {(ctf.report || ctf.link) && (
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {ctf.report && (
                        <a
                          href={ctf.report}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors hover:bg-accent hover:text-accent-foreground"
                        >
                          View Score Report
                          <ExternalLink className="size-4" />
                        </a>
                      )}
                      {ctf.link && (
                        <a
                          href={ctf.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors hover:bg-accent hover:text-accent-foreground"
                        >
                          {ctf.link.label}
                          <ExternalLink className="size-4" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
                {ctf.image && (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImage({
                        src: ctf.image!,
                        alt: `${ctf.title} screenshot`,
                      })
                    }
                    className="hidden shrink-0 overflow-hidden rounded-md border transition-opacity hover:opacity-80 sm:block"
                    aria-label={`View ${ctf.title} screenshot`}
                  >
                    <Image
                      src={ctf.image}
                      alt={`${ctf.title} screenshot`}
                      width={112}
                      height={70}
                      className="h-[70px] w-28 object-cover"
                    />
                  </button>
                )}
                <span className="hidden text-xs text-muted-foreground md:inline">
                  {ctf.year}
                </span>
              </div>
            ))}
            {collapsible && (
              <div className="flex justify-center py-2">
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
      </div>

      {/* Lightbox: click the backdrop (or press Escape) to close. */}
      {activeImage && (
        <div
          onClick={() => setActiveImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
          />
        </div>
      )}
    </>
  );
}
