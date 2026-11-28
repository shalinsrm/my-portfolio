"use client";

import Link from "next/link";
import { allowedSpotifyText } from "@/lib/spotify-filter";
import { useEffect, useState } from "react";

interface NowPlayingData {
  safeForDisplay?: boolean;
  isPlaying: boolean;
  status?: "ready" | "unconfigured" | "unavailable" | "empty";
  title?: string;
  artist?: string;
  album?: string;
  albumImageUrl?: string;
  songUrl?: string;
  progressMs?: number;
  durationMs?: number;
}

const TRACK_CACHE_KEY = "spotify-last-allowed-track-v1";
function canDisplay(data: NowPlayingData | null): data is NowPlayingData & {
  safeForDisplay: true;
  title: string;
  songUrl: string;
} {
  return Boolean(
    data?.safeForDisplay &&
      data.title &&
      data.songUrl &&
      allowedSpotifyText(data.title, data.artist),
  );
}

function formatTime(ms: number) {
  const total = Math.floor(ms / 1000);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function SpotifyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.56.3z" />
    </svg>
  );
}

export default function NowPlaying() {
  const [data, setData] = useState<NowPlayingData | null>(null);
  const [progress, setProgress] = useState(0);

  // Poll while the page is visible; avoid overlapping requests.
  useEffect(() => {
    let active = true;
    let loading = false;
    let controller: AbortController | undefined;
    try {
      sessionStorage.removeItem("spotify-last-track");
      const saved = sessionStorage.getItem(TRACK_CACHE_KEY);
      if (saved) {
        const track: NowPlayingData = JSON.parse(saved);
        if (canDisplay(track)) setData({ ...track, isPlaying: false });
      }
    } catch {
      // Storage can be unavailable in private browsing.
    }
    async function load() {
      if (loading || document.hidden) return;
      loading = true;
      const requestController = new AbortController();
      controller = requestController;
      const timeout = setTimeout(() => requestController.abort(), 25000);
      try {
        const res = await fetch("/api/now-playing", {
          signal: requestController.signal,
        });
        if (!res.ok) throw new Error("Spotify unavailable");
        const json: NowPlayingData = await res.json();
        if (!active) return;
        setData(json);
        if (canDisplay(json)) {
          try {
            sessionStorage.setItem(TRACK_CACHE_KEY, JSON.stringify(json));
          } catch {
            // Listening metadata still displays when storage is unavailable.
          }
        }
        if (json.isPlaying && typeof json.progressMs === "number") {
          setProgress(json.progressMs);
        }
      } catch {
        if (active)
          setData((previous) =>
            canDisplay(previous)
              ? { ...previous, isPlaying: false }
              : { isPlaying: false, status: "unavailable" },
          );
      } finally {
        clearTimeout(timeout);
        loading = false;
      }
    }
    load();
    const id = setInterval(load, 30000);
    document.addEventListener("visibilitychange", load);
    return () => {
      active = false;
      clearInterval(id);
      controller?.abort();
      document.removeEventListener("visibilitychange", load);
    };
  }, []);

  // Advance the progress bar locally between fetches.
  useEffect(() => {
    if (!data?.isPlaying || typeof data.durationMs !== "number") return;
    const id = setInterval(() => {
      setProgress((prev) => Math.min(prev + 1000, data.durationMs!));
    }, 1000);
    return () => clearInterval(id);
  }, [data]);

  if (!canDisplay(data)) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <SpotifyIcon className="size-4" />
        {!data
          ? "Loading Spotify…"
          : data.status === "unconfigured"
            ? "Spotify not connected yet"
            : data.status === "empty"
              ? "No recent songs to display"
              : "Spotify temporarily unavailable"}
      </div>
    );
  }

  const pct =
    data.durationMs && data.durationMs > 0
      ? Math.min((progress / data.durationMs) * 100, 100)
      : 0;

  return (
    <Link
      href={data.songUrl ?? "#"}
      target="_blank"
      rel="noopener noreferrer"
      className="flex w-full max-w-sm items-center gap-3 rounded-lg border bg-card p-3 transition-colors hover:bg-accent"
    >
      {data.albumImageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={data.albumImageUrl}
          alt={data.album ?? "Album cover"}
          className="size-14 shrink-0 self-end rounded-md"
        />
      )}
      <div className="min-w-0 flex-1">
        <div className="mb-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <SpotifyIcon className="size-3.5" />
          {data.isPlaying
            ? "Currently listening on Spotify"
            : "Last listened to on Spotify"}
        </div>
        <p className="truncate text-sm font-semibold">{data.title}</p>
        <p className="truncate text-xs text-muted-foreground">{data.artist}</p>
        {data.isPlaying && (
          <div className="mt-1.5 flex items-center gap-2">
            <span className="text-[10px] tabular-nums text-muted-foreground">
              {formatTime(progress)}
            </span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-white transition-all duration-1000 ease-linear"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-[10px] tabular-nums text-muted-foreground">
              {formatTime(data.durationMs ?? 0)}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}
