import { NextResponse } from "next/server";

// Always run fresh — never cache the now-playing response.
export const dynamic = "force-dynamic";
export const revalidate = 0;

const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;
const REFRESH_TOKEN = process.env.SPOTIFY_REFRESH_TOKEN;

const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_ENDPOINT =
  "https://api.spotify.com/v1/me/player/currently-playing";

async function getAccessToken() {
  const basic = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64");
  const res = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: REFRESH_TOKEN!,
    }),
    cache: "no-store",
  });
  return res.json();
}

export async function GET() {
  // If the Spotify env vars aren't set, just report "not playing".
  if (!CLIENT_ID || !CLIENT_SECRET || !REFRESH_TOKEN) {
    return NextResponse.json({ isPlaying: false });
  }

  try {
    const { access_token } = await getAccessToken();

    const res = await fetch(NOW_PLAYING_ENDPOINT, {
      headers: { Authorization: `Bearer ${access_token}` },
      cache: "no-store",
    });

    // 204 = nothing playing; anything >= 400 = error.
    if (res.status === 204 || res.status >= 400) {
      return NextResponse.json({ isPlaying: false });
    }

    const song = await res.json();
    if (!song || !song.item) {
      return NextResponse.json({ isPlaying: false });
    }

    return NextResponse.json({
      isPlaying: song.is_playing as boolean,
      title: song.item.name as string,
      artist: song.item.artists
        .map((a: { name: string }) => a.name)
        .join(", ") as string,
      album: song.item.album.name as string,
      albumImageUrl: song.item.album.images[0]?.url as string | undefined,
      songUrl: song.item.external_urls.spotify as string,
      progressMs: (song.progress_ms ?? 0) as number,
      durationMs: song.item.duration_ms as number,
    });
  } catch {
    return NextResponse.json({ isPlaying: false });
  }
}
