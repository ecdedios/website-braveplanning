// Read on the server at build/render time. Hidden when the env var is unset.
const links = [
  { name: "Instagram", url: process.env.INSTAGRAM_URL, icon: "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" },
  { name: "Facebook", url: process.env.FACEBOOK_URL, icon: "M13.5 22v-8h2.7l.5-3.2h-3.2V8.7c0-.9.4-1.7 1.8-1.7h1.5V4.2S15.5 4 14.2 4C11.6 4 10 5.6 10 8.4v2.4H7.2V14H10v8h3.5Z" },
].filter((l): l is { name: string; url: string; icon: string } => Boolean(l.url));

export function SocialLinks() {
  if (links.length === 0) return null;
  return (
    <ul className="flex items-center gap-3">
      {links.map((l) => (
        <li key={l.name}>
          <a
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Brave Planning on ${l.name}`}
            className="flex size-11 items-center justify-center rounded-full border-2 border-cocoa text-cocoa transition hover:bg-marigold"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
              <path d={l.icon} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
