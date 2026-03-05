"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLikeQuote } from "../_hooks/useLikeQuote";
import { useSaveQuote } from "../_hooks/useSaveQuote";
import { useKeyboardShortcuts } from "../_hooks/useKeyboardShortcuts";
import toast from "react-hot-toast";

export const revalidate = 0;

export default function RandomQuoteSection() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState(null);
  const [authorID, setAuthorID] = useState(null);
  const [quoteID, setQuoteID] = useState(null);
  const [loading, setLoading] = useState(true);
  const [key, setKey] = useState(0);

  const loadQuote = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/quotes/randomquote", { cache: "no-store" });
      if (!res.ok) throw new Error();
      const json = await res.json();
      const q = json.data.quote;

      setQuote(q.quote);
      setQuoteID(q._id);

      const authorRes = await fetch(`/api/authors/authorbyid/${q.authorID}`);
      if (authorRes.ok) {
        const aJson = await authorRes.json();
        setAuthor(aJson.data.author.nativeName || aJson.data.author.fullName);
        setAuthorID(q.authorID);
      }
      setKey((k) => k + 1);
    } catch {
      toast.error("Failed to load quote");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuote();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useKeyboardShortcuts({
    onRandom: loadQuote,
  });

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col items-center justify-center px-5 relative vignette">
      {/* Background glow */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(201,168,76,0.05) 0%, transparent 70%)",
        }}
      />

      {loading ? (
        <QuoteLoadingDis />
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl w-full text-center"
          >
            <QuoteDisplay
              quote={quote}
              author={author}
              authorID={authorID}
              quoteID={quoteID}
              loadQuote={loadQuote}
            />
          </motion.div>
        </AnimatePresence>
      )}

      {/* Keyboard hint */}
      <p
        className="absolute bottom-6 text-text-muted text-xs font-mono-ui"
        style={{ fontFamily: "var(--font-dm-mono)" }}
      >
        Press R for a new quote
      </p>
    </div>
  );
}

function QuoteDisplay({ quote, author, authorID, quoteID, loadQuote }) {
  const { liked, toggleLike } = useLikeQuote(quoteID);
  const { saved, toggleSave } = useSaveQuote(quoteID);
  const [copied, setCopied] = useState(false);

  const isBengali = /[\u0980-\u09FF]/.test(quote);

  async function handleShare() {
    const text = author ? `"${quote}" — ${author}` : `"${quote}"`;
    if (navigator.share) {
      await navigator.share({ title: "Quotify", text });
    } else {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Eyebrow */}
      <p
        className="text-text-muted text-xs tracking-[0.3em] uppercase font-mono-ui"
        style={{ fontFamily: "var(--font-dm-mono)" }}
      >
        Random Quote
      </p>

      {/* Quote text */}
      <div className="relative px-4">
        <span
          className="text-accent-gold/30 text-6xl absolute -top-4 -left-2 font-display leading-none select-none"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          &ldquo;
        </span>
        <p
          className={`text-text-primary leading-relaxed px-6 ${
            isBengali
              ? "text-3xl md:text-4xl font-bengali"
              : "text-2xl md:text-3xl font-body italic"
          }`}
          style={{
            fontFamily: isBengali
              ? "var(--font-hind-siliguri)"
              : "var(--font-eb-garamond)",
            maxWidth: "60ch",
          }}
        >
          {quote}
        </p>
        <span
          className="text-accent-gold/30 text-6xl absolute -bottom-8 -right-2 font-display leading-none select-none"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          &rdquo;
        </span>
      </div>

      {/* Author */}
      {author && (
        <p
          className="text-text-secondary text-lg tracking-wide mt-4"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          &mdash; {author}
        </p>
      )}

      {/* Actions */}
      <div className="flex items-center gap-3 mt-2">
        <button
          onClick={() => {
            toggleLike();
            if (!liked) toast.success("Liked!", { icon: "♡" });
          }}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full border text-sm transition-all ${
            liked
              ? "border-accent-rust/60 text-accent-rust bg-accent-rust/10"
              : "border-border text-text-muted hover:border-accent-rust/40 hover:text-accent-rust"
          }`}
          title="Like (L)"
        >
          ♡ {liked ? "Liked" : "Like"}
        </button>
        <button
          onClick={() => {
            toggleSave();
            if (!saved) toast.success("Saved!", { icon: "🔖" });
          }}
          className={`px-4 py-2 rounded-full border text-sm transition-all ${
            saved
              ? "border-accent-gold/60 text-accent-gold bg-accent-gold/10"
              : "border-border text-text-muted hover:border-accent-gold/40 hover:text-accent-gold"
          }`}
          title="Save (S)"
        >
          {saved ? "🔖 Saved" : "🔖 Save"}
        </button>
        <button
          onClick={handleShare}
          className="px-4 py-2 rounded-full border border-border text-text-muted hover:border-accent-gold/40 hover:text-accent-gold text-sm transition-all"
        >
          {copied ? "Copied!" : "Share ↗"}
        </button>
        <button
          onClick={loadQuote}
          className="px-5 py-2 rounded-full bg-accent-gold/10 border border-accent-gold/30 text-accent-gold text-sm hover:bg-accent-gold/20 transition-all font-bengali"
          style={{ fontFamily: "var(--font-hind-siliguri)" }}
          title="New quote (R)"
        >
          নতুন উক্তি
        </button>
      </div>
    </div>
  );
}

function QuoteLoadingDis() {
  return (
    <div className="flex flex-col items-center gap-6 max-w-xl w-full">
      <div className="h-4 w-24 skeleton-shimmer rounded-full" />
      <div className="space-y-3 w-full px-6">
        <div className="h-8 skeleton-shimmer rounded-lg w-full" />
        <div className="h-8 skeleton-shimmer rounded-lg w-5/6 mx-auto" />
        <div className="h-8 skeleton-shimmer rounded-lg w-4/6 mx-auto" />
      </div>
      <div className="h-5 w-32 skeleton-shimmer rounded-full" />
    </div>
  );
}

const galada = Galada({
  subsets: ["bengali"],
  weight: "400",
  display: "swap",
});
