import Link from "next/link";

export const metadata = {
  title: "Quotes — বাংলাQuotes",
  description: "Explore Bengali literary quotes by authors, community uploads, or discover a random gem.",
};

const sections = [
  {
    eyebrow: "Curated",
    title: "Quotes by Authors",
    description:
      "Browse the archive by author — explore the words of Tagore, Nazrul, Sarat, and more.",
    href: "/quotes/authors",
    ornament: "✍",
  },
  {
    eyebrow: "Community",
    title: "User Uploaded",
    description:
      "Quotes contributed by readers across the community. Search, filter, and discover.",
    href: "/quotes/user-uploaded",
    ornament: "✦",
  },
  {
    eyebrow: "Discovery",
    title: "Random Quote",
    description:
      "Let the archive surprise you — one quote, drawn at random from the collection.",
    href: "/quotes/randomquote",
    ornament: "⍘",
  },
];

export default function QuotesHubPage() {
  return (
    <div className="min-h-screen bg-bg-primary pb-24">
      <div className="max-w-2xl mx-auto px-5 pt-28">
        {/* Header */}
        <div className="mb-14 text-center">
          <p
            className="text-text-muted text-xs tracking-[0.3em] uppercase mb-3"
            style={{ fontFamily: "var(--font-dm-mono)" }}
          >
            The Archive
          </p>
          <h1
            className="text-text-primary text-5xl font-light"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Quotes
          </h1>
        </div>

        {/* Cards */}
        <div className="flex flex-col gap-5">
          {sections.map((s) => (
            <Link key={s.href} href={s.href}>
              <div className="group p-6 rounded-xl bg-bg-surface border border-border quote-card-hover flex gap-5 items-start">
                <span
                  className="text-3xl text-accent-gold/60 mt-0.5 flex-shrink-0"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {s.ornament}
                </span>
                <div>
                  <p
                    className="text-accent-gold text-xs tracking-widest uppercase mb-1"
                    style={{ fontFamily: "var(--font-dm-mono)" }}
                  >
                    {s.eyebrow}
                  </p>
                  <h2
                    className="text-text-primary text-2xl font-light mb-2 group-hover:text-accent-gold transition-colors"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {s.title}
                  </h2>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
