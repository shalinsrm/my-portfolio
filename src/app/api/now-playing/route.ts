import { NextResponse } from "next/server";
import { allowedSpotifyTrack } from "@/lib/spotify-filter";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface Track {
  explicit?: boolean;
  is_local?: boolean;
  name: string;
  artists: { name: string }[];
  album: { name: string; images: { url: string }[] };
  external_urls: { spotify: string };
  duration_ms: number;
}
interface ListeningData {
  safeForDisplay?: boolean;
  isPlaying: boolean;
  status: "ready" | "unconfigured" | "unavailable" | "empty";
  title?: string;
  artist?: string;
  album?: string;
  albumImageUrl?: string;
  songUrl?: string;
  progressMs?: number;
  durationMs?: number;
}
let tokenCache:
  | { value: string; expiresAt: number; refreshToken: string }
  | undefined;
let cached: { data: ListeningData; expiresAt: number } | undefined;
let pending: Promise<ListeningData> | undefined;
let retryAfter = 0;
let lastAllowed: ListeningData | undefined;

async function getAccessToken() {
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN!;
  if (
    tokenCache &&
    tokenCache.refreshToken === refreshToken &&
    tokenCache.expiresAt > Date.now()
  )
    return tokenCache.value;
  const credentials = Buffer.from(
    `${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`,
  ).toString("base64");
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error("Spotify authorization unavailable");
  const token = await res.json();
  if (!token.access_token) throw new Error("Missing access token");
  tokenCache = {
    value: token.access_token,
    expiresAt: Date.now() + Math.max(0, (token.expires_in - 60) * 1000),
    refreshToken,
  };
  return token.access_token as string;
}

async function spotifyFetch(endpoint: string, accessToken: string) {
  const result = await fetch(`https://api.spotify.com/v1/me/${endpoint}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (result.status === 429) {
    const seconds = Number(result.headers.get("retry-after"));
    retryAfter =
      Date.now() +
      (Number.isFinite(seconds) && seconds > 0 ? seconds : 60) * 1000;
  }
  if (result.status === 401) tokenCache = undefined;
  if (!result.ok) throw new Error("Spotify temporarily unavailable");
  return result.status === 204 ? null : result.json();
}

function trackData(
  track: Track,
  isPlaying: boolean,
  progressMs = 0,
): ListeningData {
  return {
    safeForDisplay: true,
    status: "ready",
    isPlaying,
    title: track.name,
    artist: track.artists.map((artist) => artist.name).join(", "),
    album: track.album.name,
    albumImageUrl: track.album.images[0]?.url,
    songUrl: track.external_urls.spotify,
    progressMs,
    durationMs: track.duration_ms,
  };
}

async function loadListening(): Promise<ListeningData> {
  if (
    !process.env.SPOTIFY_CLIENT_ID ||
    !process.env.SPOTIFY_CLIENT_SECRET ||
    !process.env.SPOTIFY_REFRESH_TOKEN
  ) {
    return { isPlaying: false, status: "unconfigured" };
  }
  if (Date.now() < retryAfter)
    return { isPlaying: false, status: "unavailable" };
  try {
    const token = await getAccessToken();
    const current = await spotifyFetch("player/currently-playing", token);
    if (
      current?.item?.artists &&
      current?.item?.album &&
      allowedSpotifyTrack(current.item)
    ) {
      lastAllowed = trackData(
        current.item,
        Boolean(current.is_playing),
        current.progress_ms ?? 0,
      );
      return lastAllowed;
    }
    const recent = await spotifyFetch("player/recently-played?limit=50", token);
    const track = recent?.items
      ?.map((item: { track: Track }) => item.track)
      .find((track: Track) => allowedSpotifyTrack(track));
    if (track) lastAllowed = trackData(track, false);
    return lastAllowed
      ? { ...lastAllowed, isPlaying: false }
      : { isPlaying: false, status: "empty" };
  } catch {
    return lastAllowed
      ? { ...lastAllowed, isPlaying: false }
      : { isPlaying: false, status: "unavailable" };
  }
}

export async function GET() {
  if (!cached || cached.expiresAt <= Date.now()) {
    // Share one request across visitors and briefly cache metadata to limit API use.
    if (!pending)
      pending = loadListening().finally(() => {
        pending = undefined;
      });
    const data = await pending;
    cached = { data, expiresAt: Date.now() + 15000 };
  }
  return NextResponse.json(cached.data, {
    headers: { "Cache-Control": "no-store" },
  });
}
