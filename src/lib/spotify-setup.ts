import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest } from "next/server";

export const SPOTIFY_CALLBACK = "http://127.0.0.1:3000/api/spotify/callback";
export const SETUP_ORIGIN = "http://127.0.0.1:3000";

// Account setup is available only on the local development server.
export function localSetupAllowed(request: NextRequest) {
  return (
    process.env.NODE_ENV === "development" &&
    request.headers.get("host") === "127.0.0.1:3000"
  );
}

export async function saveSpotifyEnvironment(values: Record<string, string>) {
  const file = path.join(process.cwd(), ".env.local");
  let contents = "";
  try {
    contents = await readFile(file, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
  for (const [key, value] of Object.entries(values)) {
    const line = `${key}=${JSON.stringify(value)}`;
    const pattern = new RegExp(`^${key}=.*$`, "m");
    contents = pattern.test(contents)
      ? contents.replace(pattern, () => line)
      : `${contents}${contents && !contents.endsWith("\n") ? "\n" : ""}${line}\n`;
  }
  await writeFile(file, contents, { mode: 0o600 });
  // Make credentials available immediately while Next reloads .env.local.
  Object.assign(process.env, values);
}
