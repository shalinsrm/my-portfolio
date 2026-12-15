import { NextResponse } from "next/server";

// Set to false and redeploy when the owner asks to bring the site back online.
const WEBSITE_OFFLINE = true;

export function middleware() {
  if (!WEBSITE_OFFLINE) return NextResponse.next();

  return new NextResponse(
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Temporarily unavailable</title>
    <style>
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #030712; color: #f3f4f6; font-family: system-ui, sans-serif; }
      main { padding: 2rem; text-align: center; }
      h1 { font-size: 1.5rem; font-weight: 500; }
    </style>
  </head>
  <body><main><h1>Temporarily unavailable</h1></main></body>
</html>`,
    {
      status: 503,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store, max-age=0",
      },
    },
  );
}

export const config = {
  matcher: "/:path*",
};
