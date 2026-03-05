"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-bg-secondary border-t border-border mt-20">
      {/* Gold rule */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent-gold/40 to-transparent" />

      {/* Bengali tagline */}
      <div className="text-center py-6 border-b border-border">
        <p
          className="text-text-muted text-sm font-bengali"
          style={{ fontFamily: "var(--font-hind-siliguri)" }}
        >
          &ldquo;যত্ন করে কুড়িয়ে রাখা কয়েকটি কথা — এক টুকরো জীবনের
          আলো।&rdquo;
        </p>
      </div>

      {/* Three-column layout */}
      <div className="max-w-5xl mx-auto px-5 py-10 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand + tagline */}
        <div>
          <h3
            className="text-text-primary text-lg mb-3"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            ❧ <span className="text-accent-gold font-semibold">বাংলা</span>
            Quotes
          </h3>
          <p className="text-text-secondary text-sm leading-relaxed">
            A curated collection of Bengali literary wisdom — quotes from
            legends, uploaded by readers like you.
          </p>
          <p className="text-text-muted text-xs mt-3 font-mono-ui">
            Built with love for Bengali literature.
          </p>
        </div>

        {/* Navigation links */}
        <div>
          <h4
            className="text-text-muted text-xs tracking-widest uppercase mb-4 font-accent"
            style={{ fontFamily: "var(--font-playfair-sc)" }}
          >
            Navigate
          </h4>
          <ul className="flex flex-col gap-2">
            {[
              { href: "/", label: "Home" },
              { href: "/quotes/authors", label: "Quotes by Authors" },
              { href: "/quotes/randomquote", label: "Random Quote" },
              { href: "/reviews", label: "Book Reviews" },
              { href: "/quotesby", label: "Community" },
              { href: "/upload", label: "Upload a Quote" },
            ].map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-text-secondary text-sm hover:text-accent-gold transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Community / Contact + Spotify */}
        <div>
          <h4
            className="text-text-muted text-xs tracking-widest uppercase mb-4 font-accent"
            style={{ fontFamily: "var(--font-playfair-sc)" }}
          >
            Connect
          </h4>
          <p className="text-text-secondary text-sm mb-1">
            mrahmann0010@gmail.com
          </p>
          <p className="text-text-muted text-xs mb-5">
            Share the quiet moments. Pass on the words.
          </p>

          <div className="rounded-xl overflow-hidden border border-border shadow-lg">
            <iframe
              style={{ borderRadius: "12px" }}
              src="https://open.spotify.com/embed/track/5HNCy40Ni5BZJFw1TKzRsC?utm_source=generator"
              width="100%"
              height="80"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Bottom line */}
      <div className="border-t border-border px-5 py-5 text-center">
        <p
          className="text-text-muted text-xs font-mono-ui"
          style={{ fontFamily: "var(--font-dm-mono)" }}
        >
          © {new Date().getFullYear()} Moshiur Rahman — All words belong to
          their authors.
        </p>
      </div>
    </footer>
  );
}
