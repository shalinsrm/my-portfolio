// Conservative substring matching is intentional, including within longer words.
const BLOCKED_WORDS = [
  "fuck",
  "shit",
  "bitch",
  "ass",
  "asshole",
  "damn",
  "hell",
  "bastard",
  "dick",
  "piss",
  "crap",
  "motherfucker",
  "bullshit",
  "pussy",
  "cock",
  "prick",
  "slut",
  "whore",
  "douchebag",
  "jerk",
  "dumbass",
  "jackass",
  "shithead",
  "dickhead",
];

export function allowedSpotifyText(...fields: unknown[]): boolean {
  return fields.every((field) => {
    if (typeof field !== "string") return false;
    const text = field
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
    return !BLOCKED_WORDS.some((word) => text.includes(word));
  });
}

export function allowedSpotifyTrack(
  track:
    | {
        explicit?: boolean;
        is_local?: boolean;
        name?: string;
        artists?: { name: string }[];
        album?: { name: string };
      }
    | null
    | undefined,
): boolean {
  return Boolean(
    track &&
      !track.is_local &&
      track.artists?.length &&
      track.album &&
      allowedSpotifyText(track.name, ...track.artists.map((artist) => artist.name)),
  );
}
