"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import QuoteCard from "@/app/_components/QuoteCard";
import { getInitials } from "@/app/_lib/utils/formatters";
import { getSimilarAuthors } from "@/app/_lib/authorSimilarity";

export default function AuthorQuotesPage() {
  const { authorID } = useParams();
  const [quotes, setQuotes] = useState([]);
  const [author, setAuthor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bioExpanded, setBioExpanded] = useState(false);

  useEffect(() => {
    if (!authorID) return;
    async function load() {
      try {
        const [quotesRes, authorRes] = await Promise.all([
          fetch(`/api/quotes/${authorID}`),
          fetch(`/api/authors/authorbyid/${authorID}`),
        ]);
        const [qData, aData] = await Promise.all([
          quotesRes.ok ? quotesRes.json() : [],
          authorRes.ok ? authorRes.json() : null,
        ]);
        setQuotes(Array.isArray(qData) ? qData : []);
        setAuthor(aData?.data || aData || null);
      } catch {
        setQuotes([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [authorID]);

  const similarIDs = authorID ? getSimilarAuthors(authorID) : [];

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-accent-gold border-t-transparent animate-spin" />
      </div>
    );
  }

  const name = author?.name || author?.authorName || "Unknown Author";
  const bio = author?.bio || author?.description || null;
  const imgURL = author?.imgURL || author?.image || null;

  return (
    <div className="min-h-screen bg-bg-primary pb-24">
      <div className="max-w-3xl mx-auto px-5 pt-24">
        {/* Back */}
        <Link
          href="/quotes/authors"
          className="text-text-muted text-xs hover:text-accent-gold transition mb-8 inline-block"
          style={{ fontFamily: "var(--font-dm-mono)" }}
        >
          ← All Authors
        </Link>

        {/* Author card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 flex flex-col sm:flex-row gap-6 items-center sm:items-start p-6 rounded-2xl bg-bg-surface border border-border"
        >
          {/* Avatar */}
          <div className="flex-shrink-0">
            {imgURL ? (
              <img
                src={imgURL}
                alt={name}
                className="w-20 h-20 rounded-full object-cover border-2 border-accent-gold/40"
              />
            ) : (
              <div
                className="w-20 h-20 rounded-full bg-bg-primary border-2 border-accent-gold/40 flex items-center justify-center text-accent-gold text-3xl"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {getInitials(name)}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 text-center sm:text-left">
            <p
              className="text-text-muted text-xs tracking-widest uppercase mb-1"
              style={{ fontFamily: "var(--font-dm-mono)" }}
            >
              Author
            </p>
            <h1
              className="text-text-primary text-4xl font-light mb-2"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {name}
            </h1>
            <p
              className="text-text-muted text-xs inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-border"
              style={{ fontFamily: "var(--font-dm-mono)" }}
            >
              {quotes.length} quote{quotes.length !== 1 ? "s" : ""} in archive
            </p>
            {bio && (
              <div className="mt-3">
                <p
                  className="text-text-secondary leading-relaxed text-sm"
                  style={{ fontFamily: "var(--font-eb-garamond)" }}
                >
                  {bioExpanded ? bio : bio.slice(0, 200) + (bio.length > 200 ? "…" : "")}
                </p>
                {bio.length > 200 && (
                  <button
                    onClick={() => setBioExpanded(!bioExpanded)}
                    className="text-accent-gold text-xs mt-1 hover:underline"
                    style={{ fontFamily: "var(--font-dm-mono)" }}
                  >
                    {bioExpanded ? "Show less" : "Read more"}
                  </button>
                )}
              </div>
            )}
          </div>
        </motion.div>

        {/* Ink divider */}
        <div className="ink-divider mb-8">
          <span
            className="text-text-muted text-xs tracking-widest uppercase"
            style={{ fontFamily: "var(--font-playfair-sc)" }}
          >
            Quotes
          </span>
        </div>

        {/* Quotes */}
        <div className="flex flex-col gap-4">
          {quotes.length === 0 ? (
            <p className="text-text-muted text-center py-16 text-sm">
              No quotes found for this author.
            </p>
          ) : (
            quotes.map((q) => <QuoteCard key={q._id || q.id} quote={q} />)
          )}
        </div>

        {/* Related authors */}
        {similarIDs.length > 0 && (
          <div className="mt-14">
            <div className="ink-divider mb-6">
              <span
                className="text-text-muted text-xs tracking-widest uppercase"
                style={{ fontFamily: "var(--font-playfair-sc)" }}
              >
                Related Authors
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {similarIDs.map((id) => (
                <Link
                  key={id}
                  href={`/quotes/authors/${id}`}
                  className="px-4 py-2 rounded-full bg-bg-surface border border-border text-text-secondary text-sm hover:border-accent-gold/40 hover:text-accent-gold transition"
                >
                  {id}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
