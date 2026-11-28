import data from "@/data/socials.json";
import { socialSchema } from "@/lib/schemas";
import Icon from "./Icon";
import { FaDiscord, FaSpotify } from "react-icons/fa";

export default function Socials() {
  const socials = socialSchema.parse(data).socials;

  return (
    <section className="flex gap-6">
      {socials.map((item) => {
        // The Email icon points to the internal contact form - open it in the
        // same tab instead of a new one.
        const sameTab = item.name === "Email";
        return (
        <a
          href={item.href}
          key={item.name}
          target={sameTab ? undefined : "_blank"}
          className="text-muted-foreground hover:text-foreground"
          rel={sameTab ? undefined : "noopener noreferrer"}
          title={item.name}
        >
          <span className="sr-only">{item.name}</span>
          {item.name === "Spotify" ? (
            <FaSpotify aria-hidden="true" className="size-5" />
          ) : item.name === "Discord" ? (
            <FaDiscord aria-hidden="true" className="size-5" />
          ) : (
            <Icon name={item.icon} aria-hidden="true" className="size-5" />
          )}
        </a>
        );
      })}
    </section>
  );
}
