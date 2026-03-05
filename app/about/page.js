export const metadata = {
  title: "About — বাংলাQuotes",
  description: "A passion project celebrating Bengali literature and wisdom.",
};

function page() {
  return (
    <div className="min-h-screen bg-bg-primary pb-24">
      <div className="max-w-2xl mx-auto px-5 pt-28">
        <div className="mb-14 text-center">
          <p
            className="text-text-muted text-xs tracking-[0.3em] uppercase mb-3"
            style={{ fontFamily: "var(--font-dm-mono)" }}
          >
            The Archive
          </p>
          <h1
            className="text-text-primary text-5xl font-light mb-5"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            About
          </h1>
          <p
            className="text-text-secondary text-xl italic"
            style={{ fontFamily: "var(--font-eb-garamond)" }}
          >
            জ্ঞান ভাগ করলে বাড়ে
          </p>
        </div>

        <div className="space-y-12">
          {[
            {
              eyebrow: "Origin",
              heading: "What is this?",
              body: "A curated archive of Bengali literary wisdom — assembled by a reader who wanted these lines to live somewhere beautiful. Every quote is a doorway back to the books that shaped us.",
            },
            {
              eyebrow: "Architecture",
              heading: "How it works",
              body: "Quotes and authors are stored in a dedicated backend. Each visit may surface a different quote — or you can explore by author, browse community contributions, or read random selections from the archive.",
            },
            {
              eyebrow: "Purpose",
              heading: "Why this matters",
              body: "In a world of noise, a single line can restore stillness. This project exists so that the best sentences from Bengali literature are never more than a click away.",
            },
            {
              eyebrow: "Gratitude",
              heading: "Motivation",
              body: "Built with care, for the love of language. For everyone who has ever dog-eared a page not because they wanted to find it again, but because they couldn't bear to leave it.",
            },
          ].map((s) => (
            <div
              key={s.eyebrow}
              className="pl-5 border-l-2 border-accent-gold/30"
            >
              <p
                className="text-accent-gold text-xs tracking-widest uppercase mb-2"
                style={{ fontFamily: "var(--font-dm-mono)" }}
              >
                {s.eyebrow}
              </p>
              <h2
                className="text-text-primary text-2xl font-light mb-3"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {s.heading}
              </h2>
              <p
                className="text-text-secondary leading-relaxed text-lg"
                style={{ fontFamily: "var(--font-eb-garamond)" }}
              >
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default page;
