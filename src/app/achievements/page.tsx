import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
import { Card, CardContent } from "@/components/ui/Card";
import { ExternalLink } from "lucide-react";
import CtfPlacements from "./CtfPlacements";

export const metadata = {
  title: "Achievements",
};

// ----- Section data (edit these to add/update entries) -----

const ctfPlacements = [
  {
    place: "1st / 5th",
    title: "National Cyber League — Spring 2026",
    detail:
      "1st HS team of 691 · 5th overall of 3634 · solved every challenge (top 0.1%)",
    year: "2026",
    date: "2026-04-26",
    image: "/nclteam2026hs.png",
    report: "/Shalin%20Madabhavi%20-%202026%20Spring%20Team.pdf",
  },
  {
    place: "1st",
    title: "THEM?!CTF 2026",
    detail: "1st of 905 teams",
    year: "2026",
    date: "2026-05-31",
    image: "/themctf.png",
  },
  {
    place: "2nd",
    title: "Lockheed Martin CyberQuest",
    detail: "2nd place overall",
    year: "2026",
    date: "2026-04-25",
    image: "/cyberquest.png",
    link: {
      href: "https://www.lockheedmartin.com/en-us/who-we-are/communities/cyber-quest/cyber-quest-past-quests/cyberquest-2026.html",
      label: "View competition",
    },
  },
  {
    place: "5th",
    title: "TJCTF 2026",
    detail: "5th place · high school bracket",
    year: "2026",
    date: "2026-05-17",
    image: "/tjctf.png",
  },
  {
    place: "8th",
    title: "BroncoCTF 2026",
    detail: "8th of 753 teams",
    year: "2026",
    date: "2026-07-12",
    image: "/broncoctf2026.png",
  },
  {
    place: "9th",
    title: "US Cyber Games SVI CTF",
    detail: "9th of 549 individually · Earned a spot in the US Cyber Combine",
    year: "2026",
    date: "2026-06-14",
    image: "/uscyberopen2026playercard.png",
  },
  {
    place: "9th",
    title: "GPN CTF 2026",
    detail: "9th of 1134 teams",
    year: "2026",
    date: "2026-06-06",
    image: "/gpnctf.png",
  },
  {
    place: "9th",
    title: "V1T CTF 2026",
    detail: "9th of 953 teams",
    year: "2026",
    date: "2026-06-28",
    image: "/v1tctf2026.png",
  },
  {
    place: "11th",
    title: "National Cyber League — Fall 2025",
    detail: "11th of 454 teams (graduate/collegiate) · 2950/3000",
    year: "2025",
    date: "2025-11-09",
    image: "/ncl.jpeg",
    report:
      "/Shalin%20Madabhavi%20-%20Cyber%20Skyline%20Report%20Fall%202025%20Team.pdf",
  },
  {
    place: "14th",
    title: "SekaiCTF 2026",
    detail: "14th of 926 teams",
    year: "2026",
    date: "2026-06-29",
    image: "/sekaictf2026.png",
  },
  {
    place: "14th / 35th",
    title: "PicoCTF 2026",
    detail: "14th of 1351 US teams · 35th of 8777 worldwide",
    year: "2026",
    date: "2026-03-19",
    image: "/picoctf2026.png",
  },
  {
    place: "20th",
    title: "DEF CON CTF Qualifiers",
    detail: "20th of 686 teams — one of the hardest CTFs in the world",
    year: "2026",
    date: "2026-05-24",
    image: "/defconctf2026.png",
  },
  {
    place: "28th / 218th",
    title: "PicoCTF 2025",
    detail: "28th of 1817 US teams · 218th of 10460 worldwide",
    year: "2025",
    date: "2025-03-17",
    image: "/picoctf2025.png",
  },
];

const achievements = [
  {
    title: "Eagle Scout",
    description:
      "Earned my Eagle Scout, building two composting systems for Hearst Elementary School :)",
    logo: "/eaglescout.png",
    year: "2026",
  },
  {
    title: "USACO Gold",
    description:
      "Earned USACO Gold, showcasing algorithmic programming skills in Java through advanced problem-solving and data structures.",
    logo: "/usaco.png",
    year: "2026",
  },
  {
    title: "ITF Taekwondo Black Belt",
    description:
      "Earned my black belt after years of intensive training and perseverance.",
    logo: "/taekwondo.png",
    year: "2025",
  },
];

const certifications: {
  title: string;
  description: string;
  logo: string;
  issued?: string;
  status?: string;
  credential?: string;
}[] = [
  {
    title: "CompTIA Security+",
    description: "Industry-standard certification in core security skills.",
    logo: "/comptiasecurity.png",
    status: "In progress",
  },
  {
    title: "Google Cybersecurity Professional Certificate",
    description: "Foundational training in security operations and tooling.",
    logo: "/google.jpg",
    issued: "Issued Jul 2024",
    credential:
      "https://www.credly.com/badges/1fe3a38b-71fc-4e8b-bd51-d385488f11c1/linked_in_profile",
  },
];

export default function Achievements() {
  return (
    <article className="mt-8 flex flex-col gap-16 pb-16">
      {/* ---- Capture the Flag (CTF) placements ---- */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h2 className="title text-2xl sm:text-3xl">
            capture the flag (ctf) placements
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            A CTF (Capture The Flag) is a cybersecurity game where you solve
            puzzles and hack intentionally vulnerable systems to find hidden
            strings called &ldquo;flags&rdquo;. It&apos;s one of the best ways to
            build real ethical-hacking skills - and a hobby that&apos;s consumed more weekends than I&apos;d like to admit 😅
          </p>
        </div>
        <CtfPlacements placements={ctfPlacements} initialCount={3} />
      </section>

      {/* ---- Achievements ---- */}
      <section className="flex flex-col gap-6">
        <h2 className="title text-2xl sm:text-3xl">achievements</h2>
        <div className="flex flex-col gap-4">
          {achievements.map((item, i) => (
            <Card key={i}>
              <CardContent className="flex items-center gap-4 p-4">
                <Avatar className="size-12 border bg-white">
                  <AvatarImage
                    src={item.logo}
                    alt={item.title}
                    className="object-contain"
                  />
                  <AvatarFallback>{item.title[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-bold leading-tight">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">
                  {item.year}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ---- Certifications ---- */}
      <section className="flex flex-col gap-6">
        <h2 className="title text-2xl sm:text-3xl">certifications</h2>
        <div className="flex flex-col gap-4">
          {certifications.map((cert, i) => (
            <Card key={i}>
              <CardContent className="flex items-center gap-4 p-4">
                <Avatar className="size-12 border bg-white">
                  <AvatarImage
                    src={cert.logo}
                    alt={cert.title}
                    className="object-contain"
                  />
                  <AvatarFallback>{cert.title[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-bold leading-tight">{cert.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {cert.description}
                  </p>
                  {cert.credential && (
                    <a
                      href={cert.credential}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      Show credential
                      <ExternalLink className="size-4" />
                    </a>
                  )}
                </div>
                {cert.status ? (
                  <div className="flex shrink-0 self-center items-center gap-2 text-xs text-muted-foreground">
                    <span className="size-2 rounded-full bg-green-500" />
                    {cert.status}
                  </div>
                ) : (
                  <span className="shrink-0 self-center text-xs text-muted-foreground">
                    {cert.issued}
                  </span>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </article>
  );
}
