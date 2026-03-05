"use client";

import { useEffect, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import QuoteCard from "@/app/_components/QuoteCard";
import { useQuoteSearch } from "@/app/_hooks/useQuoteSearch";
import { useKeyboardShortcuts } from "@/app/_hooks/useKeyboardShortcuts";

export default function UserUploadedQuotes() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("newest");
  const [filterLang, setFilterLang] = useState("all");
  const searchInputRef = useRef(null);
  const searchParams = useSearchParams();

  const { query, setQuery, filtered } = useQuoteSearch(quotes);

  useKeyboardShortcuts({
    onSearch: () => searchInputRef.current?.focus(),
    onEsc: () => {
      setQuery("");
      searchInputRef.current?.blur();
    },
  });

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) setQuery(q);
  }, [searchParams, setQuery]);

  useEffect(() => {
    async function loadQuotes() {
      try {
        const res = await fetch("/api/quotesbyother/all");
        if (res.ok) {
          const data = await res.json();
          setQuotes(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error("Failed to load user quotes:", err);
      } finally {
        setLoading(false);
      }
    }
    loadQuotes();
  }, []);

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "newest")
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    if (sortBy === "oldest")
      return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
    return 0;
  });

  const display =
    filterLang === "all"
      ? sorted
      : sorted.filter((q) => q.language?.toLowerCase() === filterLang);

  if (loading) return null;

  return (
    <div className="min-h-screen bg-bg-primary pb-20">
      <div className="max-w-3xl mx-auto px-5 pt-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 text-center"
        >
          <p
            className="text-text-muted text-xs tracking-[0.3em] uppercase font-mono-ui mb-3"
            style={{ fontFamily: "var(--font-dm-mono)" }}
          >
            Community
          </p>
          <h1
            className="text-text-primary text-4xl md:text-5xl font-light mb-3"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Reader&rsquo;s Quotes
          </h1>
          <p className="text-text-secondary text-base max-w-md mx-auto">
            Quotes submitted by our community &mdash; each a piece of
            someone&rsquo;s favourite words.
          </p>
        </motion.div>

        {/* Search + Filters */}
        <div className="mb-8 space-y-3">
          <div className="relative">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search quotes or authors (press / to focus)"
              className="w-full bg-bg-surface border border-border rounded-full pl-10 pr-5 py-3 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-gold/60 focus:ring-1 focus:ring-accent-gold/20 transition"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary text-xs"
              >
                x
              </button>
            )}
          </div>

          {/* Filter chips */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-text-muted text-xs font-mono-ui mr-1">
              Filter:
            </span>
            {["all", "bengali", "english"].map((lang) => (
              <button
                key={lang}
                onClick={() => setFilterLang(lang)}
                className={`px-3 py-1 rounded-full text-xs border transition-all capitalize ${
                  filterLang === lang
                    ? "border-accent-gold/60 text-accent-gold bg-accent-gold/10"
                    : "border-border text-text-muted hover:border-border hover:text-text-secondary"
                }`}
              >
                {lang === "all" ? "All Languages" : lang}
              </button>
            ))}
            <span className="ml-auto text-text-muted text-xs font-mono-ui">
              Sort:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-bg-surface border border-border rounded-full px-3 py-1 text-xs text-text-secondary focus:outline-none focus:border-accent-gold/40 cursor-pointer"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
        </div>

        {/* Divider */}
        <div className="ink-divider mb-8">
          <span
            className="text-text-muted text-xs tracking-widest font-accent uppercase"
            style={{ fontFamily: "var(--font-playfair-sc)" }}
          >
            {display.length} Quotes
          </span>
        </div>

        {/* Quote list */}
        <div className="flex flex-col gap-5">
          {display.map((q, i) => (
            <motion.div
              key={q._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <QuoteCard quote={q} />
            </motion.div>
          ))}

          {display.length === 0 && (
            <div className="text-center py-16">
              <p className="text-text-muted text-sm">
                {query
                  ? `No quotes matching that search`
                  : "No quotes available yet."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
