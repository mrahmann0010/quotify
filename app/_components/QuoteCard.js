"use client";

import { useLikeQuote } from "../_hooks/useLikeQuote";
import { useSaveQuote } from "../_hooks/useSaveQuote";
import { useState } from "react";
import toast from "react-hot-toast";

export default function QuoteCard({ quote, showActions = true }) {
  const { quote: text, authorName, uploadedBy, language, source, _id } = quote;
  const { liked, toggleLike } = useLikeQuote(_id);
  const { saved, toggleSave } = useSaveQuote(_id);
  const [copied, setCopied] = useState(false);

  const isBengali =
    language === "bengali" || (!language && /[\u0980-\u09FF]/.test(text));

  async function handleShare() {
    const shareText = `"${text}" — ${authorName || "Unknown"}`;
    if (navigator.share) {
      await navigator.share({ title: "Quotify", text: shareText });
    } else {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  function handleLike() {
    toggleLike();
    if (!liked) toast.success("Added to liked quotes", { icon: "♡" });
  }

  function handleSave() {
    toggleSave();
    if (!saved) toast.success("Saved to your collection", { icon: "🔖" });
  }

  return (
    <div className="relative p-6 rounded-xl bg-bg-surface border-l-4 border-accent-gold border border-border quote-card-hover quote-card-ornament group overflow-hidden">
      {/* Quote text */}
      <div className="mb-4 mt-2">
        <p
          className={`text-text-primary leading-relaxed ${
            isBengali ? "text-xl font-bengali" : "text-lg font-body italic"
          }`}
          style={{
            fontFamily: isBengali
              ? "var(--font-hind-siliguri)"
              : "var(--font-eb-garamond)",
            maxWidth: "65ch",
          }}
        >
          &ldquo;{text}&rdquo;
        </p>
      </div>

      {/* Meta row */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          {authorName && (
            <p
              className="text-text-secondary text-sm tracking-wide font-accent"
              style={{ fontFamily: "var(--font-playfair-sc)" }}
            >
              — {authorName}
            </p>
          )}
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            {uploadedBy && (
              <span
                className="text-text-muted text-xs font-mono-ui"
                style={{ fontFamily: "var(--font-dm-mono)" }}
              >
                via {uploadedBy}
              </span>
            )}
            {language && (
              <span className="text-text-muted text-xs font-mono-ui border border-border px-2 py-0.5 rounded-full">
                {language}
              </span>
            )}
            {source && (
              <span className="text-text-muted text-xs font-mono-ui">
                · {source}
              </span>
            )}
          </div>
        </div>

        {/* Action buttons */}
        {showActions && (
          <div className="flex items-center gap-2">
            <button
              onClick={handleLike}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full border text-xs transition-all ${
                liked
                  ? "border-accent-rust/60 text-accent-rust bg-accent-rust/10"
                  : "border-border text-text-muted hover:border-accent-rust/40 hover:text-accent-rust"
              }`}
              title="Like (L)"
            >
              ♡ {liked ? "Liked" : "Like"}
            </button>
            <button
              onClick={handleSave}
              className={`px-3 py-1.5 rounded-full border text-xs transition-all ${
                saved
                  ? "border-accent-gold/60 text-accent-gold bg-accent-gold/10"
                  : "border-border text-text-muted hover:border-accent-gold/40 hover:text-accent-gold"
              }`}
              title="Save (S)"
            >
              {saved ? "🔖 Saved" : "🔖"}
            </button>
            <button
              onClick={handleShare}
              className="px-3 py-1.5 rounded-full border border-border text-text-muted hover:border-accent-gold/40 hover:text-accent-gold text-xs transition-all"
              title="Share"
            >
              {copied ? "✓" : "↗"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
