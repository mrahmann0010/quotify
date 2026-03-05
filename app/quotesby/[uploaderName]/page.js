"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import QuoteCard from "@/app/_components/QuoteCard";
import { getInitials } from "@/app/_lib/utils/formatters";

export default function UploaderPage() {
  const { uploaderName } = useParams();
  const safe = decodeURIComponent(uploaderName);
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lang, setLang] = useState("all");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(
          `/api/quotesbyother/uploaderquotes/${encodeURIComponent(safe)}`,
        );
        if (!res.ok) throw new Error("not found");
        const data = await res.json();
        setQuotes(Array.isArray(data) ? data : []);
      } catch {
        setQuotes([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [safe]);

  const filtered =
    lang === "all"
      ? quotes
      : quotes.filter((q) => q.language?.toLowerCase() === lang);

  return (
    <div className="min-h-screen bg-bg-primary pb-20">
      <div className="max-w-3xl mx-auto px-5 pt-24">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 flex flex-col items-center text-center gap-4"
        >
          <div
            className="w-16 h-16 rounded-full bg-bg-surface border-2 border-accent-gold/40 flex items-center justify-center text-accent-gold text-2xl"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            {getInitials(safe)}
          </div>
          <div>
            <p
              className="text-text-muted text-xs tracking-[0.3em] uppercase mb-1"
              style={{ fontFamily: "var(--font-dm-mono)" }}
            >
              Curated by
            </p>
            <h1
              className="text-text-primary text-4xl font-light capitalize"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {safe}
            </h1>
            {!loading && (
              <p
                className="text-text-muted text-sm mt-1"
                style={{ fontFamily: "var(--font-dm-mono)" }}
              >
                {quotes.length} quote{quotes.length !== 1 ? "s" : ""}{" "}
                contributed
              </p>
            )}
          </div>
        </motion.div>

        {/* Language filter */}
        <div className="flex gap-2 mb-8 justify-center flex-wrap">
          {["all", "bengali", "english"].map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-4 py-1.5 rounded-full text-xs border transition capitalize ${
                lang === l
                  ? "bg-accent-gold/20 border-accent-gold text-accent-gold"
                  : "border-border text-text-muted hover:border-text-secondary"
              }`}
              style={{ fontFamily: "var(--font-dm-mono)" }}
            >
              {l}
            </button>
          ))}
        </div>

        {/* Quotes grid */}
        {loading ? (
          <div className="flex flex-col gap-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-32 rounded-xl bg-bg-surface skeleton-shimmer"
              />
            ))}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={lang}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-4"
            >
              {filtered.length === 0 ? (
                <p className="text-text-muted text-center py-16 text-sm">
                  No {lang !== "all" ? lang : ""} quotes found.
                </p>
              ) : (
                filtered.map((q) => <QuoteCard key={q._id || q.id} quote={q} />)
              )}
            </motion.div>
          </AnimatePresence>
        )}

        <div className="mt-10 text-center">
          <Link
            href="/quotesby"
            className="text-text-muted text-sm hover:text-accent-gold transition"
          >
            ← Back to community
          </Link>
        </div>
      </div>
    </div>
  );
}
