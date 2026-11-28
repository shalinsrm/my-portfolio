import { randomBytes } from "node:crypto";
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
  return new NextResponse(
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Connect Spotify</title>
<style>body{font:16px system-ui;background:#080c16;color:#f5f5f5;max-width:440px;margin:10vh auto;padding:24px}label{display:block;margin-top:24px}input,button{box-sizing:border-box;width:100%;padding:12px;margin-top:8px;border-radius:8px;border:1px solid #485064}button{background:#1ed760;color:#08110b;font-weight:700;margin-top:28px;cursor:pointer}p{color:#a9b0be;line-height:1.6}</style>
<h1>Connect your Spotify</h1><p>Enter the credentials from your Spotify developer app. They will be saved privately in this project's ignored .env.local file. Then Spotify will ask you to approve read access.</p>
<form method="post" action="/api/spotify/connect"><label>Client ID<input name="clientId" required autocomplete="off" spellcheck="false"></label><label>Client Secret<input name="clientSecret" type="password" required autocomplete="off"></label><button>Continue to Spotify</button></form></html>`,
    {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "Referrer-Policy": "same-origin",
        "Content-Security-Policy":
          "default-src 'none'; style-src 'unsafe-inline'; form-action 'self' https://accounts.spotify.com; frame-ancestors 'none'",
      },
    },
  );
}

export async function POST(request: NextRequest) {
  if (
    !localSetupAllowed(request) ||
    request.headers.get("origin") !== SETUP_ORIGIN
  ) {
    return new NextResponse(
      "Connection request could not be verified. Reopen http://127.0.0.1:3000/api/spotify/connect and try again.",
      { status: 403 },
    );
  }
  const form = await request.formData();
  const clientId = String(form.get("clientId") ?? "").trim();
  const clientSecret = String(form.get("clientSecret") ?? "").trim();
  if (
    !/^[a-zA-Z0-9]{16,128}$/.test(clientId) ||
    !/^[a-zA-Z0-9]{16,128}$/.test(clientSecret)
  ) {
    return new NextResponse(
      "Please enter the Client ID and Client Secret exactly as shown in Spotify.",
      { status: 400 },
    );
  }
  await saveSpotifyEnvironment({
    SPOTIFY_CLIENT_ID: clientId,
    SPOTIFY_CLIENT_SECRET: clientSecret,
  });
  const state = randomBytes(32).toString("hex");
  const url = new URL("https://accounts.spotify.com/authorize");
  url.search = new URLSearchParams({
    client_id: clientId,
    response_type: "code",
    redirect_uri: SPOTIFY_CALLBACK,
    state,
    scope: "user-read-currently-playing user-read-recently-played",
  }).toString();
  const response = NextResponse.redirect(url, 303);
  response.cookies.set("spotify_setup_state", state, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 600,
    path: "/api/spotify",
  });
  response.headers.set("Cache-Control", "no-store");
  return response;
}
