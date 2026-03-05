"use client";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/quotes/authors", label: "Quotes" },
  { href: "/reviews", label: "Reviews" },
  { href: "/quotesby", label: "Community" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchRef.current?.focus(), 100);
    }
  }, [searchOpen]);

  // Close drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  function isActive(href) {
    return pathname === href || pathname?.startsWith(href + "/");
  }

  return (
    <>
      {/* ── Top Bar ─────────────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-[9990] transition-all duration-500 ${
          scrolled
            ? "bg-bg-primary/85 backdrop-blur-md border-b border-border shadow-lg shadow-black/30"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-5xl mx-auto flex items-center justify-between px-5 py-3">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
            aria-label="Quotify Home"
          >
            <span className="text-accent-gold text-xl leading-none select-none">
              ❧
            </span>
            <span
              className="font-display text-lg font-light tracking-widest text-text-primary group-hover:text-accent-gold transition-colors"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              <span className="font-semibold">বাংলা</span>Quotes
            </span>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`relative px-4 py-2 text-sm tracking-wide transition-colors font-accent
                    ${
                      isActive(href)
                        ? "text-accent-gold"
                        : "text-text-secondary hover:text-text-primary"
                    }
                  `}
                  style={{ fontFamily: "var(--font-playfair-sc)" }}
                >
                  {label}
                  {isActive(href) && (
                    <span className="absolute bottom-0 left-4 right-4 h-px bg-accent-gold" />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Search trigger */}
            <button
              onClick={() => setSearchOpen((o) => !o)}
              className="text-text-secondary hover:text-accent-gold transition-colors p-2"
              aria-label="Search"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>

            {/* Upload shortcut */}
            <Link
              href="/upload"
              className="hidden md:flex items-center gap-1.5 px-4 py-1.5 border border-accent-gold/40 text-accent-gold text-xs tracking-widest rounded-full hover:bg-accent-gold hover:text-bg-primary transition-all font-mono-ui"
              style={{ fontFamily: "var(--font-dm-mono)" }}
            >
              + Upload
            </Link>

            {/* Mobile Burger */}
            <button
              className="md:hidden text-text-secondary hover:text-text-primary p-2"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </nav>

        {/* Search Bar (inline slide-down) */}
        {searchOpen && (
          <div className="border-t border-border bg-bg-secondary/95 backdrop-blur-md px-5 py-3 animate-fadeInUp">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const q = e.target.q.value.trim();
                if (q)
                  window.location.href = `/quotes/user-uploaded?q=${encodeURIComponent(q)}`;
              }}
              className="max-w-2xl mx-auto flex items-center gap-3"
            >
              <input
                ref={searchRef}
                name="q"
                type="search"
                placeholder="Search quotes, authors…"
                className="flex-1 bg-bg-surface border border-border rounded-full px-5 py-2.5 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-gold/60 focus:ring-1 focus:ring-accent-gold/20 transition"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-text-muted hover:text-text-secondary text-xs font-mono-ui tracking-wider"
              >
                [Esc]
              </button>
            </form>
          </div>
        )}
      </header>

      {/* ── Mobile Drawer ───────────────────────────── */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[9995] flex">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          {/* Panel */}
          <div className="relative w-72 h-full bg-bg-secondary border-r border-border flex flex-col animate-scaleIn">
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <span
                className="font-display text-lg text-text-primary"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                ❧ <span className="text-accent-gold">বাংলা</span>Quotes
              </span>
              <button
                onClick={() => setDrawerOpen(false)}
                className="text-text-muted hover:text-text-primary"
              >
                ✕
              </button>
            </div>
            <nav className="flex flex-col px-4 py-6 gap-1 flex-1">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`px-4 py-3 rounded-lg text-sm tracking-wide transition-colors ${
                    isActive(href)
                      ? "bg-bg-surface text-accent-gold"
                      : "text-text-secondary hover:text-text-primary hover:bg-bg-surface/50"
                  }`}
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/upload"
                className="mt-4 px-4 py-3 text-center bg-accent-gold/10 border border-accent-gold/30 text-accent-gold rounded-lg text-sm tracking-wide hover:bg-accent-gold/20 transition"
              >
                + Upload Quote
              </Link>
            </nav>
            <div className="px-6 py-4 border-t border-border">
              <p className="text-text-muted text-xs font-mono-ui">
                Press / to search • R for random
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
