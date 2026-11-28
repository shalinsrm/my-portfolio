import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  localSetupAllowed,
  saveSpotifyEnvironment,
  SETUP_ORIGIN,
  SPOTIFY_CALLBACK,
} from "@/lib/spotify-setup";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!localSetupAllowed(request))
    return new NextResponse("Not found", { status: 404 });
  const state = request.nextUrl.searchParams.get("state") ?? "";
  const expected = request.cookies.get("spotify_setup_state")?.value ?? "";
  if (
    !/^[a-f0-9]{64}$/.test(state) ||
    !/^[a-f0-9]{64}$/.test(expected) ||
    !timingSafeEqual(Buffer.from(state), Buffer.from(expected))
  ) {
    return new NextResponse(
      "Connection expired. Open /api/spotify/connect to try again.",
      { status: 400 },
    );
  }
  const code = request.nextUrl.searchParams.get("code");
  if (!code || request.nextUrl.searchParams.has("error")) {
    return new NextResponse(
      "Spotify access was not approved. You can reconnect at /api/spotify/connect.",
      { status: 400 },
    );
  }
  try {
    const credentials = Buffer.from(
      `${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`,
    ).toString("base64");
    const result = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: SPOTIFY_CALLBACK,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (!result.ok) throw new Error("Authorization failed");
    const token = await result.json();
    if (typeof token.refresh_token !== "string")
      throw new Error("Missing refresh token");
    await saveSpotifyEnvironment({
      SPOTIFY_REFRESH_TOKEN: token.refresh_token,
    });
    const response = NextResponse.redirect(
      new URL("/?spotify=connected", SETUP_ORIGIN),
    );
    response.cookies.delete({
      name: "spotify_setup_state",
      path: "/api/spotify",
    });
    response.headers.set("Cache-Control", "no-store");
    response.headers.set("Referrer-Policy", "no-referrer");
    return response;
  } catch {
    return new NextResponse(
      "Could not connect Spotify. Check your app credentials and registered redirect URI, then try /api/spotify/connect again.",
      { status: 502 },
    );
  }
}
